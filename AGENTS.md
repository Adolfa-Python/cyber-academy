# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Cyber Academy — decisões permanentes

- Esta etapa implementa o desktop dos rascunhos aprovados; a versão móvel dedicada fica para depois.
- Azul claro, branco e azul-marinho; acesso em duas colunas; menu interno na lateral esquerda.
- A apresentação é a página inicial e leva ao acesso. Alunos podem criar conta e entrar em uma turma depois.
- Ordem dos módulos: Phishing por e-mail, Smishing/SMS, HTTPS, QR Code, redes sociais, Vishing/ligações.
- Cada módulo tem níveis 1–2 fáceis, 3–4 médios, 5–6 difíceis e 7–8 Coringas opcionais. Concluir os seis principais libera o módulo seguinte.
- Cada nível usa dez situações e aprovação de pelo menos 80%. Priorizar inéditas; oferecer rodada menor com as restantes; após esgotamento, revisão seguida de nova tentativa embaralhada.
- Feedback e explicação ficam ao lado da simulação. Revisão abaixo do resultado, inicialmente recolhida. Sair/recarregar abandona a rodada, preservando progresso concluído.
- Professor: Minhas turmas, acompanhamento detalhado somente dos módulos e comentários individuais. Campus independente e fora dessa avaliação.
- Não introduzir loja, XP, notificações ou novas mecânicas sem necessidade definida pelo usuário.
- Catálogo atual: 606 situações, com revisão editorial dos 600 cenários e seis novos. Não anunciar 1.440. Os conjuntos têm 30, dificuldade exata e avaliações equilibradas; há compartilhamento entre níveis. Consulte docs/revisao-conteudo.md.
- Campus exportado para web, com salvamento por aluno. Campanha e ponte de salvamento têm testes automatizados. Não afirmar que gameplay web foi validado visualmente: o navegador de QA não oferece WebGL 2.
- A implementação exige Node.js/SQLite. O worker estático fornecido pelo template não substitui essa API.
- Não publicar a nova versão nem alterar o site anterior sem uma instrução de publicação.

## Versão privada de prática
- Autorizada pelo usuário para navegar e usar por link. Preservar acesso privado.
- Persistência local, sem contas reais. Área do professor demonstrativa. Não apresentar isso como backend de produção.

## Refinamento solicitado
- Referências: Shimmer Button (Magic UI, encontrado no 21st.dev) e SpotlightCard (React Bits). Manter azul claro e movimento discreto.
- Abertura de 2,5 segundos, somente ao abrir/recarregar, com opção de pular e respeito a movimento reduzido.
- Minha conta nos três perfis. EXCLUIR confirma a remoção apenas dos dados locais da Cyber Academy, incluindo todos os perfis demonstrativos e Campus, nunca a conta ChatGPT.
- Rascunhos interativos em #/rascunhos, sem operações destrutivas.

## Cadastros e apresentação
- Aluno: nome completo, apelido e e-mail apenas @gmail.com ou @aluno.ce.gov.br.
- Professor: nome completo, e-mail de qualquer domínio e escola (escolha confirmada).
- Nesta versão, cadastros são locais, sem senha ou verificação de e-mail, um por perfil; informar antes de salvar.
- Setas dos seis módulos da apresentação expandem/recolhem explicações, inicialmente ocultas, com aria-expanded.

## Refinamento de navegação e design
- Separar Entrar e Criar conta em controles claros, sem exibir os dois fluxos simultaneamente.
- Manter os perfis e cadastro local existentes; edição visual não altera autenticação.
- Azul claro com seção Campus azul-marinho, resumos expansíveis e formulário compacto.

