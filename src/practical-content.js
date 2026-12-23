import {scenarioUnits,isScenarioKind,initialScenario,validateScenario,scenarioChecks} from './scenario-labs.js';
import {advancedUnits,isAdvancedKind,initialAdvanced,validateAdvanced,advancedChecks} from './advanced-labs.js';
// Original fictional scenarios. All actions and addresses stay inside the simulation.
export const practicalUnits=[
 {id:'oficina-email',area:'gestao',type:'practical',kind:'email',title:'Investigação de e-mail',topicId:'humano',senior:false,description:'Inspecione mensagens, reúna indícios e escolha uma ação segura.',scenario:'Você trabalha na Horizonte. O portal oficial é pessoas.horizonte.example. A política interna nunca pede senha por e-mail. Examine as duas mensagens e registre sua análise.'},
 {id:'oficina-rede',topicId:'rede',area:'infraestrutura',type:'practical',kind:'network',title:'Oficina de firewall',senior:true,description:'Monte regras, organize prioridades e teste conexões.',scenario:'A Clínica Aurora permite internet HTTPS para visitantes, consulta HTTPS ao aplicativo de prontuários para a recepção e HTTPS da internet ao portal público. Nenhum outro fluxo está autorizado. A primeira regra compatível decide; sem correspondência, bloqueia.'},
 {id:'oficina-soc',topicId:'defensiva',area:'operacoes',type:'practical',kind:'soc',title:'Investigação no SOC',senior:true,description:'Correlacione registros e organize a resposta a um incidente.',scenario:'Você integra a equipe autorizada de resposta da Horizonte. Há um alerta sobre a conta ana.admin e um alerta de tráfego do servidor de backup. Investigue os registros antes de definir a prioridade e organizar a resposta.'},
 {id:'oficina-iam',topicId:'iam',area:'gestao',type:'practical',kind:'iam',title:'Oficina de acessos IAM',senior:true,description:'Distribua permissões e encerre acessos desnecessários.',scenario:'Revise três identidades da Horizonte conforme suas funções. Lara só consulta relatórios. Rui presta suporte por sete dias e precisa apenas do painel de suporte. Caio saiu da empresa e não deve manter acesso nem sessões ativas.'}
];
practicalUnits.push(...advancedUnits,...scenarioUnits);
const formats={email:'Investigação de mensagens',network:'Política de firewall',soc:'Triagem e resposta',iam:'Matriz de permissões'};
for(const u of practicalUnits){u.format??=formats[u.kind];u.minutes??=12;u.objectives??=['Analisar as condições do cenário.','Aplicar uma solução com escopo adequado.','Revisar cada decisão após a avaliação.'];u.hints??=['Use os requisitos do cenário como critério.','Preserve o trabalho autorizado ao reduzir riscos.'];}
export const practicalFor=id=>practicalUnits.find(u=>u.id===id);
export const mailCases=[
 {id:'urgente',subject:'Último aviso: confirme sua conta hoje',from:'Equipe de Pessoas',sender:'acesso@horizonte-validacao.example',time:'09:42',body:'Seu acesso será suspenso em 30 minutos. Confirme sua senha pelo botão para evitar o bloqueio.',link:'https://horizonte-validacao.example/confirmar',button:'Confirmar minha conta',evidence:[
 {id:'sender',label:'Remetente',detail:'Domínio: horizonte-validacao.example. O domínio informado como oficial no cenário é horizonte.example.'},
 {id:'link',label:'Destino do botão',detail:'O botão aponta para horizonte-validacao.example/confirmar. HTTPS protege a conexão, mas não confirma que o destinatário seja a organização esperada.'},
 {id:'request',label:'Pedido e prazo',detail:'A mensagem pede senha e ameaça bloquear o acesso em 30 minutos. Isso contraria a política informada no cenário.'},
 {id:'visual',label:'Aparência',detail:'Há nome de equipe, cores e assinatura bem escritos. Aparência profissional pode ser copiada e não prova legitimidade.'}]},
 {id:'rotina',subject:'Seu comprovante já está no portal',from:'Equipe de Pessoas',sender:'pessoas@horizonte.example',time:'10:05',body:'Seu comprovante está disponível. Acesse pelo favorito do portal que você já utiliza. Não responda com senhas ou documentos.',link:'Sem link externo nesta mensagem',button:null,evidence:[
 {id:'sender',label:'Remetente',detail:'O domínio corresponde ao informado no cenário. Isso é compatível com a rotina, mas o remetente visível sozinho não comprova autenticidade.'},
 {id:'link',label:'Links e anexos',detail:'Não há anexo nem link externo. A orientação é usar o favorito que você já conhece.'},
 {id:'request',label:'Pedido e prazo',detail:'Não pede segredo nem impõe urgência. A solicitação é compatível com a rotina apresentada.'},
 {id:'visual',label:'Aparência',detail:'O texto é simples e bem escrito. Formatação, por si só, não determina se uma mensagem é segura.'}]}
];
export const endpoints=[['any','Qualquer origem/destino'],['visitantes','Visitantes'],['recepcao','Recepção'],['internet','Internet'],['prontuarios','Prontuários'],['portal','Portal público']];
export const services=[['any','Qualquer serviço'],['https','HTTPS / 443'],['sql','Banco de dados / 5432'],['admin','Administração / 22']];
export const traffic=[
 {id:'t1',from:'visitantes',to:'internet',service:'https',allow:true,label:'Visitantes navegam na internet'},
 {id:'t2',from:'visitantes',to:'prontuarios',service:'https',allow:false,label:'Visitantes tentam abrir prontuários'},
 {id:'t3',from:'recepcao',to:'prontuarios',service:'https',allow:true,label:'Recepção consulta o aplicativo'},
 {id:'t4',from:'recepcao',to:'prontuarios',service:'sql',allow:false,label:'Recepção tenta conexão direta ao banco'},
 {id:'t5',from:'internet',to:'portal',service:'https',allow:true,label:'Internet acessa o portal público'},
 {id:'t6',from:'internet',to:'portal',service:'admin',allow:false,label:'Internet tenta administração do portal'},
 {id:'t7',from:'internet',to:'prontuarios',service:'https',allow:false,label:'Internet tenta acessar prontuários'}
];
export function simulateTraffic(rules){return traffic.map(t=>{const index=rules.findIndex(r=>['from','to','service'].every(k=>r[k]==='any'||r[k]===t[k]));const allowed=index>=0&&rules[index].action==='allow';return {...t,allowed,rule:index<0?null:index+1,correct:allowed===t.allow};});}
export const socEvidence=[
 {id:'login',time:'09:14',source:'Identidade · evento 201',title:'Acesso administrativo incomum',detail:'ana.admin autenticou a partir de 198.51.100.42, origem não observada no histórico recente. O acesso foi seguido por ações privilegiadas na mesma sessão.'},
 {id:'privilege',time:'09:16',source:'Auditoria · evento 204',title:'Nova identidade privilegiada',detail:'A sessão de ana.admin criou svc-aux e concedeu função administrativa. Não há solicitação aprovada para essa mudança.'},
 {id:'export',time:'09:18',source:'Aplicação · evento 219',title:'Exportação não programada',detail:'A mesma sessão exportou 4.800 registros do sistema interno. O procedimento não constava na agenda da equipe.'},
 {id:'owner',time:'09:22',source:'Canal interno verificado',title:'Confirmação com a titular',detail:'Ana informou pelo canal interno conhecido que não abriu a sessão nem autorizou a nova conta ou a exportação.'},
 {id:'backup',time:'09:20',source:'Mudança CHG-042 · aprovada',title:'Cópia de segurança agendada',detail:'backup-01 enviou uma cópia ao destino interno previsto na mudança CHG-042. Horário, volume e identidade de serviço correspondem à janela aprovada. Esse evento não usa a sessão de ana.admin.'}
];
export const responseSteps=[
 {id:'recover',label:'Recuperar e acompanhar',detail:'Depois de tratar a causa, restaurar acesso validado e observar recorrência.'},
 {id:'investigate',label:'Investigar alcance e causa',detail:'Analisar registros preservados e identificar outras contas ou ativos envolvidos.'},
 {id:'contain',label:'Conter o acesso suspeito',detail:'Revogar sessões suspeitas e bloquear a conta criada, conforme o procedimento autorizado.'},
 {id:'preserve',label:'Preservar registros',detail:'Registrar fontes, horários e ações; manter integridade dos dados de investigação.'}
];
export const people=[{id:'lara',name:'Lara',role:'Estagiária · consulta de relatórios',initial:['reports','export']},{id:'rui',name:'Rui',role:'Prestador · suporte por 7 dias',initial:['support','admin']},{id:'caio',name:'Caio',role:'Desligado · sem acesso',initial:['reports','support']}];
export const permissions=[['reports','Ler relatórios'],['export','Exportar dados'],['support','Painel de suporte'],['admin','Administrar usuários']];
export function initialPractical(kind){
 if(isScenarioKind(kind))return initialScenario(kind);
 if(isAdvancedKind(kind))return initialAdvanced(kind);
 if(kind==='email')return {messages:Object.fromEntries(mailCases.map(m=>[m.id,{inspected:[],flags:[],verdict:'',action:''}]))};
 if(kind==='network')return {rules:[{from:'any',to:'any',service:'any',action:'allow'}]};
 if(kind==='soc')return {opened:[],evidence:[],accountPriority:'',backupPriority:'',steps:responseSteps.map(s=>s.id)};
 return {people:Object.fromEntries(people.map(p=>[p.id,{active:true,permissions:p.initial,duration:'permanent',revoke:false}]))};
}
const exact=(a,b)=>Array.isArray(a)&&a.length===new Set(a).size&&a.length===b.length&&b.every(x=>a.includes(x));
const subset=(a,ids,max=30)=>Array.isArray(a)&&a.length<=max&&a.length===new Set(a).size&&a.every(x=>ids.includes(x));
export function validatePractical(kind,value){
 if(isScenarioKind(kind))return validateScenario(kind,value);
 if(isAdvancedKind(kind))return validateAdvanced(kind,value);
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 if(kind==='email')return value.messages&&mailCases.every(m=>{const d=value.messages[m.id];return d&&subset(d.inspected,m.evidence.map(e=>e.id))&&subset(d.flags,d.inspected)&&['','suspect','routine'].includes(d.verdict)&&['','report','portal','reply','click'].includes(d.action);});
 if(kind==='network')return Array.isArray(value.rules)&&value.rules.length<=8&&value.rules.every(r=>r&&endpoints.some(e=>e[0]===r.from)&&endpoints.some(e=>e[0]===r.to)&&services.some(s=>s[0]===r.service)&&['allow','deny'].includes(r.action));
 if(kind==='soc')return subset(value.opened,socEvidence.map(e=>e.id))&&subset(value.evidence,value.opened)&&['','high','low','close'].includes(value.accountPriority)&&['','high','low','close'].includes(value.backupPriority)&&exact(value.steps,responseSteps.map(s=>s.id));
 if(kind==='iam')return value.people&&people.every(p=>{const d=value.people[p.id];return d&&typeof d.active==='boolean'&&typeof d.revoke==='boolean'&&subset(d.permissions,permissions.map(p=>p[0]))&&['permanent','7days','1day'].includes(d.duration);});
 return false;
}
export function evaluatePractical(unit,value){
 if(!validatePractical(unit.kind,value))throw new Error('Rascunho inválido. Reabra a atividade e tente novamente.');
 const checks=isScenarioKind(unit.kind)?scenarioChecks(unit.kind,value):isAdvancedKind(unit.kind)?advancedChecks(unit.kind,value):[];const check=(label,correct,explanation)=>checks.push({label,correct:!!correct,explanation});
 if(unit.kind==='email')for(const m of mailCases){const d=value.messages[m.id],suspect=m.id==='urgente';check(m.subject+' · inspeção',['sender','link','request'].every(x=>d.inspected.includes(x)),'Confira remetente, destino e solicitação antes de decidir. A aparência sozinha não comprova autenticidade.');check(m.subject+' · indícios',exact(d.flags,suspect?['sender','link','request']:[]),suspect?'Domínio diferente, destino divergente e pedido de senha com urgência justificam a suspeita. A aparência não é um indício suficiente.':'Neste cenário, não há indício concreto a marcar. Um texto bem escrito e um remetente compatível também não são garantias de autenticidade.');check(m.subject+' · análise',d.verdict===(suspect?'suspect':'routine'),suspect?'Classifique como suspeita pela combinação de evidências.':'A mensagem é compatível com a rotina descrita, sem precisar presumir autenticidade absoluta.');check(m.subject+' · ação',d.action===(suspect?'report':'portal'),suspect?'Reporte pelo canal interno conhecido, sem clicar ou enviar sua senha.':'Confira no portal pelo favorito conhecido. Não envie informações por resposta.');}
 if(unit.kind==='network'){
 for(const t of simulateTraffic(value.rules))check(t.label,t.correct,(t.allow?'Este fluxo é necessário e deve ser permitido.':'Este fluxo não está autorizado e deve ser bloqueado.')+' '+(t.rule?'A decisão veio da regra '+t.rule+'.':'A decisão veio do bloqueio padrão.'));
 check('Permissões com escopo definido',!value.rules.some(r=>r.action==='allow'&&['from','to','service'].some(k=>r[k]==='any')),'Neste cenário, libere apenas os três fluxos HTTPS descritos, com origem e destino específicos. Regras de bloqueio podem ser amplas.');
 }
 if(unit.kind==='soc'){
 check('Registros investigados',['login','privilege','export','owner','backup'].every(id=>value.opened.includes(id)),'Abra os registros dos dois alertas para comparar a sessão suspeita com a mudança de backup aprovada.');
 check('Evidências relacionadas',exact(value.evidence,['login','privilege','export','owner']),'Login, criação de conta, exportação e negativa da titular pertencem ao mesmo caso. O backup corresponde a uma mudança independente aprovada.');
 check('Prioridade da conta',value.accountPriority==='high','Ações privilegiadas não reconhecidas e possível saída de dados exigem prioridade alta conforme o cenário.');
 check('Triagem do backup',value.backupPriority==='close','Encerre o alerta de backup como atividade esperada, registrando a mudança CHG-042 como justificativa.');
 const pos=id=>value.steps.indexOf(id);check('Ordem de resposta',pos('preserve')<pos('investigate')&&pos('contain')<pos('investigate')&&pos('investigate')<pos('recover'),'Preservação e contenção podem ocorrer em paralelo ou em qualquer ordem inicial neste exercício. Investigue o alcance antes da recuperação validada.');
 }
 if(unit.kind==='iam'){
 const p=value.people;
 check('Lara · acesso necessário',p.lara.active&&exact(p.lara.permissions,['reports']),'Lara precisa apenas de leitura de relatórios; exportação e administração não fazem parte da função.');
 check('Rui · função de suporte',p.rui.active&&exact(p.rui.permissions,['support']),'Rui precisa apenas do painel de suporte. Administração de usuários é privilégio excedente.');
 check('Rui · prazo',p.rui.duration==='7days','A autorização dura sete dias. A expiração deve refletir esse prazo, sem impedir o trabalho aprovado.');
 check('Caio · encerramento',!p.caio.active&&p.caio.permissions.length===0,'Desative a identidade e retire suas permissões, preservando os dados necessários conforme o procedimento.');
 check('Caio · sessões',p.caio.revoke,'Revogue também as sessões existentes. Apenas mudar permissões não garante o encerramento imediato de todas as sessões.');
 }
 const score=checks.filter(c=>c.correct).length;return {score,total:checks.length,passed:score===checks.length,review:checks};
}
