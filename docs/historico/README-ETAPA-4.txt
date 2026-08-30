# Cyber Academy — Etapa 4

Servidor central local com autenticação real, sessões, permissões por função e sincronização do progresso.

## Iniciar
1. Execute `start-server.bat`.
2. Abra `http://localhost:3000`.
3. Para outro computador da mesma rede, use o endereço LAN mostrado no terminal.

## Contas de demonstração
- Professor: usuário `professor` / senha `CyberAcademy@2026`
- Administrador: usuário `admin` / senha `Admin@2026`

**Troque essas credenciais antes de expor o servidor fora da rede local.**

## Aluno
O aluno entra com nome, curso, ano, turma e um PIN de 4–8 números. No primeiro acesso o servidor cria a conta; nos seguintes, o PIN é validado.

## O que a Etapa 4 protege
- Professor/admin: painel, lista de alunos, turmas, eventos e dashboard central.
- Aluno: somente o próprio progresso e eventos.
- Sessão em cookie HttpOnly.
- Senhas/PINs armazenados com scrypt, não em texto puro.
- Progresso do aluno é sincronizado para SQLite sob a chave `state`.

## Observação
Esta etapa é para uso local/LAN. Ainda não é uma configuração de produção na internet: falta HTTPS, gestão de segredos, recuperação de conta, rate limiting e endurecimento de infraestrutura.