## Modos da plataforma
- Após entrar ou criar cadastro, mostrar seleção de modos para aluno e professor.
- Modo Disciplina agrupa somente módulos/atividades; professor mantém acompanhamento em Minhas turmas. Mapa Campus é uma experiência separada para aluno e professor.
- Modo Segurança foi substituído por Mapa Campus para aluno/professor. Tecnólogo em Segurança da Informação tem três áreas: infraestrutura; operações e resposta; gestão, estratégia e humana, com os 11 temas definidos pelo usuário. Atividades e práticas foram autorizadas na etapa de planos.
- Trocar de modo usa a navegação existente, respeitando saída de rodada e salvamento do Campus. Campus segue independente da avaliação dos módulos.

- Novo perfil de tecnólogo no acesso e cadastro local (nome completo e e-mail), abaixo de professor. Manter acesso demonstrativo sem cadastro.
- Implementação e atualização do site privado autorizadas ao aprovar os três rascunhos e pedir para adicionar as alterações.

## Planos de estudo
- Cadastro do tecnólogo: Júnior (1 área), Pleno (3 áreas e IA educativa), Sênior (3 áreas, IA e laboratórios específicos). Sem preços nem cobrança definidos; preservar versão local privada.
- Referências do usuário: currículo lateral, aula central e transcrição/suporte ao lado. Lazy loading ao rolar com alternativa por botão.
- Sem integração de IA: sinalizar conexão pendente, nunca simular um chat de IA. Aulas visuais introdutórias sem áudio têm transcrição equivalente.

## Oficinas interativas — etapa aprovada
- Aprofundar atividades foi escolhido pelo usuário: investigação de e-mail, regras de rede, SOC e IAM. Manter identidade azul-claro e navegação existente.
- Oficina de e-mail em Fator Humano, conforme acesso à área. Rede, SOC e IAM avançados são Sênior. Preservar as preparações e resultados anteriores.
- Rascunhos são salvos explicitamente com aviso de saída sem salvar. Avaliar ações e evidências, sem simular serviços reais nem alterar sistemas externos.

## Acesso unificado — 13/11/2026
- Remover as opções aluno, professor e tecnólogo tanto de Entrar quanto de Criar conta. Manter as duas abas.
- Entrada direta na jornada de planos e áreas de estudo, reutilizando internamente o perfil technologist para preservar progresso e contratos existentes. Não apagar dados anteriores. Cadastro sem seletor: plano, nome completo e e-mail.

## Painéis de estudo
- Painéis esquerdo (conteúdos) e direito (material de apoio) devem recolher e expandir separadamente por botões de seta visíveis e acessíveis. A aula ocupa o espaço liberado. Recolher não desmonta conteúdo nem apaga anotações em edição.

## Identidade aprovada — 14/11/2026
- Aplicar a marca aprovada: C em formato de escudo com livro aberto, azul-marinho e azul-claro; cyber em negrito, academy leve, com o lema Aprenda para se proteger. Usar o símbolo vetorial no site, abertura e favicon.

## Atalhos das experiências — 13/11/2026
- A conta unificada acessa Mapa Campus e Modo Disciplina por atalhos na tela de áreas e no menu lateral. Preservar plano, progresso e cadastro; não restaurar seleção de perfis. Módulos e Campus independem das áreas técnicas do plano.

## Fases 1 e 2 — revisão local, 14/11/2026
- Não publicar esta etapa sem autorização. Preservar baseline v12.
- Vídeos anteriores estão inativos; slots vazios não podem conceder conclusão. Manter leituras, atividades, histórico e Campus.
- Catálogo de 11 cursos; níveis futuros reservados não representam aulas completas. Não inventar 86 aulas: é limite planejado, não inventário existente.
- Autenticação e isolamento reais ainda exigem integrar backend. Não anunciar o protótipo como produção.

## Contas e publicação — 14/11/2026
- O usuário autorizou concluir as pendências das Fases 1 e 2 e adicionar ao site. Publicar após validação; manter audiência existente.
- Identificação da hospedagem via ChatGPT e persistência D1 por proprietário. A entrada de produção não intercepta fetch nem armazena aprendizagem em localStorage.
- Preservar cópias locais antigas; importação explícita e identificada como prática não certificada. Não migrar perfis/turmas nem associar dados sem consentimento.
- Planos permanecem de prática, sem cobrança; IA sem integração continua sinalizada como pendente. Não criar laboratórios novos nesta etapa.

