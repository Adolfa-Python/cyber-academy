const http = require('http');
const https = require('https');
const os = require('os');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const learning = require('./course-data/api');


const ROOT = __dirname;
// Optional .env-style loader (no external dependency required).
(function loadLocalEnv(){
  const envPath = path.join(ROOT, 'config.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
})();
const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 3000);
const TLS_KEY = process.env.CA_TLS_KEY ? path.resolve(process.env.CA_TLS_KEY) : '';
const TLS_CERT = process.env.CA_TLS_CERT ? path.resolve(process.env.CA_TLS_CERT) : '';
const USE_HTTPS = Boolean(TLS_KEY && TLS_CERT && fs.existsSync(TLS_KEY) && fs.existsSync(TLS_CERT));
const PROTOCOL = USE_HTTPS ? 'https' : 'http';
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'cyber-academy.sqlite');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;
const rateBuckets = new Map();

fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(DB_FILE);
db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  teacher_name TEXT NOT NULL DEFAULT 'Turma',
  teacher_user_id TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  course TEXT NOT NULL,
  year TEXT NOT NULL,
  room_code TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (room_code) REFERENCES rooms(code)
);
CREATE TABLE IF NOT EXISTS progress (
  student_id TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (student_id, key),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS activity_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT,
  type TEXT NOT NULL,
  payload TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('student','teacher','admin')),
  student_id TEXT,
  display_name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_students_room ON students(room_code);
