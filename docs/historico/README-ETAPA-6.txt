CYBER ACADEMY — ETAPA 6
Servidor central + progresso sincronizado + ranking

NOVIDADES
- Progresso do aluno sincronizado com o SQLite central.
- XP e nível ficam registrados no servidor.
- Módulos, estrelas, tentativas e melhores pontuações ficam disponíveis para o professor.
- Precisão, respostas, rodadas e melhor sequência são consolidadas no servidor.
- Ranking por turma, ordenado por XP.
- Aluno vê sua posição no ranking da turma.
- Professor pode abrir o progresso detalhado de cada aluno.
- Eventos de login, entrada em turma e sincronização ficam registrados.
- Mantidos os controles de autenticação, permissões e gestão de turmas da Etapa 5.
- O aluno continua com cache local para tolerar pequenas interrupções, mas o servidor é a fonte compartilhada quando autenticado.

COMO EXECUTAR
1. Extraia o ZIP.
2. Execute start-server.bat.
3. Abra http://localhost:3000
4. Para outro PC na mesma rede, use o IP LAN exibido pelo servidor.

CONTA DE DEMONSTRAÇÃO
Usuário: professor
Senha: CyberAcademy@2026

ADMIN
Usuário: admin
Senha: Admin@2026

TESTES
- API: http://localhost:3000/api/health
- O endpoint /api/ranking exige autenticação.

IMPORTANTE
As credenciais acima são de desenvolvimento local. Troque-as antes de publicar o sistema na internet.
A Etapa 6 ainda é uma arquitetura local/LAN; não exponha a porta 3000 diretamente à internet.
