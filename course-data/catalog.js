'use strict';

// Catálogo inicial: 86 videoaulas planejadas, NÃO 86 vídeos já publicados.
// Os gabaritos permanecem neste módulo do servidor e nunca são enviados ao navegador.
const areas = [
  { id:'rede', title:'Segurança de Rede', group:'Técnicas e infraestrutura', plannedVideos:8, description:'Firewalls, VPNs, tráfego, segmentação e sistemas de detecção.', icon:'network' },
  { id:'nuvem', title:'Segurança de Nuvem', group:'Técnicas e infraestrutura', plannedVideos:8, description:'Proteção de dados, aplicações e ambientes em nuvem.', icon:'cloud' },
  { id:'appsec', title:'Segurança de Aplicações', group:'Técnicas e infraestrutura', plannedVideos:10, description:'Desenvolvimento seguro, vulnerabilidades e testes de software.', icon:'code' },
  { id:'endpoint', title:'Segurança de Endpoint', group:'Técnicas e infraestrutura', plannedVideos:6, description:'Proteção de estações, dispositivos e servidores.', icon:'monitor' },
  { id:'iot', title:'Segurança de IoT', group:'Técnicas e infraestrutura', plannedVideos:6, description:'Riscos e medidas de proteção para dispositivos conectados.', icon:'cpu' },
  { id:'red-team', title:'Segurança Ofensiva', group:'Operações e resposta', plannedVideos:10, description:'Ética, escopo e avaliação autorizada de segurança.', icon:'target' },
  { id:'blue-team', title:'Segurança Defensiva', group:'Operações e resposta', plannedVideos:10, description:'Monitoramento, alertas, SOC e defesa de sistemas.', icon:'shield' },
  { id:'forense', title:'Resposta a Incidentes e Forense', group:'Operações e resposta', plannedVideos:8, description:'Contenção, investigação, evidências e recuperação.', icon:'search' },
  { id:'grc', title:'Governança, Risco e Conformidade', group:'Gestão, estratégia e humana', plannedVideos:6, description:'Gestão de riscos, LGPD, controles e normas.', icon:'clipboard' },
  { id:'iam', title:'Gestão de Identidade e Acesso', group:'Gestão, estratégia e humana', plannedVideos:6, description:'Autenticação, permissões e privilégio mínimo.', icon:'key' },
  { id:'humano', title:'Conscientização e Fator Humano', group:'Gestão, estratégia e humana', plannedVideos:8, description:'Phishing, comportamento seguro e cultura de proteção.', icon:'users' }
];