## Tutorial por solicitação — 18/11/2026
- A bússola “Tutorial” abre um guia de uso apenas por clique explícito. Nunca abrir automaticamente no acesso, cadastro, navegação ou recarregamento.
- O guia permite avançar, voltar, escolher assuntos e fechar sem navegar nem alterar progresso. Preservar foco acessível e fechamento por Esc.

## Laboratórios aprofundados — 19/11/2026
- O usuário solicita atividades específicas com modelos diferentes. Esta etapa autoriza novos laboratórios e atualização do site após testes, preservando sua audiência.
- Sete oficinas em #/laboratorios: e-mail, firewall, SOC, IAM, nuvem, AppSec e forense. Preservar as três preparações antigas de decisões.
- Nuvem é prática guiada vinculada ao acesso à infraestrutura. AppSec e forense são Sênior, assim como firewall, SOC e IAM. Planos continuam sem cobrança.
- Cenários fictícios: sem execução de código livre, conexão a infraestrutura real ou ações contra terceiros.
- Avaliação no servidor, todos os critérios necessários, tentativas livres, salvamento explícito de rascunho e confirmação de saída com alterações não salvas. Preservar conclusões anteriores em novas tentativas malsucedidas.
- Catálogo e editores preservam autenticação, contas, Campus e regras dos seis módulos.

## Cadastro e descoberta de áreas — 20/11/2026
- A instrução atual substitui os campos e a ordem anteriores: criar conta pede somente e-mail, senha e confirmação; não pede nome, perfil ou plano.
- Cadastro e login por e-mail/senha com persistência D1, scrypt e sessão HttpOnly. Preservar entrada ChatGPT explicitamente identificada para contas antigas, sem associar contas apenas pelo e-mail.
- Após cadastro, apresentar as três áreas para descoberta, sem bloqueio por missões. Abrir a apresentação da área antes do botão “Quero participar”, que leva aos planos.
- Retirar tabela “Uma jornada, três possibilidades”; manter os três planos, seleção e continuação. O plano Júnior utiliza a área escolhida na apresentação.
- Recuperação/verificação por e-mail não estão integradas nesta etapa; não afirmar que estão disponíveis.

## Áreas — rascunhos aprovados em 20/11/2026
- Aplicar o catálogo com capa azul-clara, três cards ilustrados (Operações com capa azul-marinho), títulos curtos e atalhos Campus/Disciplina abaixo. Preservar a marca vetorial aprovada.
- Apresentação de cada área: capa, resumo de formatos, navegação por seções, objetivos próprios, conteúdos expansíveis e painel “Da teoria à prática”. “Quero participar” leva aos planos; quem já tem acesso pode retomar os estudos.
- Usar ilustrações vetoriais leves e distintas por área; manter os 11 temas reais. Sem depoimentos, certificados, avaliações ou estatísticas inventados. Vídeos e IA continuam sinalizados como pendentes.
- Atualização do site autorizada; preservar audiência, autenticação e progresso.

## Editor de conteúdos — 21/11/2026
- Editor em #/editor, com entrada em Minha conta e na tela de acesso. Gerencia textos, videoaulas por link, questões de alternativa única e explicações dos 11 cursos das três áreas.
- Restrição no servidor: somente identidade ChatGPT confiável cujo e-mail consta na variável de ambiente CONTENT_EDITOR_EMAILS. Cadastro por senha e e-mail não verificado nunca concede permissão editorial. Variável vazia bloqueia o editor.
- Rascunho e versão publicada separados em D1, revisão otimista contra sobrescrita, prévia sem progresso, confirmação de publicação e aviso de saída sem salvar. Preservar IDs, conclusões e histórico existentes.
- Vídeo aceita HTTPS de YouTube ou MP4/WebM hospedado; transcrição obrigatória ao publicar. Não afirmar que há upload de arquivos ou geração de videoaulas.
- Questões novas/publicadas pelo editor têm correção no servidor e controle de versão. Não enviar gabaritos/explicações inéditas no catálogo ao aluno.
- Edição dos modelos de laboratório e das 606 situações dos módulos não está incluída neste editor de cursos. Manter esses fluxos existentes.
- Atualização do site autorizada; preservar audiência. Testes incluem tests/content-editor.test.mjs e regressões de contas, prática e hospedagem.

