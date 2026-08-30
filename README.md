# Cyber Academy — Servidor Local

Esta versão foi preparada para rodar localmente no seu computador usando o servidor HTTP nativo do Node.js.

## Requisitos

- Node.js 22.5 ou superior (recomendado: Node 24.x). O servidor usa o módulo nativo `node:sqlite`, disponível apenas a partir do Node 22.5 — versões mais antigas (v18/v20/v21) não conseguem iniciar o servidor.
- Não é necessário instalar Express ou executar `npm install`.

## Forma mais fácil

Dê dois cliques em `start-server.bat`.

Quando aparecer a mensagem de que o servidor está rodando, abra:

`http://localhost:3000`

## Pelo terminal do VS Code

Abra esta pasta no VS Code e execute:

```bash
node server.js
```

Depois abra no navegador:

`http://localhost:3000`

## Importante

Não abra `index.html` com duplo clique. O projeto usa `fetch()` para carregar as telas em `views/`, portanto deve ser acessado pelo servidor HTTP.

## Teste rápido

Abra:

`http://localhost:3000/api/health`

Se aparecer um JSON com `"ok": true`, o servidor está funcionando.

## Parar o servidor

No terminal onde o servidor está rodando, pressione `Ctrl + C`.


## Guia de instalação
Abra `GUIA-INSTALACAO.html` no navegador para consultar o guia completo de instalação, acesso local, rede, professor, aluno e solução de problemas.
