const details={
  "rede": [
    "Uma rede conecta pessoas, serviços e equipamentos. Proteger essa comunicação começa pelo conhecimento dos fluxos necessários ao trabalho: quem inicia a conexão, qual serviço recebe os dados e por que essa comunicação deve existir.",
    "Firewalls filtram conexões conforme regras; segmentação separa ambientes; VPNs protegem um canal de comunicação; IDS identifica sinais que merecem investigação. São funções complementares, e não produtos intercambiáveis.",
    "Uma regra ampla pode facilitar a operação e também permitir deslocamentos indevidos entre ambientes. Criptografar o canal não torna confiável um equipamento comprometido. Mudanças exigem teste dos fluxos permitidos e dos que devem continuar bloqueados.",
    "Uma clínica separa visitantes, recepção e servidores. Antes da mudança, registra quais aplicações a recepção utiliza. Depois, testa o acesso ao prontuário e confirma que visitantes não alcançam serviços internos."
  ],
  "nuvem": [
    "Na nuvem, recursos são disponibilizados como serviços. A facilidade de criar armazenamento e aplicações também permite publicar dados por engano. A equipe precisa conhecer o serviço contratado, os responsáveis e as configurações que controla.",
    "IaaS oferece infraestrutura, PaaS oferece uma plataforma e SaaS entrega uma aplicação. O conjunto de tarefas do cliente muda entre esses modelos. Permissões, classificação dos dados e uso correto do serviço continuam exigindo decisões da organização.",
    "Disponibilidade do provedor não substitui uma estratégia de recuperação. Exclusões acidentais, permissões excessivas e chaves expostas podem comprometer dados. Versionamento, registros e cópias devem ser configurados e testados conforme o serviço.",
    "Uma equipe compartilha relatórios com um grupo autenticado, em vez de publicar um link aberto. Testa o acesso com uma conta autorizada e outra sem permissão. Também verifica como restaurar um relatório excluído por engano."
  ],
  "appsec": [
    "Uma aplicação recebe dados, executa regras e disponibiliza informações. Cada uma dessas etapas pode introduzir falhas. Segurança deve acompanhar requisitos, desenvolvimento, testes, publicação e manutenção, em vez de aparecer apenas na revisão final.",
    "Autenticação identifica a pessoa; autorização decide quais operações ela pode realizar. Validação verifica se os dados têm formato e significado aceitáveis. Consultas parametrizadas e codificação de saída tratam riscos diferentes e precisam ser aplicadas no contexto correto.",
    "Uma interface pode esconder botões, mas requisições ainda chegam diretamente ao servidor. Dependências desatualizadas, mensagens de erro detalhadas e segredos no navegador ampliam a exposição. Ferramentas automáticas ajudam a encontrar falhas, mas não compreendem todas as regras do negócio.",
    "Em um portal de documentos, a equipe testa dois usuários com permissões diferentes. Ao solicitar um documento de outro usuário, o servidor deve negar o acesso. O teste também verifica se a resposta de erro evita revelar informações do documento."
  ],
  "endpoint": [
    "Notebooks, computadores e servidores executam aplicações e armazenam informações. Sua proteção depende de inventário, configuração, manutenção e capacidade de resposta. Um dispositivo sem responsável tende a acumular atualizações pendentes e acessos desnecessários.",
    "Antimalware procura comportamentos ou arquivos suspeitos; EDR reúne sinais e apoia investigação e resposta. Criptografia de disco protege dados em determinadas situações de perda ou furto. Atualizações corrigem falhas, enquanto contas comuns limitam privilégios cotidianos.",
    "Nenhuma ferramenta identifica todos os ataques. Um equipamento criptografado e desbloqueado ainda pode expor dados a quem usa a sessão. Isolamento precisa considerar a criticidade do dispositivo e o procedimento de resposta para não interromper serviços sem avaliação.",
    "Uma empresa prepara um notebook antes de entregá-lo: registra o responsável, aplica atualizações, configura bloqueio e verifica a proteção. Na devolução, encerra acessos e trata os dados antes de reutilizar o equipamento."
  ],
  "iot": [
    "Dispositivos conectados medem, observam e controlam ambientes físicos. Câmeras e sensores podem permanecer ligados por anos, muitas vezes com pouca visibilidade operacional. Conhecer sua função e seu suporte é parte central da proteção.",
    "Sensores coletam informações; atuadores executam ações; gateways interligam dispositivos e serviços. Alguns dependem de serviços externos. A arquitetura precisa indicar quais comunicações são locais, quais saem para a internet e quem administra cada componente.",
    "Credenciais padrão, serviços desnecessários e firmware sem suporte aumentam o risco. Equipamentos com limitações não recebem os mesmos controles de um computador comum. Segmentação reduz exposição, mas não corrige vulnerabilidades do próprio dispositivo.",
    "Uma escola instala câmeras em uma rede separada. Somente o gravador e os administradores autorizados podem se comunicar com elas. A equipe registra versões, testa atualizações e define como substituir modelos que perderem suporte."
  ],
  "ofensiva": [
    "Uma avaliação ofensiva verifica hipóteses sobre falhas dentro de um acordo autorizado. O objetivo é produzir evidências úteis para correção. A autorização precisa definir alvos, horários, técnicas permitidas, contatos e condições de interrupção.",
    "Uma avaliação de vulnerabilidades identifica possíveis fragilidades; um pentest aprofunda a verificação dentro de um escopo; um exercício de Red Team avalia objetivos acordados e capacidades de resposta. A escolha depende da pergunta que a organização quer responder.",
    "Resultados descrevem o ambiente e o período avaliados, não garantem ausência de falhas. Testes podem afetar serviços ou expor informações. Limites de coleta, comunicação imediata e critérios de parada devem existir antes do início.",
    "Em um ambiente de treinamento autorizado, a equipe verifica se usuários acessam somente seus próprios documentos. Registra uma evidência mínima, comunica a falha, recomenda correção e realiza reteste sem coletar documentos reais desnecessariamente."
  ],
  "defensiva": [
    "A defesa combina prevenção, observação e resposta. Eventos são registros de ações; alertas destacam condições suspeitas; incidentes exigem avaliação e tratamento. Transformar um alerta em decisão requer contexto, e não apenas uma pontuação de ferramenta.",
    "Logs registram acontecimentos; SIEM reúne e correlaciona fontes; EDR oferece sinais dos dispositivos; playbooks descrevem procedimentos. O SOC organiza a triagem, a investigação e o escalonamento conforme responsabilidades e prioridades.",
    "Um alerta pode ser falso positivo, e a ausência de alerta não comprova segurança. Fontes incompletas, horários inconsistentes e regras amplas prejudicam a análise. Excluir uma regra para reduzir ruído pode esconder atividade relevante.",
    "Em um cenário fictício, um login incomum é seguido pela criação de uma conta privilegiada. O analista verifica o histórico, consulta registros de mudança e confirma se o titular reconhece as ações. Documenta os sinais antes de escalar o caso."
  ],
  "incidentes": [
    "Um incidente exige decisões coordenadas sob pressão. Preparação define responsáveis, canais e recursos antes da emergência. Durante a resposta, separar fatos de hipóteses ajuda a evitar conclusões precipitadas e ações que eliminem evidências.",
    "Contenção limita o impacto; erradicação trata a causa; recuperação restaura serviços confiáveis. A investigação utiliza registros e artefatos preservados para reconstruir acontecimentos. Essas atividades podem se sobrepor conforme surgem novas informações.",
    "Apagar arquivos ou reinstalar sistemas cedo demais pode destruir evidências. Coleta incompleta dificulta explicar o que aconteceu. Um hash ajuda a verificar integridade de um arquivo, mas sozinho não comprova sua origem ou toda a cadeia de custódia.",
    "Uma equipe recebe um relato de arquivos alterados. Registra horários e sistemas afetados, preserva evidências e aplica a contenção prevista. Antes de retomar o serviço, verifica a origem da cópia de recuperação e acompanha sinais de recorrência."
  ],
  "grc": [
    "Governança define responsabilidades e critérios de decisão. Gestão de riscos relaciona ameaças, vulnerabilidades e consequências. Conformidade verifica requisitos aplicáveis. Essas atividades conectam a proteção tecnológica aos objetivos e limites da organização.",
    "Riscos podem ser tratados por redução, transferência, aceitação ou mudança da atividade que os origina. A decisão depende do contexto e da autoridade responsável. Controles preventivos, detectivos e corretivos precisam de evidências de funcionamento.",
    "Uma política escrita não comprova execução. Uma lista de ferramentas não demonstra redução de risco. Avaliações envelhecem quando sistemas, fornecedores ou processos mudam; por isso, decisões precisam de revisão e responsáveis identificados.",
    "Uma organização percebe que depende de uma única cópia de dados essenciais. Registra a consequência de uma perda, define responsável e prazo para recuperação testada. Após o teste, analisa o resultado e decide se o risco restante é aceitável."
  ],
  "iam": [
    "Identidades representam pessoas e serviços. Permissões determinam quais recursos cada identidade pode utilizar. A gestão acompanha entrada, mudança de função e saída, evitando que acessos permaneçam ativos depois de perderem sua finalidade.",
    "Controles por papéis agrupam permissões por função; controles por atributos consideram características do usuário, recurso ou contexto. MFA combina fatores de autenticação. Acesso privilegiado exige aprovação, rastreabilidade e duração compatível com a necessidade.",
    "MFA não corrige permissões excessivas. Contas compartilhadas dificultam atribuir ações a uma pessoa. Serviços também têm identidades e segredos que precisam de responsáveis, rotação planejada e revogação quando deixam de ser necessários.",
    "Uma analista muda de equipe. O responsável compara permissões atuais com a nova função, remove acessos antigos e aprova os novos. Um teste confirma tanto os recursos disponíveis quanto aqueles que agora devem ser negados."
  ],
  "humano": [
    "Pessoas tomam decisões de segurança durante tarefas comuns: abrir mensagens, compartilhar documentos e confirmar pedidos. Um programa educativo deve explicar ações concretas e facilitar o pedido de ajuda. Segurança não deve depender de memorizar uma lista interminável de ameaças.",
    "Conscientização apresenta riscos; treinamento desenvolve habilidades; exercícios permitem praticar decisões. Exemplos precisam refletir as tarefas de cada público. Uma simulação de mensagem suspeita deve ensinar verificação e relato, sem constranger participantes.",
    "Pressa, autoridade aparente e medo podem influenciar decisões. Culpar quem relata um erro incentiva o silêncio. Taxas de clique isoladas não mostram toda a aprendizagem; também importa observar relatos, dúvidas e capacidade de confirmar pedidos.",
    "Uma pessoa recebe um pedido urgente de alteração bancária. Em vez de usar o contato da mensagem, confirma por um canal já conhecido e comunica a suspeita. Se já tiver agido, relata rapidamente o que fez para permitir uma resposta adequada."
  ]
};
export function expandedFoundation(topic, base){
 const [intro,types,risks,example]=details[topic.id];
 return base.map((section,i)=>({...section,text:section.text+'\n\n'+[intro,types,'Na prática, o trabalho envolve três decisões: '+topic.sections.map(s=>s.title.toLocaleLowerCase('pt-BR')).join('; ')+'. Cada decisão deve ter um responsável e uma forma de verificar o resultado.\n\n'+example,risks,'Antes de alterar o ambiente, registre a situação inicial e o resultado esperado. Aplique a mudança em condições controladas e verifique se a necessidade foi atendida sem ampliar acessos indevidos.\n\n'+example][i]}));
}
export function expandedReading(topic,step){
 const [intro,types,risks,example]=details[topic.id];
 const practice=topic.sections.map(s=>s.title+'\n'+s.text).join('\n\n');
 return step===5?[
 {title:'Tipos e classificações',text:types+'\n\n'+intro},
 {title:'Características',text:practice+'\n\nCompare as opções pela finalidade, pelos recursos necessários e pelas evidências que permitem verificar o resultado. Escolher um controle exige entender o ambiente em que ele será utilizado.'},
 {title:'Riscos e limitações',text:risks+'\n\nCaso para análise: '+example+'\n\nPergunte: qual falha ainda seria possível após essa medida? Qual sinal permitiria percebê-la? Registre também como desfazer uma mudança que provoque um efeito inesperado.'}
 ]:[
 {title:'Aplicações práticas',text:intro+'\n\nRoteiro de aplicação\n'+practice},
 {title:'Exemplos reais',text:'Cenário didático fictício, inspirado em situações de trabalho:\n'+example+'\n\nAnalise o cenário em três partes: o que precisa ser protegido, qual decisão reduz a exposição e como verificar o resultado. Não basta concluir que a situação ficou segura; procure uma evidência observável.\n\nPergunta de reflexão: '+topic.questions[0].prompt+'\n\nComentário: '+topic.questions[0].explanation},
 {title:'Boas práticas',text:practice+'\n\nAntes: identifique o responsável, a finalidade e os limites da ação. Durante: registre decisões e preserve informações necessárias para revisão. Depois: verifique o resultado, documente pendências e combine quando o controle será reavaliado.\n\nEvite este erro: '+risks}
 ];
}
