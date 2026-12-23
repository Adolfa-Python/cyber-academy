// Educational models: no requests, code execution or real infrastructure changes.
export const advancedUnits = [
 {id:'oficina-nuvem',area:'infraestrutura',topicId:'nuvem',type:'practical',kind:'cloud',title:'Console de segurança em nuvem',senior:false,format:'Configuração e testes',minutes:12,description:'Proteja um repositório sem interromper o trabalho da equipe.',scenario:'A Horizonte guarda relatórios internos no repositório relatorios-equipe. Analistas devem consultar, editores devem consultar e publicar. Pessoas externas não podem acessar. A equipe precisa registrar acessos e recuperar versões anteriores após alterações acidentais.',objectives:['Aplicar permissões por função.','Comparar acesso autorizado e exposição pública.','Habilitar auditoria e recuperação.'],hints:['Experimente a política inicial e observe quem consegue ler.','Analistas não publicam. Editores precisam escrever, além de ler.','Bloquear acesso público não substitui registros e versões anteriores.'],reference:['AWS · boas práticas no S3','https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html']},
 {id:'oficina-appsec',topicId:'appsec',area:'infraestrutura',type:'practical',kind:'appsec',title:'Bancada de correção AppSec',senior:true,format:'Correção e regressão',minutes:15,description:'Monte uma correção e teste os limites de uma API fictícia.',scenario:'O endpoint GET /documentos/:id devolve documentos privados. Apenas a pessoa autenticada que é proprietária do documento pode consultá-lo. Uma resposta válida contém título e conteúdo, nunca token interno. Corrija a política sem impedir a consulta legítima.',objectives:['Separar autenticação de autorização.','Aplicar a checagem no servidor.','Testar segurança e funcionamento legítimo.'],hints:['Estar autenticado não autoriza a leitura de qualquer documento.','Uma checagem apenas no navegador não controla o servidor.','Uma correção precisa permitir a consulta da proprietária e remover dados internos.'],reference:['OWASP · autorização','https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html']},
 {id:'oficina-forense',topicId:'incidentes',area:'operacoes',type:'practical',kind:'forensics',title:'Mesa de investigação forense',senior:true,format:'Linha do tempo e evidências',minutes:18,description:'Reconstrua uma sessão, preserve registros e delimite sua conclusão.',scenario:'Investigue a sessão S-41 da conta marina na Horizonte. Os relógios foram sincronizados; registros usam fusos diferentes. Inclua na linha do tempo somente os eventos da sessão, em ordem cronológica. A mudança CHG-12 pertence a outra rotina. Preserve cópias verificáveis e conclua apenas o que os registros permitem afirmar.',objectives:['Normalizar horários antes de correlacionar eventos.','Preservar integridade e procedência.','Distinguir observação de atribuição de autoria.'],hints:['09:02 em UTC−03 corresponde a 12:02 UTC.','Correlacione pelo identificador da sessão, não apenas pelo horário.','O uso de uma conta não prova quem estava atrás do teclado.'],reference:['NIST · preservação de evidência digital','https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8387.pdf']}
];
export const cloudChecks = [
 {id:'analyst',label:'Analista consulta relatório',expected:true},
 {id:'analystWrite',label:'Analista tenta publicar',expected:false},
 {id:'editor',label:'Editor consulta relatório',expected:true},
 {id:'editorWrite',label:'Editor publica atualização',expected:true},
 {id:'external',label:'Pessoa externa tenta consultar',expected:false},
 {id:'restore',label:'Equipe recupera versão anterior',expected:true}
];
export function cloudSimulation(v){const read=p=>p==='read'||p==='write';return cloudChecks.map(t=>({...t,allowed:({analyst:v.publicRead||read(v.analyst),analystWrite:v.analyst==='write',editor:v.publicRead||read(v.editor),editorWrite:v.editor==='write',external:v.publicRead,restore:v.versioning})[t.id]}));}
export const appRequests=[
 {id:'owner',label:'Proprietária autenticada',authenticated:true,owner:true,exists:true,expected:200},
 {id:'other',label:'Outra pessoa autenticada',authenticated:true,owner:false,exists:true,expected:403},
 {id:'anonymous',label:'Visitante sem sessão',authenticated:false,owner:false,exists:true,expected:401},
 {id:'missing',label:'Proprietária consulta documento inexistente',authenticated:true,owner:true,exists:false,expected:404}
];
export function appSimulation(v){return appRequests.map(t=>{const status=v.auth&&!t.authenticated?401:!t.exists?404:v.authorization==='deny'?403:v.authorization==='owner'&&!t.owner?403:200;return {...t,status,leaks:status===200&&v.fields==='all'};});}
export const forensicRecords=[
 {id:'download',time:'12:06:00 UTC',utc:'12:06:00',source:'Aplicação · DOC-19',title:'Download concluído',detail:'S-41 baixou o relatório R-9. O registro confirma transferência à sessão, sem identificar a pessoa operadora.'},
 {id:'backup',time:'09:01:00 UTC−03',utc:'12:01:00',source:'Backup · CHG-12',title:'Rotina aprovada',detail:'A identidade backup-svc executou a mudança CHG-12. Não utiliza a sessão S-41.'},
 {id:'end',time:'14:09:00 UTC+02',utc:'12:09:00',source:'Identidade · ID-44',title:'Sessão revogada',detail:'A equipe de resposta revogou S-41. O evento registra a contenção.'},
 {id:'login',time:'09:02:00 UTC−03',utc:'12:02:00',source:'Identidade · ID-40',title:'Sessão iniciada',detail:'A conta marina iniciou S-41. A autenticação, isoladamente, não identifica a pessoa que utilizou a conta.'},
 {id:'open',time:'14:04:00 UTC+02',utc:'12:04:00',source:'Aplicação · DOC-18',title:'Relatório consultado',detail:'S-41 consultou o relatório R-9 antes da transferência.'}
];
const kinds=['cloud','appsec','forensics'];
export const isAdvancedKind=k=>kinds.includes(k);
export function initialAdvanced(kind){
 if(kind==='cloud')return {publicRead:true,analyst:'write',editor:'none',logging:false,versioning:false};
 if(kind==='appsec')return {auth:false,authorization:'none',fields:'all'};
 if(kind==='forensics')return {timeline:[],preserve:false,hash:false,custody:false,conclusion:''};
 throw new Error('Formato de laboratório desconhecido.');
}
export function validateAdvanced(k,v){
 if(!v||typeof v!=='object'||Array.isArray(v))return false;
 const bool=keys=>keys.every(key=>typeof v[key]==='boolean');
 if(k==='cloud')return bool(['publicRead','logging','versioning'])&&['none','read','write'].includes(v.analyst)&&['none','read','write'].includes(v.editor);
 if(k==='appsec')return bool(['auth'])&&['none','client','owner','authenticated','deny'].includes(v.authorization)&&['all','safe'].includes(v.fields);
 if(k==='forensics')return bool(['preserve','hash','custody'])&&Array.isArray(v.timeline)&&v.timeline.length<=5&&new Set(v.timeline).size===v.timeline.length&&v.timeline.every(id=>forensicRecords.some(e=>e.id===id))&&['','session','person','nothing'].includes(v.conclusion);
 return false;
}
export function advancedChecks(kind,v){
 const checks=[];const add=(label,correct,explanation)=>checks.push({label,correct,explanation});
 if(kind==='cloud'){
  cloudSimulation(v).forEach(t=>add(t.label,t.allowed===t.expected,t.id==='restore'?'Habilite o versionamento para recuperar uma versão anterior neste modelo.':t.expected?'Este acesso é necessário para o trabalho descrito e deve funcionar.':'Este acesso excede a autorização do cenário e deve ser negado.'));
  add('Acesso público desativado',!v.publicRead,'Relatórios internos não devem ser legíveis por pessoas externas.');
  add('Registro de acessos',v.logging,'Registre acessos para apoiar auditoria e investigação.');
 }
 if(kind==='appsec'){
  appSimulation(v).forEach(t=>add(t.label,t.status===t.expected,`Neste contrato de API, a resposta esperada é HTTP ${t.expected}. Recebida: ${t.status}.`));
  add('Autorização no servidor',v.authorization==='owner','Compare a identidade autenticada com a proprietária do documento no servidor, a cada consulta. O navegador não é uma barreira de autorização.');
  add('Resposta sem segredo interno',v.fields==='safe','Retorne somente título e conteúdo. O token interno não pertence à resposta pública da API.');
 }
 if(kind==='forensics'){
  const order=['login','open','download','end'];
  add('Evidências da sessão S-41',v.timeline.length===4&&order.every(id=>v.timeline.includes(id)),'Vincule os quatro eventos de S-41. O backup CHG-12 não faz parte da sessão.');
  add('Cronologia normalizada',v.timeline.length===4&&order.every((id,i)=>v.timeline[i]===id),'Em UTC: início 12:02, consulta 12:04, download 12:06, revogação 12:09.');
  add('Preservação do original',v.preserve,'Mantenha o original protegido e trabalhe sobre uma cópia.');
  add('Integridade verificável',v.hash,'Calcule e registre o hash da cópia coletada, guardando o valor de referência separadamente. Um hash não prova sozinho a origem do arquivo.');
  add('Procedência e custódia',v.custody,'Documente fonte, horário e fuso, responsável pela coleta e transferências da evidência.');
  add('Conclusão sustentada',v.conclusion==='session','A sessão S-41 consultou e baixou R-9 antes da revogação. Os registros não bastam para atribuir a ação pessoalmente a Marina ou provar divulgação posterior.');
 }
 return checks;
}
