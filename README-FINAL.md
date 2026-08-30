# Cyber Academy — Versão Final Local

Esta versão consolida as etapas de servidor central, autenticação, turmas, progresso, ranking, agenda, notificações e entregas e acrescenta a camada de finalização operacional.

## Requisitos
- Windows 10/11
- Node.js 22.5+ (Node 24 recomendado)
- Não exige `npm install`: o servidor usa módulos nativos do Node.

## Início rápido
1. Extraia a pasta.
2. Execute `start-server.bat`.
3. Abra `http://localhost:3000`.
4. Para outro PC na mesma rede, use o endereço LAN mostrado na janela do servidor.
5. Mantenha a janela do servidor aberta.

## Contas locais de demonstração
- Professor: `professor` / `CyberAcademy@2026`
- Admin: `admin` / `Admin@2026`

Essas contas são criadas automaticamente na primeira vez que o servidor é executado (arquivo `data/cyber-academy.sqlite` ainda não existe). O nome de usuário não diferencia maiúsculas de minúsculas.

Antes de compartilhar a instalação, crie `config.env` a partir de `config.example.env` e troque as senhas (`CA_TEACHER_PASSWORD` e `CA_ADMIN_PASSWORD`). Se o usuário já tiver sido criado no banco, alterar a variável não altera a senha existente; nesse caso, remova o banco somente em ambiente de desenvolvimento ou implemente uma troca de senha administrativa.

## Banco e backup
O banco fica em `data/cyber-academy.sqlite`.

Para backup, pare o servidor e execute `backup-database.bat`. Os backups ficam em `backups/`.

Para restaurar, pare o servidor e execute `restore-database.bat`.

## Segurança adicionada
- Senhas com scrypt.
- Sessões com token aleatório armazenado como hash.
- Cookie HttpOnly + SameSite=Lax e Secure quando HTTPS está ativo.
- Limite de tentativas de login por IP.
- Validação de permissões por papel/turma.
- Limite de corpo JSON de 1 MB.
- Headers de segurança básicos.
- Auditoria de login/logout e endpoint administrativo de auditoria.
- Encerramento gracioso do servidor.

## HTTPS
O servidor detecta HTTPS automaticamente quando `CA_TLS_KEY` e `CA_TLS_CERT` apontam para arquivos PEM válidos. Nesse modo, a URL passa a ser `https://...` e os cookies recebem `Secure`.

Para uso público, utilize certificado válido de uma autoridade confiável e, preferencialmente, um proxy reverso (Nginx/Caddy/Cloudflare) na frente do Node.

## Antes de colocar na internet
- Troque todas as credenciais padrão.
- Use HTTPS.
- Faça backup automático.
- Restrinja o firewall.
- Não exponha diretamente uma instalação de desenvolvimento sem revisão.
- Use um banco/servidor com rotina de backup e monitoramento adequados para produção.

## Checklist de conclusão
- [ ] Testar login de aluno
- [ ] Testar login de professor
- [ ] Criar turma
- [ ] Entrar com aluno na turma
- [ ] Testar sincronização de progresso
- [ ] Testar ranking
- [ ] Testar agenda/notificações
- [ ] Testar entrega e correção
- [ ] Testar acesso por outro PC na LAN
- [ ] Criar e restaurar um backup
- [ ] Trocar credenciais de demonstração
- [ ] Configurar HTTPS antes de qualquer acesso público

## Acesso do aluno — código da turma obrigatório

O acesso do aluno não utiliza mais PIN. O aluno informa:
- nome;
- código da turma (obrigatório, fornecido pelo professor);
- curso;
- ano.

O servidor valida se o código da turma existe antes de criar/abrir o perfil do aluno. Não existe mais entrada na turma geral deixando o código em branco.

**Atenção de segurança:** como não há PIN, qualquer pessoa que souber o nome de um aluno e o código da turma consegue acessar (e editar) o perfil desse aluno. Isso é aceitável em rede local fechada, mas **não é recomendado para instalações expostas à internet** sem adicionar uma camada extra de verificação (ex.: PIN por aluno).


## Guia de instalação
Abra `GUIA-INSTALACAO.html` no navegador para consultar o guia completo de instalação, acesso local, rede, professor, aluno e solução de problemas.
