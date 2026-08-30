# Correção — Turmas centralizadas

- O professor agora cria a turma pelo servidor central (`POST /api/teacher/rooms`).
- O código gerado pelo servidor é de 6 caracteres.
- O painel do professor carrega as turmas do SQLite do servidor.
- Salas antigas que existiam apenas no localStorage são migradas automaticamente para o servidor após o professor entrar.
- Excluir sala usa o endpoint do servidor.
- O aluno entra somente com nome + código da turma + curso + ano, sem PIN.
- O código da turma do aluno é obrigatório e deve ter exatamente 6 caracteres alfanuméricos.
- Isso permite que um código criado pelo professor seja reconhecido por outros computadores na mesma rede.


## Guia de instalação
Abra `GUIA-INSTALACAO.html` no navegador para consultar o guia completo de instalação, acesso local, rede, professor, aluno e solução de problemas.
