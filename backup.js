const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const root = __dirname;
const dataDir = path.join(root, 'data');
const backupDir = path.join(root, 'backups');
const dbFile = path.join(dataDir, 'cyber-academy.sqlite');
fs.mkdirSync(backupDir, { recursive: true });
if (!fs.existsSync(dbFile)) {
  console.error('Banco ainda não existe. Inicie o servidor pelo menos uma vez.');
  process.exit(1);
}
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const out = path.join(backupDir, `cyber-academy-${stamp}.sqlite`);
const db = new DatabaseSync(dbFile, { readOnly: true });
try {
  db.exec(`VACUUM INTO '${out.replace(/'/g, "''")}'`);
  console.log(`Backup criado com sucesso:\n${out}`);
} finally {
  db.close();
}