CREATE INDEX IF NOT EXISTS idx_progress_student ON progress(student_id);
CREATE INDEX IF NOT EXISTS idx_events_student ON activity_events(student_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS presence (student_id TEXT PRIMARY KEY, last_seen TEXT NOT NULL, page TEXT NOT NULL DEFAULT 'aluno', FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS calendar_events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  room_code TEXT,
  starts_at TEXT NOT NULL,
  ends_at TEXT,
  type TEXT NOT NULL DEFAULT 'event',
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (room_code) REFERENCES rooms(code) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS notifications (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  room_code TEXT,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL DEFAULT 'info',
  read_at TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_code) REFERENCES rooms(code) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS assignments (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  room_code TEXT NOT NULL,
  due_at TEXT,
  max_attempts INTEGER NOT NULL DEFAULT 1,
  xp_reward INTEGER NOT NULL DEFAULT 0,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'published',
  FOREIGN KEY (room_code) REFERENCES rooms(code) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  score REAL,
  feedback TEXT NOT NULL DEFAULT '',
  submitted_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'submitted',
  UNIQUE (assignment_id, student_id),
  FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_calendar_room_start ON calendar_events(room_code, starts_at);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON notifications(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_notifications_room_created ON notifications(room_code, created_at);
CREATE INDEX IF NOT EXISTS idx_assignments_room_due ON assignments(room_code, due_at);
CREATE INDEX IF NOT EXISTS idx_submissions_student ON submissions(student_id);

CREATE INDEX IF NOT EXISTS idx_presence_seen ON presence(last_seen);
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  action TEXT NOT NULL,
  ip TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_user ON audit_log(user_id);
`);

learning.initialize(db);

// Migration from Stage 3 databases: link students to accounts without breaking existing data.
try { db.exec(`ALTER TABLE students ADD COLUMN user_id TEXT`); } catch (_) {}
try { db.exec(`ALTER TABLE rooms ADD COLUMN teacher_user_id TEXT`); } catch (_) {}


db.prepare(`INSERT OR IGNORE INTO rooms (id, code, teacher_name, created_at) VALUES (?, ?, ?, ?)`).run('ROOM-GERAL', 'GERAL', 'Turma', new Date().toISOString());

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(String(password), salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
}
function verifyPassword(password, stored) {
  try {
    const [, saltHex, keyHex] = String(stored).split('$');
    const salt = Buffer.from(saltHex, 'hex');
    const expected = Buffer.from(keyHex, 'hex');
    const actual = crypto.scryptSync(String(password), salt, expected.length, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch (_) { return false; }
}
function ensureSeedUser(username, password, role, displayName) {
  const existing = db.prepare('SELECT id FROM users WHERE username=?').get(username);
  if (!existing) db.prepare('INSERT INTO users (id,username,password_hash,role,display_name,created_at) VALUES (?,?,?,?,?,?)')
    .run(newId('USR'), username, hashPassword(password), role, displayName, now());
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.map': 'application/json; charset=utf-8'
};
function send(res, status, body, type = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra });
  res.end(body);
}
function json(res, status, data, extra = {}) { send(res, status, JSON.stringify(data), 'application/json; charset=utf-8', extra); }
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
    req.on('end', () => { if (!body) return resolve({}); try { resolve(JSON.parse(body)); } catch { reject(new Error('JSON inválido')); } });
    req.on('error', reject);
  });
}
function now() { return new Date().toISOString(); }
function newId(prefix) { return `${prefix}-${crypto.randomBytes(5).toString('hex').toUpperCase()}`; }
function clean(v, max = 120) { return String(v ?? '').trim().slice(0, max); }
function safeInt(v, fallback = 0) { const n = Number(v); return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : fallback; }
function parseCookies(req) {
  const out = {};
  String(req.headers.cookie || '').split(';').forEach(part => {
    const i = part.indexOf('='); if (i < 0) return;
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  });
  return out;
}
function sessionToken() { return crypto.randomBytes(32).toString('base64url'); }
function createSession(userId) {
  const raw = sessionToken();
  const tokenHash = crypto.createHash('sha256').update(raw).digest('hex');
  const expires = new Date(Date.now() + SESSION_TTL_MS).toISOString();
  db.prepare('INSERT INTO sessions (token_hash,user_id,expires_at,created_at) VALUES (?,?,?,?)').run(tokenHash, userId, expires, now());
  return { raw, expires };
}
function getAuth(req) {
  const raw = parseCookies(req).CA_SESSION;
  if (!raw) return null;
  const tokenHash = crypto.createHash('sha256').update(raw).digest('hex');
  const row = db.prepare(`SELECT s.user_id,s.expires_at,u.id,u.username,u.role,u.student_id,u.display_name
    FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?`).get(tokenHash);
  if (!row || new Date(row.expires_at).getTime() <= Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token_hash=?').run(tokenHash);
    return null;
  }
  return { id: row.id, username: row.username, role: row.role, studentId: row.student_id, displayName: row.display_name, expiresAt: row.expires_at };
}
function requireRole(req, res, roles) {
  const user = getAuth(req);
  if (!user) { json(res, 401, { ok: false, error: 'Autenticação necessária.' }); return null; }
  if (!roles.includes(user.role)) { json(res, 403, { ok: false, error: 'Permissão insuficiente.' }); return null; }
  return user;
}
function roomAllowed(user, code) {
  if (!user) return false;
  if (user.role === 'admin') return !!db.prepare('SELECT code FROM rooms WHERE code=?').get(code);
  return !!db.prepare('SELECT code FROM rooms WHERE code=? AND teacher_user_id=?').get(code, user.id);
}
function roomRowsFor(user) {
  if (user.role === 'admin') return db.prepare('SELECT code, teacher_name, teacher_user_id, created_at FROM rooms ORDER BY created_at DESC').all();
  return db.prepare('SELECT code, teacher_name, teacher_user_id, created_at FROM rooms WHERE teacher_user_id=? ORDER BY created_at DESC').all(user.id);
}
function studentRow(row) {
  if (!row) return null;
  return { id: row.id, name: row.name, course: row.course, year: row.year, roomCode: row.room_code, xp: row.xp, level: row.level, createdAt: row.created_at, updatedAt: row.updated_at };
}
function setSessionCookie(res, raw, expires) {
  const secure = USE_HTTPS ? '; Secure' : '';
  res.setHeader('Set-Cookie', `CA_SESSION=${encodeURIComponent(raw)}; Path=/; HttpOnly; SameSite=Lax; Expires=${new Date(expires).toUTCString()}${secure}`);
}
function clearSessionCookie(res) {
  const secure = USE_HTTPS ? '; Secure' : '';
  res.setHeader('Set-Cookie', `CA_SESSION=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
}
function clientIp(req) { return String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(); }
function rateLimitLogin(req) {
  const key = clientIp(req);
  const nowMs = Date.now();
  let bucket = rateBuckets.get(key);
  if (!bucket || nowMs - bucket.start >= LOGIN_WINDOW_MS) bucket = { start: nowMs, count: 0 };
  bucket.count += 1;
  rateBuckets.set(key, bucket);
  if (rateBuckets.size > 2000) { for (const [k,v] of rateBuckets) if (nowMs-v.start >= LOGIN_WINDOW_MS) rateBuckets.delete(k); }
  return bucket.count <= LOGIN_MAX_ATTEMPTS;
}
function audit(userId, action, req, details = {}) {
  try { db.prepare('INSERT INTO audit_log(user_id,action,ip,details,created_at) VALUES (?,?,?,?,?)').run(userId || null, action, clientIp(req), JSON.stringify(details), now()); } catch (_) {}
}

// Local development credentials. Change these before exposing the server outside the LAN.
// Professor accounts can also be created through the professor/administrator self-registration flow.
// This demo professor account is seeded with a default password (overridable via CA_TEACHER_PASSWORD)
// so the credentials documented in README-FINAL.md work out of the box on a fresh install.
ensureSeedUser('professor', process.env.CA_TEACHER_PASSWORD || 'CyberAcademy@2026', 'teacher', 'Professor Cyber Academy');
ensureSeedUser('admin', process.env.CA_ADMIN_PASSWORD || 'Admin@2026', 'admin', 'Administrador Cyber Academy');
// Stage 5 migration: assign legacy rooms to the demo professor so existing data remains manageable.
try { const teacher = db.prepare("SELECT id FROM users WHERE username='professor'").get(); if (teacher) db.prepare("UPDATE rooms SET teacher_user_id=? WHERE teacher_user_id IS NULL AND code<>'GERAL'").run(teacher.id); } catch (_) {}
db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(now());

async function api(req, res, url) {
  try {
    if (url.pathname.startsWith('/api/learning/')) return learning.handle(req,res,url,{db,getAuth,readBody,json});
    if (req.method === 'GET' && url.pathname === '/api/health') return json(res, 200, { ok: true, name: 'Cyber Academy', version: 'final-1.0', server: USE_HTTPS ? 'https' : 'http', network: HOST === '0.0.0.0', database: 'sqlite', auth: true, time: now() });
    if (req.method === 'GET' && url.pathname === '/professor-cadastro.html') {
      const file = path.join(ROOT, 'professor-cadastro.html');
      if (fs.existsSync(file)) return send(res, 200, fs.readFileSync(file, 'utf8'), 'text/html; charset=utf-8');
      return send(res, 404, 'Página de cadastro não encontrada.');
    }


    if (req.method === 'POST' && url.pathname === '/api/auth/teacher-register') {
      const b = await readBody(req);
      const displayName = clean(b.displayName, 100);
      const username = clean(b.username, 80).toLowerCase();
      const password = String(b.password || '');
      const confirm = String(b.confirmPassword || '');
      if (!displayName || displayName.length < 2) return json(res, 400, { ok:false, error:'Informe o nome completo do professor.' });
      if (!/^[a-z0-9._-]{3,40}$/.test(username)) return json(res, 400, { ok:false, error:'Usuário inválido. Use 3–40 caracteres: letras, números, ponto, _ ou -.' });
      if (password.length < 8) return json(res, 400, { ok:false, error:'A senha precisa ter pelo menos 8 caracteres.' });
      if (password !== confirm) return json(res, 400, { ok:false, error:'As senhas não coincidem.' });
      const exists = db.prepare('SELECT id FROM users WHERE username=?').get(username);
      if (exists) return json(res, 409, { ok:false, error:'Esse usuário já está em uso.' });
      const id = newId('USR');
      db.prepare('INSERT INTO users (id,username,password_hash,role,display_name,created_at) VALUES (?,?,?,?,?,?)')
        .run(id, username, hashPassword(password), 'teacher', displayName, now());
      const session = createSession(id);
      setSessionCookie(res, session.raw, session.expires);
      audit(id, 'TEACHER_REGISTERED', req, { username });
      return json(res, 201, { ok:true, user:{ id, username, role:'teacher', displayName } });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/teacher-login') {
      if (!rateLimitLogin(req)) return json(res, 429, { ok: false, error: 'Muitas tentativas de login. Aguarde alguns minutos.' }, { 'Retry-After': '900' });
      const b = await readBody(req), username = clean(b.username, 80).toLowerCase(), password = String(b.password || '');
      const user = db.prepare('SELECT * FROM users WHERE username=? AND role IN (\'teacher\',\'admin\')').get(username);
      if (!user || !verifyPassword(password, user.password_hash)) return json(res, 401, { ok: false, error: 'Usuário ou senha inválidos.' });
      const session = createSession(user.id); setSessionCookie(res, session.raw, session.expires);
      audit(user.id, 'LOGIN_SUCCESS', req, { role: user.role });
      return json(res, 200, { ok: true, user: { id: user.id, username: user.username, role: user.role, displayName: user.display_name } });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/student-login') {
      if (!rateLimitLogin(req)) return json(res, 429, { ok: false, error: 'Muitas tentativas de entrada. Aguarde alguns minutos.' }, { 'Retry-After': '900' });
      const b = await readBody(req);
      const name = clean(b.name, 80), course = clean(b.course, 60), year = clean(b.year, 30);
      const roomCode = clean(b.roomCode, 12).toUpperCase();
      if (!name || !course || !year || !roomCode) return json(res, 400, { ok: false, error: 'Informe nome, código da turma, curso e ano.' });
      if (!/^[A-Z0-9]{6}$/.test(roomCode)) return json(res, 400, { ok: false, error: 'Código da turma inválido. Informe os 6 caracteres fornecidos pelo professor.' });
      const room = db.prepare('SELECT code FROM rooms WHERE code=?').get(roomCode);
      if (!room) return json(res, 400, { ok: false, error: 'Turma não encontrada. Confira o código fornecido pelo professor.' });

      let student = db.prepare('SELECT * FROM students WHERE lower(name)=lower(?) AND room_code=?').get(name, roomCode);
      let user = student?.user_id ? db.prepare('SELECT * FROM users WHERE id=?').get(student.user_id) : null;
      const timestamp = now();

      if (!student) {
        const id = newId('ALU');
        db.prepare('INSERT INTO students (id,name,course,year,room_code,xp,level,created_at,updated_at,user_id) VALUES (?,?,?,?,?,?,?,?,?,NULL)')
          .run(id, name, course, year, roomCode, 0, 1, timestamp, timestamp);
        student = db.prepare('SELECT * FROM students WHERE id=?').get(id);
      } else {
        db.prepare('UPDATE students SET course=?,year=?,updated_at=? WHERE id=?').run(course, year, timestamp, student.id);
        student = db.prepare('SELECT * FROM students WHERE id=?').get(student.id);
      }

      // O acesso do aluno é feito pelo código obrigatório da turma + identificação do aluno.
      // Mantemos um hash aleatório na conta interna para preservar a estrutura de autenticação,
      // mas não exigimos PIN ou senha do aluno.
      if (!user) {
        const userId = newId('USR');
        const internalSecret = `${newId('S')}-${Math.random()}-${Date.now()}`;
        user = { id: userId, username: `student_${student.id.toLowerCase()}`, password_hash: hashPassword(internalSecret), role: 'student', student_id: student.id, display_name: student.name };
        db.prepare('INSERT INTO users (id,username,password_hash,role,student_id,display_name,created_at) VALUES (?,?,?,?,?,?,?)').run(user.id, user.username, user.password_hash, user.role, user.student_id, user.display_name, timestamp);
        db.prepare('UPDATE students SET user_id=? WHERE id=?').run(user.id, student.id);
      }

      const session = createSession(user.id); setSessionCookie(res, session.raw, session.expires);
      audit(user.id, 'LOGIN_SUCCESS', req, { role: 'student', studentId: student.id, roomCode });
      const fresh = db.prepare('SELECT * FROM students WHERE id=?').get(student.id);
      db.prepare('INSERT INTO activity_events (student_id,type,payload,created_at) VALUES (?,?,?,?)').run(student.id, 'LOGIN', JSON.stringify({ source: 'student-auth', roomCode }), now());
      return json(res, 200, { ok: true, user: { id: user.id, role: 'student', displayName: fresh.name, studentId: fresh.id }, student: studentRow(fresh) });
    }

    if (req.method === 'POST' && url.pathname === '/api/student/heartbeat') {
      const user = requireRole(req, res, ['student']); if (!user) return;
      const b = await readBody(req);
      const page = clean(b.page, 40) || 'aluno';
      const ts = now();
      db.prepare(`INSERT INTO presence(student_id,last_seen,page) VALUES(?,?,?) ON CONFLICT(student_id) DO UPDATE SET last_seen=excluded.last_seen,page=excluded.page`).run(user.studentId, ts, page);
      db.prepare('UPDATE students SET updated_at=? WHERE id=?').run(ts, user.studentId);
      return json(res, 200, { ok:true, lastSeen:ts });
    }

    if (req.method === 'GET' && url.pathname === '/api/auth/me') {
      const user = getAuth(req); return json(res, 200, { ok: true, authenticated: !!user, user: user ? { id: user.id, username: user.username, role: user.role, studentId: user.studentId, displayName: user.displayName, expiresAt: user.expiresAt } : null });
    }
    if (req.method === 'POST' && url.pathname === '/api/auth/logout') {
      const raw = parseCookies(req).CA_SESSION;
      if (raw) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(crypto.createHash('sha256').update(raw).digest('hex'));
      const user = getAuth(req);
      if (user) audit(user.id, 'LOGOUT', req);
      clearSessionCookie(res); return json(res, 200, { ok: true });
    }

    if (req.method === 'GET' && url.pathname === '/api/stats') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const students = db.prepare('SELECT COUNT(*) AS n FROM students').get().n;
      const rooms = db.prepare('SELECT COUNT(*) AS n FROM rooms').get().n;
      const events = db.prepare('SELECT COUNT(*) AS n FROM activity_events').get().n;
      return json(res, 200, { ok: true, students, rooms, events, database: DB_FILE });
    }

    if (req.method === 'GET' && url.pathname === '/api/teacher/rooms') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const rows = roomRowsFor(user);
      const rooms = rows.map(r => ({ code:r.code, teacherName:r.teacher_name, teacherUserId:r.teacher_user_id, createdAt:r.created_at,
        studentCount: db.prepare('SELECT COUNT(*) AS n FROM students WHERE room_code=?').get(r.code).n }));
      return json(res, 200, { ok:true, rooms });
    }
    if (req.method === 'POST' && url.pathname === '/api/teacher/rooms') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const b = await readBody(req);
      let code = clean(b.code, 12).toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      if (!code) {
        const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        do { code=''; for(let i=0;i<6;i++) code += chars[crypto.randomInt(chars.length)]; } while(db.prepare('SELECT code FROM rooms WHERE code=?').get(code));
      }
      const teacherName = clean(b.teacherName,80) || user.displayName;
      if (db.prepare('SELECT code FROM rooms WHERE code=?').get(code)) return json(res,409,{ok:false,error:'Essa turma já existe.'});
      db.prepare('INSERT INTO rooms (id,code,teacher_name,teacher_user_id,created_at) VALUES (?,?,?,?,?)').run(newId('ROOM'),code,teacherName,user.role==='admin'&&b.teacherUserId?clean(b.teacherUserId,80):user.id,now());
      return json(res,201,{ok:true,code,teacherName,teacherUserId:user.id});
    }
    const teacherRoomDelete = url.pathname.match(/^\/api\/teacher\/rooms\/([^/]+)$/);
    if (teacherRoomDelete && req.method === 'DELETE') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const code = decodeURIComponent(teacherRoomDelete[1]).toUpperCase();
      if (!roomAllowed(user,code)) return json(res,404,{ok:false,error:'Turma não encontrada ou sem permissão.'});
      if (code==='GERAL') return json(res,400,{ok:false,error:'A turma GERAL é protegida.'});
      db.prepare('UPDATE students SET room_code=? WHERE room_code=?').run('GERAL',code);
      db.prepare('DELETE FROM rooms WHERE code=?').run(code);
      return json(res,200,{ok:true});
    }
    const teacherRoomStudents = url.pathname.match(/^\/api\/teacher\/rooms\/([^/]+)\/students$/);
    if (teacherRoomStudents && req.method === 'GET') {
      const user = requireRole(req,res,['teacher','admin']); if(!user)return;
      const code=decodeURIComponent(teacherRoomStudents[1]).toUpperCase();
      if(!roomAllowed(user,code))return json(res,404,{ok:false,error:'Turma não encontrada ou sem permissão.'});
      const rows=db.prepare('SELECT * FROM students WHERE room_code=? ORDER BY name').all(code);
      return json(res,200,{ok:true,room:code,students:rows.map(studentRow)});
    }
    if (teacherRoomStudents && req.method === 'POST') {
      const user = requireRole(req,res,['teacher','admin']); if(!user)return;
      const code=decodeURIComponent(teacherRoomStudents[1]).toUpperCase();
      if(!roomAllowed(user,code))return json(res,404,{ok:false,error:'Turma não encontrada ou sem permissão.'});
      const b=await readBody(req), name=clean(b.name,80), course=clean(b.course,60), year=clean(b.year,30);
      if(!name||!course||!year)return json(res,400,{ok:false,error:'Nome, curso e ano são obrigatórios.'});
      let row=db.prepare('SELECT * FROM students WHERE lower(name)=lower(?) AND room_code=?').get(name,code);
      if(row)return json(res,409,{ok:false,error:'Este aluno já está nesta turma.',student:studentRow(row)});
      const timestamp=now(),id=newId('ALU');
      db.prepare('INSERT INTO students (id,name,course,year,room_code,xp,level,created_at,updated_at,user_id) VALUES (?,?,?,?,?,?,?,?,?,NULL)').run(id,name,course,year,code,0,1,timestamp,timestamp);
      row=db.prepare('SELECT * FROM students WHERE id=?').get(id);
      db.prepare('INSERT INTO activity_events(student_id,type,payload,created_at) VALUES(?,?,?,?)').run(id,'ENROLLED',JSON.stringify({room:code,by:user.username}),timestamp);
      return json(res,201,{ok:true,student:studentRow(row)});
    }
    const teacherStudentDelete = url.pathname.match(/^\/api\/teacher\/rooms\/([^/]+)\/students\/([^/]+)$/);
    if(teacherStudentDelete && req.method==='DELETE'){
      const user=requireRole(req,res,['teacher','admin']);if(!user)return;
      const code=decodeURIComponent(teacherStudentDelete[1]).toUpperCase(),id=decodeURIComponent(teacherStudentDelete[2]);
      if(!roomAllowed(user,code))return json(res,404,{ok:false,error:'Turma não encontrada ou sem permissão.'});
      const row=db.prepare('SELECT id FROM students WHERE id=? AND room_code=?').get(id,code); if(!row)return json(res,404,{ok:false,error:'Aluno não encontrado nesta turma.'});
      db.prepare('UPDATE students SET room_code=? , updated_at=? WHERE id=?').run('GERAL',now(),id);
      return json(res,200,{ok:true});
    }

    if (req.method === 'GET' && url.pathname === '/api/rooms') {
      const rows = db.prepare('SELECT code, teacher_name, created_at FROM rooms ORDER BY created_at DESC').all();
      return json(res, 200, { ok: true, rooms: rows.map(r => ({ code: r.code, teacherName: r.teacher_name, createdAt: r.created_at })) });
    }
    if (req.method === 'POST' && url.pathname === '/api/rooms') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const b = await readBody(req), code = clean(b.code, 12).toUpperCase().replace(/[^A-Z0-9_-]/g, ''), teacherName = clean(b.teacherName, 80) || user.displayName;
      if (!code) return json(res, 400, { ok: false, error: 'Código de turma obrigatório.' });
      if (db.prepare('SELECT code FROM rooms WHERE code=?').get(code)) return json(res, 409, { ok: false, error: 'Essa turma já existe.' });
      db.prepare('INSERT INTO rooms (id,code,teacher_name,teacher_user_id,created_at) VALUES (?,?,?,?,?)').run(newId('ROOM'), code, teacherName, user.id, now());
      return json(res, 201, { ok: true, code, teacherName });
    }

    if (req.method === 'GET' && url.pathname === '/api/students') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const room = clean(url.searchParams.get('room'), 12).toUpperCase();
      const rows = room ? db.prepare('SELECT * FROM students WHERE room_code=? ORDER BY name').all(room) : db.prepare('SELECT * FROM students ORDER BY name').all();
      return json(res, 200, { ok: true, students: rows.map(studentRow) });
    }
    if (req.method === 'POST' && url.pathname === '/api/students/upsert') {
      const user = requireRole(req, res, ['teacher','admin']); if (!user) return;
      const b = await readBody(req), name=clean(b.name,80), course=clean(b.course,60), year=clean(b.year,30), roomCode=(clean(b.roomCode,12)||'GERAL').toUpperCase();
      if (!name || !course || !year) return json(res,400,{ok:false,error:'Nome, curso e ano são obrigatórios.'});
      if (!db.prepare('SELECT code FROM rooms WHERE code=?').get(roomCode)) return json(res,400,{ok:false,error:'Turma não encontrada.'});
      let row = b.id ? db.prepare('SELECT * FROM students WHERE id=?').get(clean(b.id,80)) : null;
      if (!row) row=db.prepare('SELECT * FROM students WHERE lower(name)=lower(?) AND room_code=?').get(name,roomCode);
      const timestamp=now();
      if(row) db.prepare('UPDATE students SET name=?,course=?,year=?,room_code=?,updated_at=? WHERE id=?').run(name,course,year,roomCode,timestamp,row.id);
      else { const id=newId('ALU'); db.prepare('INSERT INTO students (id,name,course,year,room_code,xp,level,created_at,updated_at,user_id) VALUES (?,?,?,?,?,?,?,?,?,NULL)').run(id,name,course,year,roomCode,0,1,timestamp,timestamp); row=db.prepare('SELECT * FROM students WHERE id=?').get(id); }
      const fresh=db.prepare('SELECT * FROM students WHERE id=?').get(row.id);
      return json(res,200,{ok:true,student:studentRow(fresh)});
    }

    const progressMatch=url.pathname.match(/^\/api\/students\/([^/]+)\/progress$/);
    if(progressMatch && req.method==='GET'){
      const user=getAuth(req); if(!user) return json(res,401,{ok:false,error:'Autenticação necessária.'});
      const id=decodeURIComponent(progressMatch[1]);
      if(user.role==='student' && user.studentId!==id) return json(res,403,{ok:false,error:'Você só pode acessar seu próprio progresso.'});
      const student=db.prepare('SELECT * FROM students WHERE id=?').get(id); if(!student)return json(res,404,{ok:false,error:'Aluno não encontrado.'});
      const rows=db.prepare('SELECT key,value,updated_at FROM progress WHERE student_id=? ORDER BY key').all(id);
      const progress={}; for(const r of rows){try{progress[r.key]=JSON.parse(r.value)}catch{progress[r.key]=r.value}}
      return json(res,200,{ok:true,student:studentRow(student),progress});
    }
    if(progressMatch && req.method==='POST'){
      const user=getAuth(req); if(!user)return json(res,401,{ok:false,error:'Autenticação necessária.'});
      const id=decodeURIComponent(progressMatch[1]); if(user.role==='student'&&user.studentId!==id)return json(res,403,{ok:false,error:'Você só pode alterar seu próprio progresso.'});
      if(!db.prepare('SELECT id FROM students WHERE id=?').get(id))return json(res,404,{ok:false,error:'Aluno não encontrado.'});
      const b=await readBody(req),key=clean(b.key,100); if(!key)return json(res,400,{ok:false,error:'Chave de progresso obrigatória.'});
      const value=JSON.stringify(b.value??null),timestamp=now();
      db.prepare(`INSERT INTO progress(student_id,key,value,updated_at) VALUES(?,?,?,?) ON CONFLICT(student_id,key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at`).run(id,key,value,timestamp);
      if(b.xp!==undefined||b.level!==undefined){const xp=safeInt(b.xp,0),level=Math.max(1,safeInt(b.level,1));db.prepare('UPDATE students SET xp=?,level=?,updated_at=? WHERE id=?').run(xp,level,timestamp,id);}
      return json(res,200,{ok:true});
    }

    const studentSummaryMatch=url.pathname.match(/^\/api\/students\/([^/]+)\/summary$/);
    if(studentSummaryMatch && req.method==='GET'){
      const user=getAuth(req); if(!user)return json(res,401,{ok:false,error:'Autenticação necessária.'});
      const id=decodeURIComponent(studentSummaryMatch[1]);
      const student=db.prepare('SELECT * FROM students WHERE id=?').get(id); if(!student)return json(res,404,{ok:false,error:'Aluno não encontrado.'});
      if(user.role==='student' && user.studentId!==id)return json(res,403,{ok:false,error:'Você só pode acessar seu próprio resumo.'});
      if(user.role==='teacher' && !roomAllowed(user,student.room_code))return json(res,403,{ok:false,error:'Você não tem acesso a este aluno.'});
      const stateRow=db.prepare('SELECT value,updated_at FROM progress WHERE student_id=? AND key=?').get(id,'state');
      let state=null; try{state=stateRow?JSON.parse(stateRow.value):null}catch{}
      const stats=state?.stats||{};
      const modules=Object.entries(state?.modules||{}).map(([moduleId,m])=>({moduleId,unlocked:!!m?.unlocked,attempts:safeInt(m?.attempts),stars:safeInt(m?.stars),best:safeInt(m?.best)}));
      const totalAnswered=safeInt(stats.totalAnswered), totalCorrect=safeInt(stats.totalCorrect);
      return json(res,200,{ok:true,student:studentRow(student),summary:{xp:safeInt(state?.xp,student.xp),coins:safeInt(state?.coins),level:safeInt(state?.level,student.level||1),totalAnswered,totalCorrect,accuracy:totalAnswered?Math.round(totalCorrect/totalAnswered*100):0,roundsPlayed:safeInt(stats.roundsPlayed),bestStreak:safeInt(state?.bestStreak),modules,updatedAt:stateRow?.updated_at||student.updated_at}});
    }

    if(req.method==='GET'&&url.pathname==='/api/ranking'){
      const user=getAuth(req); if(!user)return json(res,401,{ok:false,error:'Autenticação necessária.'});
      let room=clean(url.searchParams.get('room'),12).toUpperCase();
      if(user.role==='student') room=room||db.prepare('SELECT room_code FROM students WHERE id=?').get(user.studentId)?.room_code||'GERAL';
      if(user.role==='teacher' && room && !roomAllowed(user,room))return json(res,403,{ok:false,error:'Você não tem acesso a esta turma.'});
      if(!room && user.role==='teacher') room=db.prepare('SELECT code FROM rooms WHERE teacher_user_id=? ORDER BY created_at LIMIT 1').get(user.id)?.code||'';
      const rows=room?db.prepare('SELECT id,name,room_code,xp,level,updated_at FROM students WHERE room_code=? ORDER BY xp DESC, name ASC LIMIT 100').all(room):db.prepare('SELECT id,name,room_code,xp,level,updated_at FROM students ORDER BY xp DESC, name ASC LIMIT 100').all();
      const ranking=rows.map((r,i)=>({rank:i+1,id:r.id,name:r.name,roomCode:r.room_code,xp:r.xp,level:r.level,lastSync:r.updated_at}));
      const meId=user.role==='student'?user.studentId:null;
      const me=meId?ranking.find(r=>r.id===meId)||null:null;
      return json(res,200,{ok:true,room:room||null,total:ranking.length,me,ranking});
    }

    const eventMatch=url.pathname.match(/^\/api\/students\/([^/]+)\/events$/);
    if(eventMatch&&req.method==='POST'){
      const user=getAuth(req); if(!user)return json(res,401,{ok:false,error:'Autenticação necessária.'});
      const id=decodeURIComponent(eventMatch[1]); if(user.role==='student'&&user.studentId!==id)return json(res,403,{ok:false,error:'Permissão insuficiente.'});
      if(!db.prepare('SELECT id FROM students WHERE id=?').get(id))return json(res,404,{ok:false,error:'Aluno não encontrado.'});
      const b=await readBody(req),type=clean(b.type,60)||'EVENT';
      db.prepare('INSERT INTO activity_events(student_id,type,payload,created_at) VALUES(?,?,?,?)').run(id,type,JSON.stringify(b.payload??{}),now());
      return json(res,201,{ok:true});
    }
    if(req.method==='GET'&&url.pathname==='/api/events'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const limit=Math.min(200,Math.max(1,safeInt(url.searchParams.get('limit'),50)));
      const rows=db.prepare(`SELECT e.id,e.student_id,e.type,e.payload,e.created_at,s.name FROM activity_events e LEFT JOIN students s ON s.id=e.student_id ORDER BY e.id DESC LIMIT ${limit}`).all();
      return json(res,200,{ok:true,events:rows});
    }

    if(req.method==='GET'&&url.pathname==='/api/teacher/report'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const requestedRoom=(clean(url.searchParams.get('room'),12)||'').toUpperCase();
      let rooms=roomRowsFor(user).map(r=>r.code);
      if(requestedRoom){ if(!roomAllowed(user,requestedRoom)) return json(res,403,{ok:false,error:'Você não tem acesso a esta turma.'}); rooms=[requestedRoom]; }
      if(!rooms.length) return json(res,200,{ok:true,rooms:[],students:[],summary:{students:0,online:0,avgAccuracy:0,avgXp:0,completionRate:0}});
      const placeholders=rooms.map(()=>'?').join(',');
      const rows=db.prepare(`SELECT * FROM students WHERE room_code IN (${placeholders}) ORDER BY xp DESC,name ASC`).all(...rooms);
      const onlineCut=new Date(Date.now()-45*1000).toISOString();
      const students=rows.map(st=>{
        const stateRow=db.prepare('SELECT value,updated_at FROM progress WHERE student_id=? AND key=?').get(st.id,'state');
        let state={}; try{state=stateRow?JSON.parse(stateRow.value)||{}:{}}catch{}
        const stats=state.stats||{}; const answered=safeInt(stats.totalAnswered), correct=safeInt(stats.totalCorrect);
        const modules=state.modules||{}; const attempted=Object.values(modules).filter(m=>safeInt(m?.attempts)>0).length;
        const presence=db.prepare('SELECT last_seen,page FROM presence WHERE student_id=?').get(st.id);
        const online=!!presence && presence.last_seen>=onlineCut;
        return {id:st.id,name:st.name,course:st.course,year:st.year,roomCode:st.room_code,xp:safeInt(state.xp,st.xp),level:safeInt(state.level,st.level||1),accuracy:answered?Math.round(correct/answered*100):0,totalAnswered:answered,totalCorrect:correct,roundsPlayed:safeInt(stats.roundsPlayed),modulesAttempted:attempted,lastSync:stateRow?.updated_at||st.updated_at,lastSeen:presence?.last_seen||null,page:presence?.page||null,online};
      });
      const avgAccuracy=students.length?Math.round(students.reduce((a,s)=>a+s.accuracy,0)/students.length):0;
      const avgXp=students.length?Math.round(students.reduce((a,s)=>a+s.xp,0)/students.length):0;
      const moduleTarget=8; const completionRate=students.length?Math.round(students.reduce((a,s)=>a+Math.min(1,s.modulesAttempted/moduleTarget),0)/students.length*100):0;
      return json(res,200,{ok:true,rooms,students,summary:{students:students.length,online:students.filter(s=>s.online).length,avgAccuracy,avgXp,completionRate}});
    }

    if(req.method==='GET'&&url.pathname==='/api/teacher/report.csv'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const requestedRoom=(clean(url.searchParams.get('room'),12)||'').toUpperCase();
      let rooms=roomRowsFor(user).map(r=>r.code);
      if(requestedRoom){if(!roomAllowed(user,requestedRoom))return json(res,403,{ok:false,error:'Você não tem acesso a esta turma.'});rooms=[requestedRoom];}
      const rows=rooms.length?db.prepare(`SELECT id,name,course,year,room_code,xp,level,updated_at FROM students WHERE room_code IN (${rooms.map(()=>'?').join(',')}) ORDER BY room_code,name`).all(...rooms):[];
      const escCsv=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
      const lines=['Aluno,Curso,Ano,Turma,XP,Nível,Última atualização',...rows.map(r=>[r.name,r.course,r.year,r.room_code,r.xp,r.level,r.updated_at].map(escCsv).join(','))];
      return send(res,200,'\ufeff'+lines.join('\r\n'),'text/csv; charset=utf-8',{ 'Content-Disposition':'attachment; filename="cyber-academy-relatorio.csv"' });
    }

    if(req.method==='GET'&&url.pathname==='/api/teacher/dashboard'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const allowedRooms = user.role === 'admin' ? null : db.prepare('SELECT code FROM rooms WHERE teacher_user_id=?').all(user.id).map(r=>r.code);
      const rows = allowedRooms === null ? db.prepare('SELECT * FROM students ORDER BY name').all() : (allowedRooms.length ? db.prepare(`SELECT * FROM students WHERE room_code IN (${allowedRooms.map(()=>'?').join(',')}) ORDER BY name`).all(...allowedRooms) : []);
      const students=rows.map(student=>{
        const stateRow=db.prepare('SELECT value,updated_at FROM progress WHERE student_id=? AND key=?').get(student.id,'state');
        let state=null; try{state=stateRow?JSON.parse(stateRow.value):null}catch{}
        const stats=state?.stats||{}; const totalAnswered=safeInt(stats.totalAnswered), totalCorrect=safeInt(stats.totalCorrect);
        return { ...studentRow(student), lastSync: stateRow?.updated_at || student.updated_at, state, summary:{totalAnswered,totalCorrect,accuracy:totalAnswered?Math.round(totalCorrect/totalAnswered*100):0,roundsPlayed:safeInt(stats.roundsPlayed),bestStreak:safeInt(state?.bestStreak),modules:Object.entries(state?.modules||{}).map(([moduleId,m])=>({moduleId,stars:safeInt(m?.stars),attempts:safeInt(m?.attempts),best:safeInt(m?.best)}))} };
      });
      const roomRows = roomRowsFor(user);
      const rooms=roomRows.map(r=>({code:r.code,teacherName:r.teacher_name,teacherUserId:r.teacher_user_id,createdAt:r.created_at,studentCount:db.prepare('SELECT COUNT(*) AS n FROM students WHERE room_code=?').get(r.code).n}));
      const events = allowedRooms === null ? db.prepare('SELECT e.id,e.student_id,e.type,e.payload,e.created_at,s.name FROM activity_events e LEFT JOIN students s ON s.id=e.student_id ORDER BY e.id DESC LIMIT 100').all() : (allowedRooms.length ? db.prepare(`SELECT e.id,e.student_id,e.type,e.payload,e.created_at,s.name FROM activity_events e LEFT JOIN students s ON s.id=e.student_id WHERE e.student_id IN (SELECT id FROM students WHERE room_code IN (${allowedRooms.map(()=>'?').join(',')})) ORDER BY e.id DESC LIMIT 100`).all(...allowedRooms) : []);
      return json(res,200,{ok:true,user:{id:user.id,role:user.role,displayName:user.displayName},students,rooms,events});
    }

    // Stage 9 — calendário, notificações e entregas centralizadas
    if(req.method==='GET'&&url.pathname==='/api/notifications'){
      const user=requireRole(req,res,['student','teacher','admin']); if(!user)return;
      const limit=Math.min(100,Math.max(1,safeInt(url.searchParams.get('limit'),30)));
      const rows=db.prepare(`SELECT id,title,body,kind,read_at,created_at FROM notifications WHERE (user_id=? OR (user_id IS NULL AND room_code IN (SELECT room_code FROM students WHERE user_id=?))) ORDER BY created_at DESC LIMIT ${limit}`).all(user.id,user.id);
      return json(res,200,{ok:true,notifications:rows});
    }
    if(req.method==='POST'&&url.pathname==='/api/notifications/read'){
      const user=requireRole(req,res,['student','teacher','admin']); if(!user)return;
      const b=await readBody(req); const id=clean(b.id,80);
      if(id) db.prepare('UPDATE notifications SET read_at=? WHERE id=? AND (user_id=? OR (user_id IS NULL AND room_code IN (SELECT room_code FROM students WHERE user_id=?)))').run(now(),id,user.id,user.id);
      return json(res,200,{ok:true});
    }
    if(req.method==='GET'&&url.pathname==='/api/calendar'){
      const user=requireRole(req,res,['student','teacher','admin']); if(!user)return;
      let rows=[];
      if(user.role==='student') rows=db.prepare(`SELECT e.* FROM calendar_events e JOIN students s ON s.room_code=e.room_code WHERE s.user_id=? ORDER BY e.starts_at ASC LIMIT 200`).all(user.id);
      else if(user.role==='admin') rows=db.prepare('SELECT * FROM calendar_events ORDER BY starts_at ASC LIMIT 200').all();
      else { const rooms=roomRowsFor(user).map(r=>r.code); rows=rooms.length?db.prepare(`SELECT * FROM calendar_events WHERE room_code IN (${rooms.map(()=>'?').join(',')}) ORDER BY starts_at ASC LIMIT 200`).all(...rooms):[]; }
      return json(res,200,{ok:true,events:rows});
    }
    if(req.method==='POST'&&url.pathname==='/api/calendar'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const b=await readBody(req), title=clean(b.title,120), description=clean(b.description,500), room=clean(b.roomCode,12).toUpperCase(), starts=clean(b.startsAt,40), ends=clean(b.endsAt,40), type=clean(b.type,30)||'event';
      if(!title||!room||!starts||!roomAllowed(user,room)) return json(res,400,{ok:false,error:'Dados inválidos ou turma sem permissão.'});
      const id=newId('EVT'); db.prepare('INSERT INTO calendar_events(id,title,description,room_code,starts_at,ends_at,type,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?)').run(id,title,description,room,starts,ends||null,type,user.id,now());
      const students=db.prepare('SELECT user_id FROM students WHERE room_code=? AND user_id IS NOT NULL').all(room); for(const st of students) db.prepare('INSERT INTO notifications(id,user_id,room_code,title,body,kind,created_at) VALUES (?,?,?,?,?,?,?)').run(newId('NTF'),st.user_id,room,'Novo evento',title,'calendar',now());
      return json(res,201,{ok:true,id});
    }
    if(req.method==='GET'&&url.pathname==='/api/assignments'){
      const user=requireRole(req,res,['student','teacher','admin']); if(!user)return;
      let rows=[];
      if(user.role==='student') rows=db.prepare(`SELECT a.*,s.id AS submission_id,s.score,s.feedback,s.submitted_at,s.status AS submission_status FROM assignments a JOIN students st ON st.room_code=a.room_code LEFT JOIN submissions s ON s.assignment_id=a.id AND s.student_id=st.id WHERE st.user_id=? ORDER BY COALESCE(a.due_at,'9999') ASC,a.created_at DESC`).all(user.id);
      else { const rooms=user.role==='admin'?db.prepare('SELECT code FROM rooms').all().map(r=>r.code):roomRowsFor(user).map(r=>r.code); rows=rooms.length?db.prepare(`SELECT a.*, (SELECT COUNT(*) FROM submissions s WHERE s.assignment_id=a.id) AS submissions_count FROM assignments a WHERE a.room_code IN (${rooms.map(()=>'?').join(',')}) ORDER BY COALESCE(a.due_at,'9999') ASC,a.created_at DESC`).all(...rooms):[]; }
      return json(res,200,{ok:true,assignments:rows});
    }
    if(req.method==='POST'&&url.pathname==='/api/assignments'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const b=await readBody(req), title=clean(b.title,140), description=clean(b.description,1500), room=clean(b.roomCode,12).toUpperCase(), due=clean(b.dueAt,40), maxAttempts=Math.min(10,Math.max(1,safeInt(b.maxAttempts,1))), xp=Math.min(5000,Math.max(0,safeInt(b.xpReward,0)));
      if(!title||!room||!roomAllowed(user,room)) return json(res,400,{ok:false,error:'Título ou turma inválidos.'});
      const id=newId('ASN'); db.prepare('INSERT INTO assignments(id,title,description,room_code,due_at,max_attempts,xp_reward,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?)').run(id,title,description,room,due||null,maxAttempts,xp,user.id,now());
      const students=db.prepare('SELECT user_id FROM students WHERE room_code=? AND user_id IS NOT NULL').all(room); for(const st of students) db.prepare('INSERT INTO notifications(id,user_id,room_code,title,body,kind,created_at) VALUES (?,?,?,?,?,?,?)').run(newId('NTF'),st.user_id,' '+room,'Nova atividade',title,'assignment',now());
      return json(res,201,{ok:true,id});
    }
    const submissionMatch=url.pathname.match(/^\/api\/assignments\/([^/]+)\/submit$/);
    if(req.method==='POST'&&submissionMatch){
      const user=requireRole(req,res,['student']); if(!user)return;
      const aid=decodeURIComponent(submissionMatch[1]), b=await readBody(req), content=clean(b.content,10000);
      const st=db.prepare('SELECT id,room_code FROM students WHERE user_id=?').get(user.id); const a=db.prepare('SELECT * FROM assignments WHERE id=?').get(aid);
      if(!st||!a||st.room_code!==a.room_code) return json(res,403,{ok:false,error:'Atividade não disponível para este aluno.'});
      if(a.due_at && new Date(a.due_at).getTime()<Date.now()) return json(res,409,{ok:false,error:'Prazo encerrado.'});
      const existing=db.prepare('SELECT id FROM submissions WHERE assignment_id=? AND student_id=?').get(aid,st.id);
      if(existing) return json(res,409,{ok:false,error:'Você já enviou esta atividade.'});
      db.prepare('INSERT INTO submissions(id,assignment_id,student_id,content,submitted_at) VALUES (?,?,?,?,?)').run(newId('SUB'),aid,st.id,content,now());
      db.prepare('INSERT INTO activity_events(student_id,type,payload,created_at) VALUES (?,?,?,?)').run(st.id,'assignment_submitted',JSON.stringify({assignmentId:aid,title:a.title}),now());
      return json(res,201,{ok:true});
    }
    if(req.method==='GET'&&url.pathname==='/api/teacher/submissions'){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const rows=user.role==='admin'?db.prepare(`SELECT s.*,a.title,a.room_code,st.name FROM submissions s JOIN assignments a ON a.id=s.assignment_id JOIN students st ON st.id=s.student_id ORDER BY s.submitted_at DESC LIMIT 300`).all():db.prepare(`SELECT s.*,a.title,a.room_code,st.name FROM submissions s JOIN assignments a ON a.id=s.assignment_id JOIN students st ON st.id=s.student_id WHERE a.room_code IN (SELECT code FROM rooms WHERE teacher_user_id=?) ORDER BY s.submitted_at DESC LIMIT 300`).all(user.id);
      return json(res,200,{ok:true,submissions:rows});
    }
    const gradeMatch=url.pathname.match(/^\/api\/submissions\/([^/]+)\/grade$/);
    if(req.method==='POST'&&gradeMatch){
      const user=requireRole(req,res,['teacher','admin']); if(!user)return;
      const b=await readBody(req), score=Number(b.score), feedback=clean(b.feedback,1500), sub=db.prepare('SELECT s.*,a.title,a.room_code FROM submissions s JOIN assignments a ON a.id=s.assignment_id WHERE s.id=?').get(decodeURIComponent(gradeMatch[1]));
      if(!sub||!Number.isFinite(score)||score<0||score>10||!roomAllowed(user,sub.room_code)) return json(res,400,{ok:false,error:'Correção inválida.'});
      db.prepare('UPDATE submissions SET score=?,feedback=?,status=? WHERE id=?').run(score,feedback,'graded',sub.id);
      const student=db.prepare('SELECT user_id FROM students WHERE id=?').get(sub.student_id); if(student?.user_id) db.prepare('INSERT INTO notifications(id,user_id,title,body,kind,created_at) VALUES (?,?,?,?,?,?)').run(newId('NTF'),student.user_id,'Atividade corrigida',`${sub.title}: nota ${score.toFixed(1)}`,'grade',now());
      return json(res,200,{ok:true});
    }

    if(req.method==='GET'&&url.pathname==='/api/admin/audit'){
      const user=requireRole(req,res,['admin']); if(!user)return;
      const limit=Math.min(200,Math.max(1,safeInt(url.searchParams.get('limit'),100)));
      const rows=db.prepare(`SELECT a.id,a.action,a.ip,a.details,a.created_at,u.username,u.display_name FROM audit_log a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT ${limit}`).all();
      return json(res,200,{ok:true,logs:rows});
    }

    return json(res,404,{ok:false,error:'Endpoint não encontrado.'});
  } catch(err){ console.error('API error:',err); return json(res,500,{ok:false,error:'Erro interno do servidor.'}); }
}

