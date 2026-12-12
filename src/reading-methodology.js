// Author guidance is separate from the learner's presentation.
export const readingPurposes={
 2:'Introduzir os conceitos, sua finalidade e contexto, com exemplos iniciais.',
 5:'Diferenciar componentes, mecanismos e critérios; complementar a primeira leitura.',
 8:'Relacionar conceitos, esclarecer dúvidas e corrigir interpretações equivocadas.',
 11:'Aprofundar mecanismos, métodos, ferramentas, riscos e limitações.',
 12:'Conectar a teoria a casos profissionais, problemas e possíveis soluções.',
 15:'Comparar estratégias e justificar decisões a partir de riscos e critérios.',
 18:'Verificar resultados, identificar falhas e planejar melhorias e manutenção.'
};
const headings={
 rede:['Quem precisa se conectar?','Proteção em camadas','Permitir apenas o necessário','O que uma falha pode comprometer','Do mapa da rede aos testes','Firewall, segmentação, VPN e IDS','Como avaliar uma regra','Limites que exigem atenção','Definindo fluxos de comunicação','Uma clínica separa seus ambientes','Teste o permitido e o bloqueado'],
 nuvem:['Dados e serviços além do escritório','O que fica sob sua responsabilidade','Controle quem acessa os recursos','Disponibilidade não é recuperação','Permissões, registros e cópias','IaaS, PaaS e SaaS','Identidades e exposição de rede','Configurações que expõem dados','Compartilhando com o grupo certo','Encerrando um projeto temporário','Verifique acesso e restauração'],
 appsec:['Cada requisição carrega uma decisão','Segurança durante todo o desenvolvimento','Verifique a permissão no servidor','Dados protegidos, serviço confiável','Da entrada do usuário à resposta','Controles em diferentes camadas','Formato válido não significa acesso permitido','Falhas que a interface não impede','Testando o comportamento da aplicação','Uma loja corrige o cálculo do desconto','Repita os testes após a correção'],
 endpoint:['Os dispositivos também são parte da proteção','Conheça cada equipamento','Reduza privilégios e exposição','Um dispositivo afeta toda a equipe','Inventário, prevenção e resposta','Camadas de proteção do dispositivo','Configure e acompanhe os controles','Onde a proteção pode falhar','Priorizando os equipamentos','Uma equipe investiga um alerta','Atualize, teste e acompanhe'],
 iot:['Quando os objetos entram na rede','Câmeras e sensores também precisam de proteção','Limite a comunicação à função','Segurança digital com impacto físico','Da configuração ao descarte','Dispositivos e formas de comunicação','Conheça recursos e dependências','Suporte limitado e exposição','Conectando apenas o necessário','Uma câmera recebe acesso restrito','Planeje manutenção e substituição'],
 ofensiva:['Testar começa pela autorização','Avaliar a segurança com limites claros','Produza evidências úteis para corrigir','Reduza riscos durante a avaliação','Escopo, evidência e reteste','Formas de avaliar a segurança','O que uma evidência permite concluir','Limites do teste autorizado','Preparando uma avaliação','Uma descoberta fora do escopo','Relate e verifique a correção'],
 defensiva:['Um alerta é o início da análise','Monitorar para entender e responder','Transforme sinais em decisões','A importância do contexto','Triagem, prioridade e registro','Fontes de sinais e ferramentas','Correlacione eventos e identidades','O que um alerta não comprova','Investigando uma sequência de eventos','Uma equipe analisa um login incomum','Ajuste detecções sem perder visibilidade'],
 incidentes:['Organizar a resposta antes da urgência','Conter, investigar e recuperar','Separe fatos de hipóteses','Evidências permitem decisões melhores','Da detecção às lições aprendidas','Etapas e métodos de resposta','Rastreabilidade da evidência','Limites da coleta e da interpretação','Construindo uma linha do tempo','Uma equipe contém e recupera','Verifique a recuperação e acompanhe'],
 grc:['Segurança precisa de direção','Governança conecta decisões e responsabilidades','Transforme riscos em ações','Proteção alinhada ao negócio','Priorize, execute e acompanhe','Formas de tratar riscos','Controles precisam de evidências','O risco que permanece','Planejando uma resposta ao risco','Um serviço depende de uma única cópia','Revise responsáveis, prazos e resultados'],
 iam:['Quem pode acessar o quê?','Identidade e permissão são decisões diferentes','Conceda somente o necessário','Cada acesso tem uma responsabilidade','Entrada, mudança e saída','Modelos de controle de acesso','Papéis, privilégios e autenticação','Acessos que se acumulam','Ajustando permissões à função','Uma analista muda de setor','Revise acessos e sessões'],
 humano:['Uma decisão cotidiana pode mudar o resultado','Aprender a reconhecer e agir','Ensine atitudes que podem ser praticadas','A confiança ajuda a reduzir danos','Verifique, comunique e aprenda','Formas de orientar e treinar','Adapte a linguagem à tarefa','Quando a orientação não é suficiente','Respondendo a um pedido suspeito','Uma pessoa relata que clicou','Melhore o processo com os relatos']
};
export function presentReading(unit,sections){
 if(unit.managed||unit.extension)return sections.filter(s=>s.text?.trim());
 const offset=unit.contentStep===2?0:unit.contentStep===5?5:unit.contentStep===6?8:-1;
 return sections.filter(s=>s.text?.trim()).map((s,i)=>({...s,title:headings[unit.topic?.id]?.[offset+i]||s.title}));
}
export function estimatedMinutes(unit){if(unit.type!=='text')return null;const words=(unit.sections||[]).map(s=>s.text||'').join(' ').trim().split(/\s+/).length;return Math.max(1,Math.ceil(words/180));}
export function lessonState(unit,data){if(unit.status!=='published'||unit.type==='video'&&!unit.videoUrl)return 'Em preparação';if(data.completed?.includes(unit.id))return 'Concluído';if(data.started?.[unit.id]||data.resume?.unit===unit.id||data.activityDrafts?.[unit.id]||data.attempts?.[unit.id])return 'Em andamento';return 'Não iniciado';}
