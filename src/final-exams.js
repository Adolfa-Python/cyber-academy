import {validAnswer as validExamAnswer} from './question-formats.js';
// Each group follows one reading. The position of a case within its group
// identifies its answer before the stable permutations used for the exam.
const cases = {
rede: {
 'text': [
  ["Confidencialidade", "Integridade", "Disponibilidade", "Autenticidade"],
  ["Uma visitante lê o exame de outra pessoa. Qual propriedade foi afetada?","A informação chegou a alguém sem autorização."],
  ["O valor de um exame foi alterado sem aprovação. Qual propriedade falhou?","A alteração indevida compromete a exatidão do registro."],
  ["Os registros estão intactos, mas ninguém consegue consultá-los. O que falta?","O serviço precisa estar acessível quando necessário."],
 ],
 'text-m1-criterios': [
  ["DNS", "Porta de destino", "Endereço IP de origem", "Máscara de sub-rede"],
  ["O portal abre pelo endereço numérico, mas o nome não é resolvido. O que investigar?","A resolução associa o nome ao endereço."],
  ["Dois serviços usam o mesmo endereço e protocolo. Que campo distingue os serviços nesse fluxo?","Cada serviço pode escutar em uma porta diferente."],
  ["Que campo indica de qual endereço partiu o pacote observado?","O endereço de origem identifica o remetente naquele ponto da rede."],
 ],
 'text-m1-revisao': [
  ["Segmentação", "Autorização no aplicativo", "VPN", "Balanceamento de carga"],
  ["Como separar o tráfego das câmeras do setor financeiro?","Zonas distintas permitem limitar a comunicação entre grupos."],
  ["Dois médicos acessam o mesmo portal. Onde decidir quais prontuários cada um pode ler?","O portal conhece a relação entre usuário e registro."],
  ["Que recurso cria um canal privado para a equipe remota?","O túnel protege o trajeto sem conceder todas as permissões."],
 ],
 'text-aprofundamento': [
  ["Firewall", "IDS", "VPN", "Servidor DNS"],
  ["O objetivo é bloquear comunicações entre duas zonas conforme regras. Qual recurso usar?","O filtro aplica as regras de tráfego entre as zonas."],
  ["Qual recurso sinaliza padrões suspeitos sem necessariamente bloquear pacotes?","A detecção gera indícios para investigação."],
  ["Um funcionário precisa de um túnel protegido. Qual tecnologia atende a esse requisito?","Uma rede privada virtual protege a comunicação remota."],
 ],
 'text-exemplos': [
  ["Recepção → portal", "Portal → banco de dados", "Estação → servidor de impressão", "Impressora → banco de dados"],
  ["Qual fluxo inicia o atendimento pelo navegador da recepcionista?","O navegador conversa com a aplicação, sem consultar diretamente o banco."],
  ["Qual fluxo permite que a aplicação consulte o cadastro interno?","O servidor da aplicação faz a consulta em nome do usuário autorizado."],
  ["O portal funciona, mas a fila central não recebe documentos das estações. Qual caminho revisar?","A impressão depende de um fluxo próprio até a fila."],
 ],
 'text-m2-criterios': [
  ["Precedência", "Justificativa", "Reversão", "Validade da regra"],
  ["Uma regra ampla é aplicada antes de uma exceção específica. O que revisar?","A ordem pode impedir que a exceção seja avaliada."],
  ["Qual campo explica por que uma liberação ainda é necessária?","A finalidade permite reavaliar a necessidade do acesso."],
  ["Que parte do plano prevê restaurar a configuração anterior se o atendimento parar?","A reversão limita o impacto de uma mudança malsucedida."],
 ],
 'text-m2-revisao': [
  ["Conferir a janela de backup", "Verificar a coleta de logs", "Ampliar a permissão de saída", "Alterar o endereço do servidor"],
  ["Há um pico noturno regular para o servidor de cópias. Qual é a primeira comparação útil?","Uma rotina agendada pode explicar horário e volume."],
  ["O painel ficou vazio logo após a troca do coletor. Qual deve ser a primeira ação?","Sem telemetria, o silêncio do painel não comprova ausência de tráfego."]
 ],
},
nuvem: {
 'text': [
  ["Cliente", "Provedor", "Ambos, em camadas diferentes", "Auditor independente"],
  ["Quem decide quais funcionários podem ler a pasta da empresa em um serviço gerenciado?","O cliente define os destinatários dos seus dados."],
  ["Quem mantém a infraestrutura física de uma nuvem pública gerenciada?","A manutenção física cabe ao operador do serviço."],
  ["Quem participa da proteção do serviço quando o fornecedor mantém a plataforma e a empresa configura acessos?","Cada parte responde pelos controles sob sua gestão."],
 ],
 'text-m1-criterios': [
  ["Identidade de serviço", "Grupo de leitores", "Cofre de segredos", "Política de retenção"],
  ["Uma rotina noturna precisa operar sem depender da conta de um funcionário. O que criar?","A rotina precisa de identidade própria com permissões limitadas."],
  ["Dez revisores podem consultar arquivos sem alterá-los. A que vinculá-los?","O grupo concede a mesma permissão de leitura à equipe."],
  ["Onde guardar a credencial usada por uma integração em vez de mantê-la no código?","O cofre permite controlar o acesso ao segredo."],
 ],
 'text-m1-revisao': [
  ["Criptografia em trânsito", "Gestão de chaves", "Teste de restauração", "Replicação entre regiões"],
  ["Qual controle protege o relatório enquanto ele passa do navegador ao serviço?","A proteção em trânsito cobre o percurso dos dados."],
  ["A cópia existe, mas ninguém consegue decifrá-la após uma troca de chave. O que revisar?","A recuperação depende de manter acesso autorizado às chaves necessárias."],
  ["Como comprovar que a escola conseguirá recuperar as notas arquivadas?","Restaurar uma amostra e conferir seu conteúdo testa a recuperação real."],
 ],
 'text-aprofundamento': [
  ["Alcance de rede", "Permissão de leitura", "Modelo de serviço", "Política de backup"],
  ["Antes mesmo do login, a conexão ao recurso interno expira. Que camada verificar primeiro?","O cliente precisa alcançar o serviço antes da autorização."],
  ["O usuário entra na plataforma, mas recebe acesso negado ao abrir um objeto. O que conferir?","Entrar não garante direito de consultar cada objeto."],
  ["Ao migrar para uma solução gerenciada, o que consultar para redistribuir as tarefas de manutenção?","O tipo de serviço altera quais componentes o cliente administra."],
 ],
 'text-exemplos': [
  ["Desativar o link público", "Remover a concessão individual", "Comparar a versão restaurada", "Alterar o nome da pasta"],
  ["Um relatório reservado pode ser aberto sem identificação por quem recebe a URL. O que corrige essa via?","Revogar o link elimina a via anônima de compartilhamento."],
  ["O link público expirou, mas um ex-parceiro continua autorizado diretamente. Como encerrar essa via?","A permissão nominal independe do link."],
  ["O arquivo voltou, mas há dúvida sobre a data dos registros. Como confirmar a recuperação?","A comparação com a versão esperada identifica dados desatualizados."],
 ],
 'text-m2-criterios': [
  ["Classificação dos dados", "Separação de ambientes", "Matriz de acesso", "Política de retenção"],
  ["Como decidir quais conjuntos exigem mais cuidado antes da migração?","A classificação diferencia dados públicos e sensíveis."],
  ["Qual medida evita que permissões de desenvolvimento se estendam automaticamente à produção?","Ambientes isolados permitem políticas distintas."],
  ["Onde cruzar função, recurso e ação permitida para cada equipe?","A matriz explicita as permissões necessárias por função."],
 ],
 'text-m2-revisao': [
  ["Consultar o histórico de alterações", "Recertificar as permissões", "Aumentar a retenção das cópias", "Reconfigurar a região de armazenamento"],
  ["Uma pasta ficou pública ontem. Como identificar a conta responsável pela mudança?","O histórico pode registrar autor, horário e operação."],
  ["Como confirmar se os atuais membros de um grupo ainda precisam acessar relatórios?","A recertificação pede aos responsáveis que validem os acessos vigentes."]
 ],
},
appsec: {
 'text': [
  ["Requisitos", "Desenvolvimento", "Manutenção", "Desativação"],
  ["Em que fase definir, antes de programar, quem pode aprovar pedidos?","As regras de negócio devem orientar a implementação."],
  ["Em que fase a equipe transforma as regras em verificações no servidor?","O código implementa os limites definidos nos requisitos."],
  ["Uma biblioteca em produção perdeu suporte. Que fase cobre sua substituição?","A proteção continua após o lançamento."],
 ],
 'text-m1-criterios': [
  ["Validar o formato", "Verificar autorização", "Validar a regra de negócio", "Verificar a disponibilidade do serviço"],
  ["O campo de data recebeu letras. Que verificação falta?","O valor não corresponde ao tipo esperado."],
  ["O documento existe, mas pertence a outro cliente. O que o servidor deve conferir?","É preciso verificar a permissão sobre aquele documento."],
  ["Um desconto numérico supera o limite comercial. Que controle deve recusá-lo?","Um número bem formado ainda pode violar o limite do negócio."],
 ],
 'text-m1-revisao': [
  ["Inventário de dependências", "Rotação de segredos", "Configuração de produção", "Política de retenção de logs"],
  ["Uma biblioteca foi descontinuada. Onde descobrir quais serviços a utilizam?","O inventário relaciona componentes e versões aos sistemas."],
  ["Uma chave publicada por engano já foi removida do arquivo. Como invalidar eventuais cópias?","Revogar e substituir a chave impede o uso do valor antigo."],
  ["Uma tela pública mostra detalhes internos de depuração. O que revisar?","A configuração deve restringir detalhes técnicos em produção."],
 ],
 'text-aprofundamento': [
  ["Interface", "Servidor", "Resposta da API", "Cache de imagens"],
  ["Onde exibir uma orientação imediata enquanto o usuário preenche um campo?","A interface ajuda o preenchimento, mas não é a autoridade final."],
  ["Onde decidir se um pedido de exclusão é permitido, independentemente do botão?","O servidor precisa autorizar a ação antes de executá-la."],
  ["A tela oculta o CPF, mas o navegador recebe o valor integral sem necessidade. O que reduzir?","A API deve enviar somente os campos necessários."],
 ],
 'text-exemplos': [
  ["Teste positivo", "Teste negativo", "Teste de limite", "Teste de carga"],
  ["Confirmar que a dona do pedido consegue abri-lo é qual tipo de teste?","Espera-se sucesso para uma ação legítima."],
  ["Confirmar que uma conta sem permissão recebe uma recusa é qual tipo de teste?","O comportamento esperado é a rejeição."],
  ["Comparar descontos de 19%, 20% e 21% para um teto de 20% exemplifica qual teste?","Os valores cercam a fronteira da regra."],
 ],
 'text-m2-criterios': [
  ["Impacto e alcance", "Critério de aceitação", "Compatibilidade", "Complexidade da implementação"],
  ["Uma falha expõe dados de vários clientes e outra altera um ícone. O que justifica priorizar a primeira?","A exposição afeta mais pessoas e dados sensíveis."],
  ["O pedido só pode ser encerrado quando o titular conseguir ler e terceiros forem recusados. O que isso descreve?","A condição observável define quando aceitar a correção."],
  ["Uma atualização corrige uma falha, mas interrompe o pagamento. Que aspecto não foi validado?","A nova versão precisa funcionar com as integrações atuais."],
 ],
 'text-m2-revisao': [
  ["Automatizar o cenário corrigido", "Ampliar a cobertura de perfis", "Alterar a mensagem de erro", "Reorganizar a sequência de implantação"],
  ["O mesmo erro de cálculo retorna a cada lançamento. Como detectá-lo em cada nova versão?","Um teste recorrente compara o resultado com o valor esperado."],
  ["A suíte só verifica administradores. Como detectar erros de acesso dos clientes?","Incluir contas com funções diferentes revela diferenças de permissão."]
 ],
},
endpoint: {
 'text': [
  ["Inventário", "Menor privilégio", "Continuidade operacional", "Autenticação multifator"],
  ["A escola desconhece quem recebeu determinado notebook. Qual controle consultar?","O cadastro vincula equipamento e responsável."],
  ["A recepção usa apenas o navegador. O que justifica retirar direitos administrativos?","As tarefas rotineiras dispensam poder de administrar a estação."],
  ["O único terminal de atendimento precisa de reparo. Que objetivo motiva preparar um substituto?","O serviço precisa continuar durante a intervenção."],
 ],
 'text-m1-criterios': [
  ["Classificação do ativo", "Verificação da versão", "Revisão das contas locais", "Revisão das regras de rede"],
  ["Como distinguir o impacto de parar um terminal de caixa e um computador de treinamento?","A criticidade depende do processo atendido."],
  ["A atualização consta como enviada. Como verificar se entrou em vigor?","A versão efetivamente instalada confirma o estado do dispositivo."],
  ["Um técnico saiu, mas seu usuário administrativo permanece no notebook. Qual controle tratar?","Mesmo sem conta central, uma conta local pode continuar válida."],
 ],
 'text-m1-revisao': [
  ["Antimalware", "EDR", "Criptografia de disco", "Firewall local"],
  ["Qual recurso costuma colocar em quarentena um arquivo reconhecido como malicioso?","O antimalware pode bloquear arquivos identificados."],
  ["Qual ferramenta ajuda a reconstruir a sequência de processos em uma estação?","O EDR reúne eventos do dispositivo para investigação e resposta."],
  ["Qual controle protege dados de um notebook desligado que foi perdido?","A criptografia dificulta a leitura do armazenamento sem a chave."],
 ],
 'text-aprofundamento': [
  ["Bloqueio de tela", "Monitoramento dos agentes", "Configuração padrão segura", "Criptografia de disco"],
  ["Uma estação permanece aberta durante o almoço. Que medida reduz o uso da sessão por terceiros?","O bloqueio exige nova autenticação para retomar o uso."],
  ["O painel não recebe dados de várias máquinas há dias. Que controle evidencia essa falha?","É preciso acompanhar o último contato dos sensores."],
  ["Como evitar que novos equipamentos cheguem ao setor com serviços dispensáveis ativos?","Uma configuração aprovada reduz a variação entre instalações."],
 ],
 'text-exemplos': [
  ["Conferir a identidade do dispositivo", "Correlacionar com a manutenção", "Priorizar pelo serviço afetado", "Revisar a política de retenção"],
  ["Dois computadores têm o mesmo nome. O que fazer antes de agir sobre o alerta?","Um identificador de inventário reduz o risco de intervir na máquina errada."],
  ["Uma instalação foi detectada no horário de suporte. Como avaliar a hipótese de atividade legítima?","Compare horário, responsável e programa com a mudança autorizada."],
  ["Dois alertas equivalentes atingem uma máquina reserva e uma estação essencial. Como ordenar a análise?","A indisponibilidade da estação essencial pode interromper o atendimento."],
 ],
 'text-m2-criterios': [
  ["Delimitar o incidente", "Conter a comunicação", "Validar o retorno", "Registrar as lições aprendidas"],
  ["Antes de definir quantas máquinas tratar, qual é a meta da análise de sinais semelhantes?","A extensão do problema determina quais ativos considerar."],
  ["Uma estação comprometida mantém comunicação indevida. Qual é a finalidade de isolá-la?","O isolamento reduz a propagação enquanto a investigação continua."],
  ["Após o reparo, a equipe confirma a proteção ativa e o funcionamento do sistema. Qual é o objetivo?","Esses critérios sustentam a devolução segura ao setor."],
 ],
 'text-m2-revisao': [
  ["Cobertura efetiva", "Conformidade de versão", "Quantidade de licenças compradas", "Taxa de incidentes encerrados"],
  ["Qual indicador compara sensores que reportam recentemente ao total de equipamentos esperados?","O contato recente distingue proteção observável de mera instalação."],
  ["Qual indicador compara as versões instaladas com a versão aprovada?","A comparação revela máquinas que ainda precisam de atualização."]
 ],
},
iot: {
 'text': [
  ["Sensor", "Atuador", "Controlador", "Repetidor de sinal"],
  ["Que componente mede a temperatura da sala?","O sensor converte uma condição física em dado."],
  ["Que componente executa fisicamente a abertura de uma válvula?","O atuador transforma o comando em ação física."],
  ["Quem compara a medição com a regra para decidir quando ligar a ventilação?","O controlador aplica a lógica de decisão."],
 ],
 'text-m1-criterios': [
  ["Credencial individual", "Redução de interfaces", "Lista de destinos permitidos", "Atualização do firmware"],
  ["Uma senha igual acompanha todas as câmeras. Qual mudança limita o efeito da exposição de uma delas?","Credenciais distintas impedem que a mesma senha sirva para toda a frota."],
  ["Uma câmera oferece administração remota que a escola não utiliza. Que medida reduz essa exposição?","Desativar funções dispensáveis reduz os pontos de acesso."],
  ["O sensor só precisa falar com a central. Como restringir suas comunicações de saída?","Uma lista explícita limita a saída aos serviços necessários."],
 ],
 'text-m1-revisao': [
  ["Origem do firmware", "Prazo de suporte", "Remoção de dados", "Capacidade de armazenamento"],
  ["Antes de instalar uma atualização, como evitar usar um pacote de procedência desconhecida?","Confirme a distribuição oficial e a compatibilidade com o modelo."],
  ["Que informação de compra indica até quando o fabricante promete correções?","O período de suporte orienta o planejamento de substituições."],
  ["O equipamento será doado com uma rede Wi-Fi memorizada. Qual etapa é indispensável?","Apague configurações e credenciais antes da transferência."],
 ],
 'text-aprofundamento': [
  ["Dependência da nuvem", "Gravador local", "Gateway", "Servidor de horário"],
  ["O monitoramento remoto para quando cai a internet, embora a rede interna funcione. Que dependência investigar?","A visualização pode depender do serviço externo."],
  ["As imagens ao vivo funcionam, mas não há histórico no disco da central. O que verificar?","A gravação e o vídeo ao vivo dependem de funções diferentes."],
  ["Vários sensores usam um intermediário para se comunicar com a rede IP. Qual é esse equipamento?","O gateway interliga os dispositivos à outra rede."],
 ],
 'text-exemplos': [
  ["Permitir câmera → gravador", "Liberar sincronização de horário", "Revogar o acesso antigo", "Permitir gravador → rede administrativa"],
  ["Que fluxo mínimo atende à gravação enviada diretamente pela câmera?","A câmera precisa alcançar o destino do vídeo, não toda a rede."],
  ["Os vídeos aparecem com minutos de diferença entre câmeras. Qual dependência revisar?","Um relógio de referência permite ordenar eventos."],
  ["Uma câmera substituída ainda está cadastrada na central. Que medida encerra seu vínculo?","A remoção da identidade antiga evita acessos residuais."],
 ],
 'text-m2-criterios': [
  ["Mapa de dependências", "Janela de manutenção", "Teste funcional", "Política de retenção"],
  ["Onde registrar quais portas físicas dependem de cada controlador?","O mapa associa equipamentos aos serviços que podem parar."],
  ["Como programar uma intervenção quando há uma equipe disponível para operar manualmente?","Uma janela combinada reduz o impacto da indisponibilidade."],
  ["Como confirmar após uma mudança que o alarme ainda chega à central?","Uma verificação autorizada de ponta a ponta confirma o funcionamento."],
 ],
 'text-m2-revisao': [
  ["Comparar com o padrão histórico", "Planejar substituição", "Aumentar a frequência de coleta", "Alterar o endereço do equipamento"],
  ["Um sensor que transmitia a cada hora passou a enviar dados a cada minuto. Como avaliar o desvio?","O histórico e as mudanças previstas dão contexto à nova frequência."],
  ["Um dispositivo essencial está sem suporte e não pode mais ser corrigido. Qual saída sustentável avaliar?","A substituição reduz a dependência de uma tecnologia sem manutenção."]
 ],
},
ofensiva: {
 'text': [
  ["Autorização formal", "Objetivo da avaliação", "Evidência do achado", "Cronograma de correções"],
  ["Qual documento demonstra que a organização permitiu a avaliação?","O consentimento deve partir de quem tem autoridade sobre os recursos."],
  ["Que elemento define a pergunta que o trabalho pretende responder?","Um objetivo claro orienta o método e a seleção de evidências."],
  ["O relatório apresenta uma conclusão sem registro que a sustente. O que falta?","A observação documentada permite verificar a conclusão."],
 ],
 'text-m1-criterios': [
  ["Limite de escopo", "Janela autorizada", "Critério de interrupção", "Formato de entrega"],
  ["O fornecedor não incluiu seu serviço no acordo. Qual limite impede incluí-lo por conta própria?","A autorização cobre somente os ativos especificados."],
  ["O acordo permite trabalho apenas das 14h às 16h. O que esse intervalo define?","Fora desse período é necessária nova autorização."],
  ["As regras determinam uma pausa se o atendimento ficar instável. Como classificar essa condição?","O acordo especifica quando a equipe deve parar."],
 ],
 'text-m1-revisao': [
  ["Minimização", "Impacto", "Recomendação", "Escopo"],
  ["Por que ocultar informações pessoais irrelevantes nas capturas do relatório?","A comprovação deve expor apenas o necessário."],
  ["Que parte do relatório explica como uma falha afetaria o atendimento?","O impacto descreve consequências para o negócio."],
  ["Onde indicar a medida que pode reduzir o risco observado?","A recomendação orienta a equipe responsável pela correção."],
 ],
 'text-aprofundamento': [
  ["Revisão documental", "Entrevista", "Demonstração autorizada", "Questionário anônimo"],
  ["A equipe precisa conhecer o procedimento escrito para aprovar acessos. Que método atende diretamente?","A política registrada descreve o processo previsto."],
  ["Como entender por que o gestor adota uma exceção ao procedimento?","Ouvir o responsável esclarece a justificativa e o contexto."],
  ["A equipe quer observar o responsável executar o procedimento com dados fictícios. Que método é esse?","Uma demonstração permite observar a prática dentro dos limites combinados."],
 ],
 'text-exemplos': [
  ["Exercício de mesa", "Pausa e comunicação", "Reteste", "Revisão do orçamento"],
  ["Como ensaiar decisões de crise por discussão, sem interagir com o sistema?","A equipe discute um cenário hipotético e distribui papéis."],
  ["Uma demonstração exibe dados reais fora do combinado. Qual ação imediata cabe?","Interrompa a exposição e avise o contato definido no acordo."],
  ["Uma medida foi implantada e o gestor pede confirmação do resultado. Qual etapa realizar?","A nova avaliação autorizada verifica se a condição foi corrigida."],
 ],
 'text-m2-criterios': [
  ["Responsável pela autorização", "Canal de comunicação", "Dados fictícios", "Público do relatório"],
  ["Uma ampliação foi sugerida verbalmente. Quem precisa aprovar a mudança de escopo?","A decisão cabe à autoridade definida no acordo."],
  ["Qual item do plano define como avisar a operação sobre uma pausa?","Um canal previamente combinado reduz atrasos e ambiguidades."],
  ["Como representar dois clientes em uma demonstração sem expor cadastros reais?","Contas de teste representam perfis distintos sem usar dados de clientes."],
 ],
 'text-m2-revisao': [
  ["Resumo executivo", "Registro técnico de reteste", "Calendário da avaliação", "Termo de autorização inicial"],
  ["A diretoria precisa decidir prioridades com base no risco para o negócio. Que documento consultar primeiro?","A síntese executiva relaciona consequências e decisões."],
  ["Onde registrar o resultado observado após a correção e compará-lo com o critério de encerramento?","O registro vincula a nova evidência ao achado original."]
 ],
},
defensiva: {
 'text': [
  ["Evento", "Alerta", "Incidente confirmado", "Vulnerabilidade"],
  ["Um acesso rotineiro foi registrado sem disparar uma regra. Como classificá-lo?","Um evento registra uma ocorrência observada."],
  ["Uma regra sinalizou muitas falhas de login, ainda sem investigação. O que foi gerado?","Um alerta aponta algo que exige análise, sem confirmar dano."],
  ["A equipe comprovou uso indevido da conta e alteração não autorizada. Que classificação cabe agora?","As evidências confirmam uma violação que exige resposta."],
 ],
 'text-m1-criterios': [
  ["Resultado da operação", "Horário com fuso", "Identidade da conta", "Identificador do dispositivo"],
  ["Qual campo distingue uma tentativa recusada de uma entrada bem-sucedida?","O resultado indica se a operação foi permitida."],
  ["Que dado permite alinhar registros gerados em regiões diferentes?","Um horário contextualizado permite comparar instantes equivalentes."],
  ["O mesmo computador atende vários turnos. Que campo distingue os usuários autenticados?","A conta identifica a credencial usada, embora não prove quem estava ao teclado."],
 ],
 'text-m1-revisao': [
  ["Correlação", "Priorização", "Escalonamento", "Retenção"],
  ["Como relacionar um login e uma alteração de permissão registrados em sistemas distintos?","Campos comuns e horários permitem reconstruir a sequência."],
  ["Como decidir entre analisar primeiro uma conta de teste e uma conta privilegiada em uso suspeito?","Considere o risco e o impacto possível de cada caso."],
  ["A ação necessária excede a autoridade do analista. Qual processo acionar?","O encaminhamento leva o caso e suas evidências à equipe competente."],
 ],
 'text-aprofundamento': [
  ["Registro de identidade", "Telemetria do dispositivo", "Identificador de sessão", "Localização aproximada do IP"],
  ["Onde verificar se o segundo fator foi solicitado durante a entrada?","O serviço de identidade registra etapas da autenticação."],
  ["Onde buscar quais programas estavam em execução na máquina?","O sensor do dispositivo observa a atividade local."],
  ["Qual campo liga ações à mesma sessão quando vários usuários compartilham um endereço de saída?","O identificador distingue sessões que usam o mesmo IP."],
 ],
 'text-exemplos': [
  ["Validar o contexto da viagem", "Reconstruir a sequência", "Ajustar a regra", "Reduzir a retenção dos registros"],
  ["O único indício é uma localização inesperada. O que fazer antes de presumir comprometimento?","A localização do IP é imprecisa e pode refletir uma viagem legítima."],
  ["Há falhas, um sucesso e uma alteração cadastral. Como descobrir o que ocorreu primeiro?","Ordene os registros com horários comparáveis e confira a conta."],
  ["Uma rotina legítima já confirmada dispara centenas de alertas iguais. Como reduzir ruído preservando outros sinais?","Uma condição específica e testada evita silenciar toda a categoria."],
 ],
 'text-m2-criterios': [
  ["Definir o comportamento", "Selecionar as fontes", "Validar a detecção", "Planejar a escala de plantão"],
  ["Antes de escrever uma regra, que etapa transforma uma preocupação vaga em uma sequência observável?","Defina quais ações e condições devem gerar o sinal."],
  ["Já sabemos o que identificar. Como descobrir se os campos necessários chegam ao painel?","Verifique quais sistemas registram e enviam os dados necessários."],
  ["Como conferir se a regra diferencia um caso esperado de outro suspeito?","Compare os resultados com exemplos conhecidos dos dois tipos."],
 ],
 'text-m2-revisao': [
  ["Medir a qualidade dos alertas", "Investigar perda de cobertura", "Reclassificar o ativo", "Elevar o limite de disparo"],
  ["Qual a finalidade de comparar alertas investigados com os que exigiram ação?","Essa proporção ajuda a avaliar a utilidade do sinal."],
  ["O volume caiu logo após uma fonte parar de enviar eventos. O que fazer antes de comemorar?","Menos registros podem significar menor visibilidade."]
 ],
},
incidentes: {
 'text': [
  ["Fato registrado", "Hipótese", "Reconciliação", "Recomendação"],
  ["O registro mostra uma exclusão às 14h03. Como classificar essa observação direta?","O registro sustenta a ocorrência, sem provar a intenção."],
  ["Um analista suspeita de erro humano, mas não tem confirmação. Como documentar a ideia?","Uma explicação provisória deve permanecer separada dos fatos."],
  ["Depois da restauração, a equipe compara pedidos com comprovantes. Que tarefa executa?","O cruzamento identifica ausências e duplicações."],
 ],
 'text-m1-criterios': [
  ["Preparação", "Contenção", "Recuperação", "Análise pós-incidente"],
  ["Definir contatos e responsabilidades antes de uma ocorrência pertence a qual fase?","O plano antecipa decisões e reduz atrasos."],
  ["Suspender uma sessão que continua alterando dados atende a qual objetivo imediato?","Interromper o efeito em curso limita o dano."],
  ["Reativar o serviço gradualmente após validar os dados faz parte de qual fase?","A retomada controlada restabelece a operação."],
 ],
 'text-m1-revisao': [
  ["Identificação da origem", "Verificação de integridade", "Cadeia de custódia", "Classificação de impacto"],
  ["Que informação permite saber de qual equipamento veio uma cópia?","O registro de origem vincula o material ao dispositivo correto."],
  ["Qual a finalidade de comparar o resumo digital da cópia com o registrado na coleta?","A comparação ajuda a detectar alterações no material."],
  ["Onde registrar a passagem do material de um técnico para outro?","A custódia documenta quem recebeu e manteve a evidência."],
 ],
 'text-aprofundamento': [
  ["Hora do evento", "Hora da coleta", "Prazo de retenção", "Hora de notificação"],
  ["O erro ocorreu às 8h e foi exportado às 11h. O que representa 8h?","É o instante atribuído à ocorrência original."],
  ["O analista extraiu às 17h um registro da madrugada. O que representa 17h?","A extração ocorreu depois do fato investigado."],
  ["Qual dado ajuda a decidir que registros preservar antes da exclusão automática?","Fontes com retenção curta podem perder dados rapidamente."],
 ],
 'text-exemplos': [
  ["Normalizar os horários", "Verificar pedidos ausentes", "Monitorar novas falhas", "Revisar a escala de plantão"],
  ["O sistema registra UTC e a loja usa horário local. O que fazer antes de ordenar os fatos?","Converta os horários para uma base comum preservando os originais."],
  ["Há pagamentos confirmados sem correspondência no sistema restaurado. O que investigar?","Transações posteriores à cópia podem precisar de reconstrução."],
  ["O sistema voltou ao ar. O que ajuda a identificar recorrência nas horas seguintes?","Acompanhar erros e comportamento anormal permite detectar novas falhas."],
 ],
 'text-m2-criterios': [
  ["Delimitar o alcance", "Selecionar a contenção", "Eliminar a causa", "Comunicar o encerramento"],
  ["A equipe lista quais filiais usaram a conta envolvida. Qual é a finalidade?","A lista ajuda a localizar recursos potencialmente afetados."],
  ["A decisão é entre suspender uma conta e interromper uma plataforma inteira. Que etapa é essa?","A medida deve reduzir o dano com impacto proporcional."],
  ["Após interromper a sessão, a equipe corrige a regra que concedeu privilégios indevidos. Qual objetivo atende?","Corrigir a origem reduz a chance de repetição."],
 ],
 'text-m2-revisao': [
  ["Linha do tempo", "Plano de melhoria", "Inventário de equipamentos", "Termo de transferência de evidências"],
  ["Onde apresentar a ordem dos eventos e as fontes que sustentam cada horário?","A cronologia permite reconstruir e conferir a sequência."],
  ["Onde registrar responsável e prazo para corrigir a demora na comunicação?","Lições aprendidas precisam virar medidas que possam ser acompanhadas."]
 ],
},
grc: {
 'text': [
  ["Governança", "Gestão de riscos", "Conformidade", "Gestão de mudanças"],
  ["Qual disciplina define quem pode aprovar exceções à política de segurança?","A governança distribui autoridade e responsabilidade."],
  ["Onde comparar a chance e as consequências de perder um serviço?","A avaliação de risco orienta prioridades de tratamento."],
  ["Qual função verifica se a prática atende a um requisito aplicável?","A conformidade compara obrigações e evidências."],
 ],
 'text-m1-criterios': [
  ["Ativo", "Ameaça", "Vulnerabilidade", "Controle compensatório"],
  ["Em um cenário de perda de registros, como classificar a base de matrículas a proteger?","A base tem valor para a realização das matrículas."],
  ["Como classificar uma inundação que pode atingir a sala dos servidores?","O evento pode causar dano à infraestrutura."],
  ["A sala fica abaixo do nível da rua e não tem drenagem. O que essa fragilidade representa?","A condição aumenta a exposição ao dano."],
 ],
 'text-m1-revisao': [
  ["Controlador", "Operador", "Sistema de gestão da segurança da informação", "Titular dos dados"],
  ["No exemplo da escola, quem decide as finalidades do uso dos dados de matrícula?","O papel de decisão sobre o tratamento corresponde ao controlador."],
  ["Qual é o papel da empresa que trata os cadastros exclusivamente em nome da escola e conforme suas instruções?","Nesse cenário, a empresa executa o tratamento por conta do controlador."],
  ["Que estrutura organiza políticas, responsabilidades e melhoria contínua no contexto da ISO 27001?","O sistema de gestão integra processos e controles ao longo do tempo."],
 ],
 'text-aprofundamento': [
  ["Evidência de execução", "Risco residual", "Aceitação de risco", "Estimativa de risco inicial"],
  ["Uma ata assinada registra a revisão dos acessos feita ontem. O que ela fornece?","A ata documenta que a revisão ocorreu."],
  ["Mesmo após instalar redundância, resta alguma chance de interrupção. Como chamar esse risco?","É a parcela que permanece após o tratamento."],
  ["A direção registra que manterá o risco remanescente dentro da tolerância aprovada. Qual decisão tomou?","A aceitação exige decisão consciente e autoridade apropriada."],
 ],
 'text-exemplos': [
  ["Meta de tempo de recuperação", "Meta de perda de dados tolerável", "Dependência crítica", "Prazo de retenção"],
  ["A matrícula precisa voltar a funcionar em até duas horas. O que foi definido?","O prazo estabelece o tempo desejado para restabelecer o serviço."],
  ["A empresa admite reconstruir no máximo quinze minutos de transações. O que esse intervalo representa?","O limite indica até que ponto os dados precisam ser recuperados."],
  ["O único aprovador está ausente e a retomada não pode começar. O que o caso revela?","Uma pessoa ou autorização também pode limitar a continuidade."],
 ],
 'text-m2-criterios': [
  ["Controle preventivo", "Controle detectivo", "Controle corretivo", "Controle de dissuasão"],
  ["Uma regra impede o envio de um formulário sem aprovação. Qual sua função principal?","A regra atua antes que a operação irregular aconteça."],
  ["Um alerta sinaliza alterações fora do horário aprovado. Como classificá-lo?","O alerta identifica uma condição que requer análise."],
  ["A restauração recompõe registros danificados. Qual função predomina?","A medida atua sobre o efeito do problema já ocorrido."],
 ],
 'text-m2-revisao': [
  ["Registrar o achado", "Verificar a eficácia", "Reduzir o escopo", "Revisar o calendário de auditorias"],
  ["O auditor confrontou o requisito com evidências e constatou uma diferença. Como formalizá-la?","O achado descreve o critério, a evidência e a divergência."],
  ["Após a correção, uma nova amostra é examinada para verificar se o erro voltou. Qual é o objetivo?","A nova verificação avalia se a solução resolveu o problema."]
 ],
},
iam: {
 'text': [
  ["Autenticação", "Autorização", "Rastreabilidade", "Provisionamento"],
  ["Que processo verifica se a pessoa é titular da identidade apresentada?","A autenticação verifica as provas de identidade."],
  ["Após o login, o sistema decide se a pessoa pode aprovar uma compra. Qual processo ocorreu?","A autorização verifica o direito de realizar uma ação."],
  ["Qual propriedade se perde quando várias pessoas usam o mesmo usuário sem identificação individual?","O registro da conta compartilhada não distingue os responsáveis."],
 ],
 'text-m1-criterios': [
  ["Fator de conhecimento", "Fator de posse", "Fator de inerência", "Condição de localização"],
  ["Como classificar uma senha memorizada?","A senha representa algo que a pessoa sabe."],
  ["Uma chave física cadastrada comprova qual categoria de fator?","O mecanismo verifica o controle de um objeto."],
  ["Uma verificação biométrica de impressão digital corresponde a qual fator?","A biometria utiliza uma característica da pessoa."],
 ],
 'text-m1-revisao': [
  ["Concessão inicial", "Revisão por mudança de função", "Revogação", "Recertificação anual"],
  ["Uma nova bibliotecária recebe as permissões aprovadas para seu cargo. Qual etapa ocorreu?","A entrada exige acesso inicial adequado à função."],
  ["Uma pessoa sai de compras e vai para o financeiro. Como evitar que mantenha direitos incompatíveis?","A mudança pede reavaliar tanto os direitos antigos quanto os novos."],
  ["O contrato terminou. O que deve acontecer com o acesso do prestador?","Encerrar a relação elimina a necessidade da permissão."],
 ],
 'text-aprofundamento': [
  ["Controle por função", "Controle por atributos", "Autenticação multifator", "Controle por lista de endereços"],
  ["Todo integrante da função caixa herda o direito de registrar vendas. Qual modelo predomina?","As permissões vêm do papel atribuído à pessoa."],
  ["O acesso depende da unidade, do horário e da classificação do documento. Qual modelo representa essas condições?","A decisão usa características do sujeito, recurso e contexto."],
  ["O serviço pede senha e uma chave física. Qual mecanismo está sendo usado?","Há provas de duas categorias distintas: conhecimento e posse."],
 ],
 'text-exemplos': [
  ["Matriz de permissões", "Segregação de funções", "Teste de acesso negativo", "Teste de desempenho"],
  ["Onde comparar quais cargos podem incluir, editar ou excluir fornecedores?","Uma matriz cruza funções e operações permitidas."],
  ["Qual princípio justifica separar o cadastro do fornecedor da autorização do pagamento?","A separação reduz o poder de executar etapas conflitantes sem supervisão."],
  ["Um revisor tenta aprovar sua própria solicitação e deve receber uma recusa. Que teste é esse?","O caso verifica se uma operação proibida é efetivamente negada."],
 ],
 'text-m2-criterios': [
  ["Elevação temporária", "Menor privilégio", "Revisão de privilégios acumulados", "Bloqueio por inatividade"],
  ["O suporte precisa de administração apenas durante uma manutenção de meia hora. O que implementar?","O privilégio adicional deve expirar após a janela aprovada."],
  ["A biblioteca permite consultar empréstimos sem exportar todo o cadastro. Qual princípio orienta essa escolha?","A consulta basta à tarefa e dispensa exportação ampla."],
  ["Um funcionário passou por quatro equipes e ainda participa de todos os grupos. O que fazer primeiro?","Compare os acessos herdados com as necessidades atuais."],
 ],
 'text-m2-revisao': [
  ["Consultar eventos de sessão", "Recertificar permissões", "Trocar o nome de exibição", "Alterar a duração das sessões futuras"],
  ["Como verificar se houve atividade depois do horário previsto de desligamento?","Os horários de autenticação e uso ajudam a reconstruir o acesso."],
  ["Qual processo pede periodicamente aos gestores que confirmem direitos ainda necessários?","A recertificação identifica acessos sem justificativa atual."]
 ],
},
humano: {
 'text': [
  ["Engenharia social", "Confirmação de identidade", "Relato preventivo", "Autenticação em duas etapas"],
  ["Um desconhecido explora a boa vontade de um colega para conseguir dados. Que estratégia aparece?","A tentativa usa a interação humana para influenciar uma decisão."],
  ["Antes de atender uma solicitação incomum, a equipe telefona para o ramal já cadastrado. Qual o objetivo?","Um contato conhecido ajuda a confirmar quem fez o pedido."],
  ["Uma pessoa comunica uma mensagem suspeita mesmo sem ter clicado. Como classificar essa ação?","O aviso pode proteger outros destinatários antes de ocorrer dano."],
 ],
 'text-m1-criterios': [
  ["Urgência", "Autoridade", "Sigilo imposto", "Promessa de recompensa"],
  ["Qual pressão predomina em ‘você tem dois minutos ou perderá o benefício’?","O prazo curto tenta reduzir o tempo de reflexão."],
  ["Qual argumento aparece em ‘sou o diretor e minha posição basta para autorizar’?","O pedido usa hierarquia como substituto da verificação."],
  ["Qual sinal aparece em ‘não converse com ninguém da sua equipe sobre este pedido’?","O isolamento dificulta consultar uma segunda pessoa."],
 ],
 'text-m1-revisao': [
  ["Usar um canal independente", "Recusar o envio do código", "Comunicar possível exposição", "Responder ao remetente pedindo identificação"],
  ["Uma mensagem informa um novo telefone para confirmar a própria solicitação. Como evitar depender desse remetente?","Procure um contato já conhecido em vez de usar o número recebido."],
  ["O suposto suporte pede que você dite o código de autenticação que acabou de chegar. Como agir?","O código serve para comprovar seu acesso e não deve ser repassado."],
  ["Você já forneceu a senha em uma página suspeita. Qual ação permite à equipe iniciar a resposta?","Avise imediatamente o suporte oficial e siga as orientações de proteção da conta."],
 ],
 'text-aprofundamento': [
  ["Aviso no momento da decisão", "Conversa orientada", "Simplificação do relato", "Revisão anual das políticas"],
  ["Qual recurso ajuda alguém a conferir o destinatário exatamente antes de enviar um anexo?","Um aviso contextual atua quando ainda é possível corrigir o envio."],
  ["Como permitir que a turma discuta por que duas mensagens parecidas exigem decisões diferentes?","Uma discussão guiada permite comparar sinais e justificar escolhas."],
  ["A equipe sabe identificar mensagens suspeitas, mas desiste do formulário longo. Qual melhoria priorizar?","Reduzir etapas desnecessárias facilita comunicar o problema."],
 ],
 'text-exemplos': [
  ["Confirmar a alteração com o fornecedor", "Informar horário e ações realizadas", "Analisar os relatos em contexto", "Encaminhar o pedido ao grupo inteiro"],
  ["O parceiro solicita outra conta bancária por e-mail. O que fazer antes de pagar?","Confirme a mudança por contato previamente validado."],
  ["Após abrir um anexo suspeito, que informação ajuda o suporte a localizar os eventos?","O momento e a ação delimitam a investigação."],
  ["Depois de uma campanha, os avisos dobraram. Como evitar concluir cedo demais que os ataques dobraram?","Maior disposição para comunicar também pode elevar o número de relatos."],
 ],
 'text-m2-criterios': [
  ["Objetivo observável", "Simulação educativa", "Indicador de aprendizagem", "Público-alvo"],
  ["‘Confirmar solicitações financeiras por um segundo canal’ descreve qual elemento de uma campanha?","É uma conduta que pode ser observada e praticada."],
  ["A equipe recebe um pedido fictício, decide como agir e discute a escolha. Que recurso foi utilizado?","A simulação permite prática e feedback em contexto controlado."],
  ["Que papel tem a proporção de pessoas que confirmou o pedido corretamente em um novo cenário?","Essa medida mostra se o aprendizado foi aplicado em outra situação."],
 ],
 'text-m2-revisao': [
  ["Acolher e orientar", "Medir o tempo até o relato", "Contar cartazes distribuídos", "Ampliar o número de comunicados"],
  ["Uma pessoa teme punição por ter clicado. Qual reação da liderança favorece relatos futuros?","Escutar sem humilhar e indicar os próximos passos reduz o medo."],
  ["Como verificar se os funcionários estão avisando mais cedo após perceberem um problema?","O intervalo entre percepção e comunicação mede a rapidez do aviso."]
 ],
}
};