## Recuperação e confirmação — 22/11/2026
- Fluxos de recuperação por e-mail, redefinição e confirmação, com estado em Minha conta. Preservar estudos e IDs, revogar sessões antigas ao redefinir senha. Não bloquear contas existentes por confirmação pendente.
- Envio HTTP via Resend: RESEND_API_KEY, AUTH_MAIL_FROM e AUTH_PUBLIC_ORIGIN, configurados no servidor. O usuário ainda não possui domínio/serviço: envio permanece inativo e explicitamente indicado, sem mensagens falsas de envio.
- Tokens aleatórios de uso único, hashes no banco, 30 minutos para recuperação e 24 horas para confirmação; origem fixa, limite por IP/endereço e consumo atômico. Não consumir links ao abrir via GET.

## Modelos aprovados — 22/11/2026
- Adicionar Investigação de incidente (três cenários), Quem pode acessar? (matriz com testes) e Sala de decisão (consequências por etapa), preservando as sete oficinas existentes e as regras Sênior.
- Preparação, salvamento explícito, painéis recolhíveis, revisão por critério e anotação pessoal sem avaliação de IA. Domínio e envio de e-mail ficam para depois.

## Página de atividades — 22/11/2026
- Atividades de questões abrem por “Iniciar atividade” em página dedicada (rota areas/:area/:unit/atividade), com 5 a 10 questões, rolagem, navegação numerada, rascunho e Salvar e sair.
- Explicações somente após entrega, aviso de pendências, revisão e nova tentativa. Preservar conclusões anteriores e invalidar respostas de versões incompatíveis. Não transformar os laboratórios interativos ou os seis módulos em questionários.
- Os 11 temas e três preparações de decisões têm cinco questões. Editor exige 5–10 para novas publicações; rascunhos podem ficar incompletos. Conteúdos já publicados pelo proprietário não são sobrescritos.
- Render confirmado por leitura do My Workspace; esta publicação continua no ChatGPT Sites. Não migrar hospedagem sem solicitação.