const course = {
  id:'rede',
  title:'Fundamentos de Segurança de Redes',
  subtitle:'Entenda a proteção de redes corporativas e aplique os conceitos em situações simuladas.',
  sourceNote:'Videoaulas externas do Centro de Excelência em Privacidade e Segurança da Informação (Governo Digital). Se a reprodução incorporada não estiver disponível, abra o vídeo na fonte.',
  modules:[
    { id:'primeiros-passos', title:'1. Fundamentos', lessonIds:['rede-intro','rede-firewall','rede-vpn'] },
    { id:'monitoramento', title:'2. Monitoramento e análise', lessonIds:['rede-ids','rede-caso'] },
    { id:'avaliacao', title:'3. Avaliação final', lessonIds:['rede-quiz'] }
  ],
  lessons:[
    {
      id:'rede-intro', type:'reading', level:'Júnior', title:'O que é segurança de redes?', minutes:8,
      summary:'Comece pelos objetivos e pelos conceitos mais importantes antes de assistir às aulas.',
      paragraphs:[
        'Segurança de redes é o conjunto de processos e tecnologias usado para preservar a confidencialidade, a integridade e a disponibilidade das comunicações digitais.',
        'Um firewall aplica regras para permitir ou restringir fluxos de comunicação. VPNs protegem conexões entre pontos. Soluções IDS monitoram atividades suspeitas e soluções IPS podem bloquear tráfego conforme regras configuradas.',
        'Nenhuma ferramenta isolada é suficiente. Segmentar a rede, atualizar sistemas, monitorar eventos e aplicar o princípio do menor privilégio são medidas complementares.',
        'Nesta trilha, você verá vídeos de caráter educativo e depois resolverá um cenário e uma avaliação.'
      ]
    },
    {
      id:'rede-firewall', type:'video', level:'Júnior', title:'Firewall Corporativo', minutes:null,
      summary:'Como os firewalls ajudam a proteger os limites e o tráfego de uma rede.',
      videoId:'H0Icp2pQLFc', provider:'Governo Digital',
      watchUrl:'https://www.youtube.com/watch?v=H0Icp2pQLFc'
    },
    {
      id:'rede-vpn', type:'video', level:'Júnior', title:'VPN em Ambientes Corporativos', minutes:null,
      summary:'Aplicações de uma VPN na proteção de comunicações remotas.',
      videoId:'81evSgwxff4', provider:'Governo Digital',
      watchUrl:'https://www.youtube.com/watch?v=81evSgwxff4'
    },
    {
      id:'rede-ids', type:'video', level:'Pleno', title:'IDS/IPS: detecção e prevenção de intrusões', minutes:null,
      summary:'Diferença entre monitoramento e prevenção automatizada no tráfego.',
      videoId:'mNPRnoZ2E-g', provider:'Governo Digital',
      watchUrl:'https://www.youtube.com/watch?v=mNPRnoZ2E-g'
    },
    {
      id:'rede-caso', type:'case', level:'Pleno', title:'Caso prático: alerta de tráfego anômalo', minutes:10,
      summary:'Escolha a resposta inicial adequada para um alerta em uma rede de laboratório.',
      questions:[
        { id:'q1', prompt:'Um painel de monitoramento indica várias tentativas de acesso não reconhecidas a um serviço da rede. Qual é a primeira resposta mais adequada?', options:[
          'Desligar todos os equipamentos imediatamente, sem verificar o alerta.',
          'Conferir os registros e aplicar o procedimento de resposta definido pela equipe.',
          'Ignorar o alerta porque o sistema ainda está funcionando.',
          'Compartilhar credenciais administrativas com qualquer pessoa para pedir ajuda.'
        ], correct:1, explanation:'A investigação deve começar de maneira controlada, verificando os registros e seguindo o plano de resposta autorizado.' }
      ]
    },
    {
      id:'rede-quiz', type:'quiz', level:'Sênior', title:'Avaliação: fundamentos de redes', minutes:12,
      summary:'Cinco questões. Você precisa de 80% para concluir a avaliação.',
      questions:[
        { id:'q1', prompt:'Qual é uma função comum de um firewall?', options:['Criar senhas automaticamente','Filtrar tráfego conforme regras','Eliminar a necessidade de backups','Substituir todo o monitoramento'], correct:1, explanation:'O firewall avalia tráfego de acordo com regras configuradas.' },
        { id:'q2', prompt:'Qual tecnologia auxilia na proteção de uma conexão remota?', options:['VPN','Monitor sem rede','Arquivo de texto','Impressora comum'], correct:0, explanation:'Uma VPN pode proteger o canal de comunicação entre pontos.' },
        { id:'q3', prompt:'O que um IDS faz principalmente?', options:['Apaga todos os registros','Monitorar e detectar sinais suspeitos','Gerencia a folha de pagamento','Aumenta a velocidade da internet'], correct:1, explanation:'IDS é voltado à detecção, sinalizando atividades suspeitas.' },
        { id:'q4', prompt:'Qual prática ajuda a limitar o impacto de um incidente?', options:['Conceder acesso irrestrito','Usar uma senha para todos','Segmentar a rede','Desativar toda atualização'], correct:2, explanation:'Segmentação reduz a superfície acessível e pode limitar movimentações entre ambientes.' },
        { id:'q5', prompt:'Por que a segurança em camadas é importante?', options:['Uma única ferramenta protege tudo','Combina diferentes controles complementares','Dispensa treinamento','Elimina completamente os riscos'], correct:1, explanation:'Controles complementares reduzem a dependência de uma medida isolada.' }
      ]
    }
  ]
};

function findCourse(id){ return id === course.id ? course : null; }
function publicCourse(item){
  if (!item) return null;
  return {
    id:item.id, title:item.title, subtitle:item.subtitle, sourceNote:item.sourceNote,
    modules:item.modules.map(m=>({id:m.id,title:m.title,lessonIds:[...m.lessonIds]})),
    lessons:item.lessons.map(l=>{
      const { questions, ...safe } = l;
      if (questions) safe.questions=questions.map(q=>({id:q.id,prompt:q.prompt,options:[...q.options]}));
      return safe;
    })
  };
}
function gradeLesson(lesson, answers){
  if (!lesson || !['quiz','case'].includes(lesson.type)) return null;
  const selected=answers && typeof answers==='object' && !Array.isArray(answers) ? answers : {};
  let correct=0;
  const feedback=lesson.questions.map(q=>{
    const answer=selected[q.id];
    const valid=Number.isInteger(answer) && answer>=0 && answer<q.options.length;
    const ok=valid && answer===q.correct;
    if(ok)correct++;
    return {id:q.id,correct:ok,explanation:q.explanation};
  });
  const score=Math.round(correct / lesson.questions.length * 100);
  return {score,passed:score>=80,feedback};
}
module.exports={areas,course,findCourse,publicCourse,gradeLesson};