// One case per selected reading, in reading order. Null skips a reading.
// The first three readings cover Fundamentos, the last four cover Aplicação.
const selection={
 rede:       [0,null,1,1,null,0,null],
 nuvem:      [null,0,2,null,1,null,0],
 appsec:     [1,2,null,null,2,null,0],
 endpoint:   [null,1,2,2,null,1,null],
 iot:        [2,null,1,null,1,2,null],
 ofensiva:   [0,2,0,1,2,1,0],
 defensiva:  [1,0,2,2,0,1,1],
 incidentes: [2,1,2,null,0,2,1],
 grc:        [0,2,1,1,0,2,1],
 iam:        [1,1,2,1,1,0,0],
 humano:     [2,0,2,null,0,1,0]
};

export function makeFinalExam(area, subjects, readings){
 const questions=[];
 for(const topic of subjects){
  Object.entries(cases[topic.id]).forEach(([key,[options,...items]],index)=>{
   const correct=selection[topic.id][index];
   if(correct===null)return;
   const [prompt,explanation]=items[correct];
   const reading=readings.find(u=>u.id===topic.id+'-'+key);
   questions.push({prompt,explanation,format:'choice',options,correct,
    studyReference:{unit:reading.id,label:reading.title}});
  });
 }
 // Keep each area's order stable so a draft works from any subject.
 return {id:'final-'+area.id,area:area.id,type:'quiz',finalExam:true,
  title:'Prova Final · '+area.title,contentVersion:1,questionCount:20,
  questions:questions.map((_,i)=>{
   const q=questions[(i*7)%20];
   const displayOrder=[0,1,2,3];
   let seed=Array.from(q.prompt).reduce((n,c)=>(31*n+c.codePointAt(0))>>>0,0);
   for(let j=3;j>0;j--){
    const k=seed%(j+1);
    [displayOrder[j],displayOrder[k]]=[displayOrder[k],displayOrder[j]];
    seed=Math.floor(seed/(j+1));
   }
   return {...q,displayOrder};
  })};
}

export const passedFinal = ({score,total}) => total === 20 && Number.isInteger(score) && score >= 16 && score <= total;
export function firstApproval(history,unit,questions,validAnswer){
 return history.find(a=>a.submitted && passedFinal(a) && a.contentVersion===unit.contentVersion &&
  a.answers?.length===questions.length && a.answers.every((v,i)=>validAnswer(questions[i],v)))?.submitted;
}

export function certificateStatus(data,exam){
 const approvedAt=firstApproval(data.attemptHistory?.[exam.id]||[],exam,exam.questions,validExamAnswer);
 const labId='final-lab-'+exam.area;
 const labAt=data.attemptHistory?.[labId]?.find(a=>a.passed&&a.submitted)?.submitted
  ?? (data.attempts?.[labId]?.passed && data.attempts[labId].submitted);
 const labDone=!!labAt && !!data.completed?.includes(labId);
 const approved=!!approvedAt;
 return {approved,labDone,count:Number(approved)+Number(labDone),
  date:approved&&labDone?Math.max(approvedAt,labAt):null};
}