## Acesso ao Campus bloqueado — 26/11/2026
- Por solicitação do usuário, bloquear o Mapa Campus para todos. Manter fontes e progresso salvo, sem excluir dados.
- Interface mostra indisponibilidade. Worker de entrada campus-gate bloqueia /campus/* e /api/campus; build retira os arquivos do jogo da distribuição para evitar acesso direto aos assets. Não remover essa restrição sem solicitação.

## Render demo — 28/11/2026
User authorized free Render only, browser-local progress, no real accounts or database. Campus stays blocked. Sites edition remains separate.

## Tela de aulas — 29/11/2026
- Seguir referência em três colunas: navegação de conteúdos, leitura central azul-clara e material de apoio. Logo vetorial Cyber no cabeçalho, atalho destacado para laboratórios e ambos os painéis recolhíveis. Preservar conteúdo, progresso e bloqueio do Campus.

## Aprovação visual — 29/11/2026
- Sempre mostrar rascunho e aguardar aprovação explícita antes de publicar alterações visuais no Render.
- Aprovado: escala compacta original (título 32px, texto 14px, laterais 290/360px em desktop largo), logo Cyber, botão Voltar às áreas em pílula e cartão Todos os laboratórios compacto. Não ampliar fontes e colunas proporcionalmente à largura da tela.

## Estrutura pedagógica aprovada — 02/12/2026
- Cada assunto dos 11 cursos tem sete etapas: vídeo, leitura, atividade de 5 questões, vídeo, leitura, leitura, atividade de 10 questões. Grupos Fundamentos (1–3) e Aplicação e Aprofundamento (4–7).
- Seções das leituras ficam dentro da página, sem expandir no menu esquerdo. A leitura 2 tem cinco seções; leituras 5 e 6 têm três cada.
- Preservar IDs antigos, notas, tentativas, conclusões e conteúdo; novos slots permanecem em preparação sem conceder progresso. Laboratórios são complementares fora das sete etapas.
- Rascunhos aprovados para implementação e publicação ao solicitar “implemente tudo ao site”. Manter dimensões compactas, marca e hospedagem gratuita existentes.

## Hierarquia visual aprovada — 05/12/2026
- Rascunho aprovado para site e Render: faixa compacta de área, assunto identificado, módulos separados com azul/violeta suave, etapa atual com selo e contador, cartão Você está em no apoio.
- Manter escala compacta, logo existente, busca, notas, foco, temas, progresso e os sete IDs/etapas. Seções internas somente na leitura. Laboratórios permanecem complementares.

- Refinamento solicitado em 05/12/2026: aumentar a intensidade do azul/roxo dos cabeçalhos dos módulos e adicionar livro em Fundamentos e ferramentas em Aplicação e Aprofundamento, preservando a escala compacta.

## Efeitos de texto aprovados — 07/12/2026
- Decrypted na apresentação, Split nos títulos das áreas, Gradient em um destaque e Shiny no título dos laboratórios. Animações breves e finitas, textos acessíveis estáveis e respeito a movimento reduzido. Sem animações nas leituras/menus nem Glitch nas atividades nesta etapa.

## Orientação de aprendizagem e conteúdo — 10/12/2026
- Aprovação das melhorias: Segurança de Rede é o primeiro assunto com etapas 5, 6 e 7 preenchidas (duas leituras e exatamente dez questões inéditas com explicações). Os vídeos permanecem reservados e os demais assuntos mantêm seus conteúdos atuais.
- Progresso por módulo distingue etapas concluídas, disponíveis e em preparação. Objetivos breves, índice de leitura ativo e etapa atual visível no menu, preservando escala compacta e temas.
- Tabelas didáticas e casos fictícios nas leituras de rede; atalhos para oficinas existentes respeitam acesso do plano. Não criar novas etapas nem misturar laboratórios à sequência obrigatória.
- Preservar IDs, versão 3 dos conteúdos existentes, anotações e conclusões. Conteúdo editorial publicado prevalece sobre a base; os complementos visuais estáticos não aparecem sobre leituras editadas.

## Leituras ilustradas aprovadas — 11/12/2026
- Aplicar os modelos aprovados às leituras com introdução ilustrada por assunto, destaques didáticos, exemplos e reflexão recolhida. Preservar escala compacta, índice, temas, ajuste de texto, notas e progresso.
- Manter conteúdos em preparação identificados e respeitar as publicações do editor. A mudança de apresentação não publica automaticamente conteúdos reservados nem altera as sete etapas.

## Leituras completas — 11/12/2026
- Usuário autorizou ampliar os fundamentos e preencher/publicar as leituras 5 e 6 de todos os assuntos. Preservar vídeos reservados, avaliações, IDs, notas e progresso. Casos didáticos fictícios devem ser identificados.

- Ampliação adicional autorizada: aprofundar todas as 33 leituras com distinções técnicas, critérios verificáveis e casos fictícios comentados; manter estrutura e progresso.

## Prévia fiel ao projeto — 11/12/2026
- Usuário exige prévias construídas no projeto real, sem imagens geradas fingindo ser a interface. Começar por AppSec/Fundamentos conforme referência, preservando textos, identidade e escala. Aguardar aprovação da prévia antes de publicar esta alteração visual.
- Refinamento da prévia: usuário considera letras mornas; aumentar contraste do corpo e peso dos títulos, sem aumentar a escala da interface. Ainda não publicar a prévia sem aprovação.
- Prévia real aprovada pelo usuário: publicar no Render o refinamento de AppSec e o contraste mais forte da tipografia, preservando dimensões e conteúdo.

## Atividades alinhadas — 11/12/2026
- Todas as 22 atividades estão disponíveis: 5 questões de fundamentos e 10 de aplicação por assunto. As 100 novas questões finais complementam as 10 de Rede existentes; preservar as 55 questões fundamentais, IDs e versão 3 para manter tentativas. Cada questão inclui referência a uma leitura do mesmo assunto, exibida após a entrega. Publicações do editor continuam prevalecendo.

## Ampliação dos módulos — 12/12/2026
- Usuário solicitou mais duas leituras, dois vídeos e duas atividades em cada módulo de cada assunto, confirmando que os novos espaços ficam preparados para preencher depois.
- Cada um dos 11 assuntos agora tem 19 etapas: 9 em Fundamentos e 10 em Aplicação e Aprofundamento. Cada módulo recebe dois ciclos vídeo/leitura/atividade adicionais após seus itens originais. A regra anterior de exatamente sete etapas foi substituída por este pedido.
- Os 132 novos espaços permanecem em rascunho, sem conceder progresso: 44 leituras, 44 vídeos e 44 atividades. Atividades novas exigem 5 questões no módulo 1 e 10 no módulo 2 ao publicar.
- Preservar IDs, textos, questões, versões e publicações existentes. step é posição de navegação; contentStep identifica o modelo original para objetivos/ilustrações. Não indexar conteúdo por números de exibição. Contadores devem ser dinâmicos; laboratórios continuam independentes.

## Metodologia interna — revisão pendente, 12/12/2026
- Prompt completo recebido em upload/Texto colado.txt. Usuário confirmou manter demonstração; contas reais e editor administrativo ficam para outra etapa.
- Implementados em revisão: títulos contextuais nas 33 leituras, ocultação de seções vazias, guia interno por etapa, favoritos, registro de início, histórico de novas tentativas com preservação do registro anterior, percentual/erros e glossário por assunto.
- Preparados componentes opcionais de blocos didáticos e respostas por associação, ordenação e sequência de decisões, sem preencher rascunhos nem alterar gabaritos existentes. Estes formatos ainda precisam de validação interativa completa e de integração com o futuro editor; não declarar implantação completa do prompt.
- Build e 22 testes passaram. Prévia local foi bloqueada pela política do navegador em 12/12/2026; não contornar o bloqueio. Render permanece na versão d754476b49ff46f8b276fc76d2b9cfc6fb63fa70 até validação real e aprovação visual conforme fluxo existente.

## Conclusão e navegação — 21/12/2026
- Concluir um curso exige todas as leituras e atividades; vídeos e laboratórios são opcionais. Rascunhos obrigatórios permanecem pendentes e não concedem conclusão. Preservar registros existentes.
- Remover os atalhos Meus cursos e Laboratórios do cabeçalho das áreas e manter somente o tema claro na leitura, conforme solicitado.

- 22/12/2026: apresentação de cursos aprovada: seção Três áreas para explorar, três cards ilustrados com os 11 assuntos reais e detalhes acessíveis antes do login. GRC é um assunto único.

- Laboratórios opcionais dentro de Aplicação e Aprofundamento do assunto correspondente, fora da contagem de etapas.
- Cada área tem uma única Prova Final (20 questões de quatro alternativas sobre todos os assuntos) e um único Laboratório Final em preparação. Os dois cards ficam após os assuntos.
- O certificado demonstrativo exige concluir o Laboratório Final e atingir pelo menos 80% na Prova Final da mesma área (16 de 20). Oferecer o PDF apenas no cartão abaixo das finais. Manter a data de conclusão do último requisito e o nome digitado apenas na memória da tela. A conclusão das demais atividades continua independente.
