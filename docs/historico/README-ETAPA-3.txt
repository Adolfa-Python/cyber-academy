CYBER ACADEMY — ETAPA 3: SERVIDOR CENTRAL + BANCO DE DADOS

O que esta versão adiciona:
- Servidor HTTP acessível pela rede local.
- Banco SQLite compartilhado em data/cyber-academy.sqlite.
- Cadastro/sincronização central de alunos.
- Turmas centralizadas.
- Progresso por aluno.
- Eventos de atividade.
- Estatísticas do servidor.
- Vários computadores podem acessar o mesmo servidor ao mesmo tempo.
- O login mantém fallback local caso a API fique temporariamente indisponível.

REQUISITO
Node.js 22.5+ (recomendado: Node 24.x). Esta versão usa node:sqlite e não precisa de npm install.

COMO INICIAR
1. Extraia o ZIP.
2. Abra a pasta do projeto.
3. Execute start-server.bat.
4. No servidor, abra http://localhost:3000
5. Em outros computadores da mesma rede, abra o IP mostrado no terminal, por exemplo:
   http://192.168.1.102:3000

TESTES
- http://localhost:3000/api/health
- http://localhost:3000/api/stats
- http://localhost:3000/api/students
- http://localhost:3000/api/rooms

BANCO DE DADOS
O arquivo é criado automaticamente na primeira inicialização:
 data/cyber-academy.sqlite

Não apague esse arquivo se quiser manter os dados.

IMPORTANTE
Esta etapa ainda é um ambiente de desenvolvimento/rede local. Ela não implementa autenticação forte, HTTPS ou exposição segura à internet. Para publicar externamente, a próxima etapa deve adicionar autenticação, sessões, permissões, HTTPS e uma política de backup.