function safeFilePath(urlPath){
  const decoded=decodeURIComponent(urlPath.split('?')[0]); const relative=decoded==='/'?'index.html':decoded.replace(/^\/+/,'');
  const filePath=path.resolve(ROOT,relative); if(filePath!==ROOT&&!filePath.startsWith(ROOT+path.sep))return null; return filePath;
}
const requestHandler=async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','SAMEORIGIN');
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  const url=new URL(req.url||'/',`${PROTOCOL}://${req.headers.host||'localhost'}`);
  if(url.pathname.startsWith('/api/'))return api(req,res,url);
  if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,'Method Not Allowed');
  let filePath; try{filePath=safeFilePath(url.pathname)}catch{return send(res,400,'Bad Request')}
  if(!filePath)return send(res,403,'Forbidden');
  fs.stat(filePath,(err,stat)=>{if(err||!stat.isFile())return send(res,404,'Not Found');const ext=path.extname(filePath).toLowerCase();res.writeHead(200,{'Content-Type':MIME[ext]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')return res.end();fs.createReadStream(filePath).pipe(res);});
};
const server = USE_HTTPS ? https.createServer({ key: fs.readFileSync(TLS_KEY), cert: fs.readFileSync(TLS_CERT) }, requestHandler) : http.createServer(requestHandler);
server.on('error',err=>{if(err.code==='EADDRINUSE')console.error(`A porta ${PORT} já está em uso.`);else console.error('Erro no servidor:',err);process.exit(1)});
function getLanIPv4Addresses(){const interfaces=os.networkInterfaces(),addresses=[];for(const entries of Object.values(interfaces))for(const info of entries||[])if(info.family==='IPv4'&&!info.internal)addresses.push(info.address);return[...new Set(addresses)]}
server.listen(PORT,HOST,()=>{console.log('');console.log('==============================================');console.log('      CYBER ACADEMY - VERSÃO FINAL LOCAL');console.log('==============================================');console.log(`Servidor escutando na porta ${PORT}`);console.log(`Neste computador: ${PROTOCOL}://localhost:${PORT}`);const ips=getLanIPv4Addresses();if(ips.length){console.log('');console.log('Acesso pela rede local:');for(const ip of ips)console.log(`  ${PROTOCOL}://${ip}:${PORT}`)}console.log('');console.log(`API: ${PROTOCOL}://localhost:${PORT}/api/health`);console.log(`Banco SQLite: ${DB_FILE}`);console.log('Autenticação: alunos + professores + admin');
console.log(`Modo: ${USE_HTTPS ? 'HTTPS/TLS' : 'HTTP - rede local'}`);
console.log('Gestão de turmas, alunos e progresso: ativa');console.log('Sessões e permissões ativas.');console.log('Para parar: Ctrl + C');console.log('==============================================');});

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
function shutdown(){ console.log('\nEncerrando Cyber Academy...'); try { db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now()); db.close(); } catch (_) {} server.close(()=>process.exit(0)); setTimeout(()=>process.exit(0), 2000).unref(); }
