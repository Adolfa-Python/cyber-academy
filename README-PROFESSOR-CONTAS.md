# Cyber Academy — Contas de Professor

A versão atual não exige uma senha padrão fixa para professores.

## Primeiro acesso
1. Inicie o servidor com `start-server.bat`.
2. Abra `http://localhost:3000`.
3. Entre em **Painel do Professor**.
4. Clique em **Criar conta de professor**.
5. Informe nome, usuário e a senha que deseja usar.
6. A conta é criada no SQLite e uma sessão é iniciada automaticamente.

## Regras
- Usuário: 3–40 caracteres, usando letras minúsculas, números, `.`, `_` ou `-`.
- Senha: mínimo de 8 caracteres.
- A senha é armazenada com scrypt, não em texto puro.
- Cada professor pode escolher sua própria senha.

## Observação de segurança
O cadastro direto de professor é adequado para desenvolvimento/rede local. Antes de publicar na internet, recomenda-se trocar o cadastro aberto por convite/aprovação do administrador.

## Migração legada
Se quiser manter uma conta de professor legada, defina `CA_TEACHER_PASSWORD` em `config.env`. Não existe mais uma senha padrão fixa no código.


## Guia de instalação
Abra `GUIA-INSTALACAO.html` no navegador para consultar o guia completo de instalação, acesso local, rede, professor, aluno e solução de problemas.
