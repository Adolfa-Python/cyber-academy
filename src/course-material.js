export const material = {
  "rede-video": {
    "title": "Introdução à segurança de redes"
  },
  "rede-text": {
    "title": "Fundamentos da proteção de redes",
    "sections": [
      {
        "title": "Introdução à segurança de redes",
        "text": "A segurança de redes reúne medidas para proteger os dispositivos conectados e os dados que circulam entre eles. Uma das primeiras decisões é definir quais serviços cada grupo de usuários precisa acessar.\n\nNa sala de espera de uma clínica, uma paciente usa o Wi-Fi de visitantes para confirmar uma consulta no site público. Na recepção, uma funcionária usa a rede interna para registrar a chegada da paciente. Os dois dispositivos precisam de conexão, mas apenas o computador da recepção precisa acessar o sistema de atendimento.\n\nComo a clínica faz essa distinção? Ela separa a rede de visitantes da rede da equipe e configura o firewall para controlar quais conexões podem passar de uma rede para outra. Assim, a paciente consegue abrir o site público, mas não pode se conectar ao sistema interno. Já a funcionária precisa entrar com sua conta, e o próprio sistema verifica quais informações ela pode consultar ou alterar.\n\nA rede controla quais serviços o dispositivo consegue alcançar. O sistema controla o que a pessoa pode fazer dentro deles.\n\nEssa distinção também vale quando duas pessoas usam o mesmo computador em turnos diferentes. A conexão continua partindo da mesma máquina, mas as permissões no portal mudam conforme a conta. Encerrar a sessão anterior é o que permite aplicar os direitos da próxima pessoa."
      },
      {
        "title": "Arquitetura de defesa em profundidade",
        "text": "Defesa em profundidade significa combinar medidas que protegem pontos diferentes do mesmo caminho. Se uma delas falhar, as demais ainda podem limitar o dano.\n\nNa clínica, a segmentação separa visitantes e funcionários. O firewall filtra as conexões entre os ambientes. Por fim, o portal exige uma conta autorizada. Mesmo que um visitante consiga alcançar a página de entrada por engano, ainda precisa comprovar sua identidade e ter as permissões exigidas.\n\nA independência das camadas importa. Se duas portas dependem da mesma chave e alguém a perde, as duas ficam comprometidas. Na clínica, uma regra de rede incorreta não deveria desativar a verificação de identidade no portal."
      },
      {
        "title": "Princípio do menor privilégio e controle de acesso",
        "text": "O princípio do menor privilégio limita cada acesso ao que a tarefa exige. Para registrar uma chegada, a recepcionista precisa consultar a agenda e atualizar o status do atendimento. Ela não precisa, por esse motivo, ler o histórico clínico.\n\nA equipe traduz essa necessidade em duas regras. A rede permite que a estação se conecte ao portal, sem acesso direto ao banco de dados. O portal libera as funções de recepção e restringe as informações clínicas.\n\nHá também uma dimensão de tempo. Uma funcionária que cobre férias pode precisar da agenda de outra unidade por duas semanas. Programar o fim dessa autorização evita que uma tarefa temporária se transforme em privilégio permanente."
      },
      {
        "title": "Os três pilares da segurança da informação",
        "text": "Confidencialidade significa que apenas pessoas autorizadas podem consultar os dados. Integridade significa protegê-los contra alterações indevidas. Disponibilidade significa garantir que estejam acessíveis quando necessários.\n\nSe um paciente vê o exame de outro, a falha é de confidencialidade. Se o resultado muda sem autorização, o problema é de integridade. Se o médico não consegue abrir o exame durante a consulta, a disponibilidade foi afetada. Uma mesma ocorrência pode comprometer mais de um desses pilares.\n\nConsidere uma troca acidental de laudos entre dois pacientes. Cada um recebe um documento que não deveria ver e passa a ter um resultado incorreto associado ao próprio cadastro. A equipe precisa tratar tanto a exposição dos dados quanto a correção dos registros."
      },
      {
        "title": "Mapeamento e validação de fluxos de rede",
        "text": "Um fluxo de rede descreve uma comunicação entre uma origem e um destino. Para documentá-lo, registre quem inicia a conexão, qual serviço recebe o pedido e qual tarefa justifica o acesso.\n\nNa clínica, o computador da recepção consulta o portal, e o portal consulta o banco. São dois fluxos distintos. A equipe valida o desenho ao confirmar que a recepção consegue registrar a chegada e que a rede de visitantes continua sem acesso ao portal interno.\n\nPara conferir o mapa, leia cada seta como uma frase. “A recepção consulta o portal para registrar chegadas” explica uma necessidade. Já “a recepção acessa a rede” deixa em aberto o destino, a função e o limite da permissão."
      }
    ],
    "reviewQuestion": {
      "prompt": "Visitantes precisam de internet, mas não de prontuários. Qual regra adotar?",
      "options": [
        "Acesso a todos os servidores",
        "Somente internet, sem acesso à rede de prontuários",
        "Desligar os registros de conexão"
      ],
      "correct": 1,
      "explanation": "Separar o acesso dos visitantes atende à necessidade sem expor os sistemas internos."
    }
  },
  "rede-quiz": {
    "title": "Teste seus conhecimentos sobre redes"
  },
  "rede-video-m1-demonstracao": {
    "title": "Entendendo o tráfego de rede"
  },
  "rede-text-m1-criterios": {
    "title": "Protocolos, portas e serviços de comunicação",
    "sections": [
      {
        "title": "Resolução de nomes com DNS",
        "text": "Quando você digita o nome de um site, o navegador precisa descobrir para onde enviar o pedido. O Sistema de Nomes de Domínio (DNS) ajuda a localizar o endereço IP correspondente. Se essa consulta falha, o site pode parecer indisponível mesmo com o servidor funcionando.\n\nO navegador e o sistema operacional podem guardar respostas anteriores por um período. Por isso, após a troca do endereço de um serviço, dois computadores podem receber respostas diferentes por algum tempo. A data da mudança ajuda a interpretar a diferença."
      },
      {
        "title": "Protocolos de transporte e portas de serviço",
        "text": "O endereço IP indica o destino na rede. A porta ajuda a identificar qual serviço deve receber a comunicação. O TCP entrega os dados em ordem e retransmite o que se perdeu; o UDP deixa essas garantias a cargo da aplicação quando fazem falta.\n\nPor isso, mencionar apenas a porta é insuficiente. O DNS tradicional usa a porta 53 com UDP e também com TCP. Já o HTTPS pode usar TCP ou, no HTTP/3, QUIC sobre UDP.\n\nPense em uma chamada de voz ao vivo. Um trecho de áudio que chega muito tarde pode já ter perdido a utilidade. Na transferência de um documento, por outro lado, a falta de um trecho pode inutilizar o arquivo. O requisito da aplicação orienta a escolha do transporte."
      },
      {
        "title": "Percurso de uma requisição HTTPS",
        "text": "Ao abrir o portal, o navegador localiza o servidor, estabelece uma conexão protegida e verifica o certificado apresentado para aquele nome. Só então envia o pedido pela conexão HTTPS. Esse canal protege a comunicação, mas a autorização para consultar uma ficha continua sendo responsabilidade do portal.\n\nO certificado ajuda a confirmar que a conexão corresponde ao nome acessado. Se a pessoa digitou um endereço diferente do pretendido, a conexão pode estar protegida até esse outro endereço. Conferir o nome do site continua sendo importante."
      },
      {
        "title": "Interpretação de um registro de conexão",
        "text": "Leia este registro da esquerda para a direita: “10.0.1.12 → 10.0.2.8 · TCP · porta de destino 443 · permitido”. Ele mostra que o firewall autorizou o tráfego da primeira máquina para a segunda. Não informa se a pessoa entrou no portal ou conseguiu consultar um documento. Para descobrir isso, seria preciso consultar os registros da aplicação.\n\nA porta 443 costuma estar associada ao HTTPS, mas o número isolado não identifica o conteúdo transmitido. Ao investigar uma reclamação, relacione o horário da conexão ao horário do erro apresentado pelo portal."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual componente consulta informações associadas a portal.example?",
      "options": [
        "DNS",
        "Firewall de host",
        "Controle de autorização"
      ],
      "correct": 0,
      "explanation": "O DNS resolve o nome; a filtragem e a autorização desempenham outras funções."
    }
  },
  "rede-quiz-m1-criterios": {
    "title": "Identifique conexões e serviços",
    "questions": [
      {
        "prompt": "Qual componente consulta informações associadas a portal.example?",
        "options": [
          "DNS",
          "Firewall de host",
          "Controle de autorização"
        ],
        "correct": 0,
        "explanation": "O DNS resolve o nome; a filtragem e a autorização desempenham outras funções.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Protocolos, portas e serviços de comunicação",
        "studyReference": {
          "unit": "rede-text-m1-criterios",
          "label": "Protocolos, portas e serviços de comunicação"
        }
      },
      {
        "prompt": "Qual campo distingue dois serviços TCP em um mesmo endereço?",
        "options": [
          "Endereço IP de origem",
          "Nome da VLAN",
          "Porta de destino"
        ],
        "correct": 2,
        "explanation": "A porta de destino identifica o ponto de comunicação do serviço no transporte.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Protocolos, portas e serviços de comunicação",
        "studyReference": {
          "unit": "rede-text-m1-criterios",
          "label": "Protocolos, portas e serviços de comunicação"
        }
      },
      {
        "prompt": "Qual característica TCP oferece ao aplicativo?",
        "options": [
          "Entrega ordenada e confiável de bytes enquanto a conexão funciona",
          "Confirmação de que o aplicativo autorizou o usuário",
          "Identificação da finalidade comercial do pacote"
        ],
        "correct": 0,
        "explanation": "O TCP fornece mecanismos de transporte; autorização pertence a outra camada.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Protocolos, portas e serviços de comunicação",
        "studyReference": {
          "unit": "rede-text-m1-criterios",
          "label": "Protocolos, portas e serviços de comunicação"
        }
      },
      {
        "prompt": "Um registro informa destino TCP 443. O que é possível concluir?",
        "options": [
          "O site é legítimo e o usuário tem autorização",
          "A conexão usa essa porta de transporte; o serviço precisa ser confirmado",
          "Todos os dados chegaram ao banco de dados"
        ],
        "correct": 1,
        "explanation": "Uma porta usual é indício, não garantia de conteúdo ou autorização.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Protocolos, portas e serviços de comunicação",
        "studyReference": {
          "unit": "rede-text-m1-criterios",
          "label": "Protocolos, portas e serviços de comunicação"
        }
      },
      {
        "prompt": "O firewall permitiu o fluxo, mas o navegador relata erro de certificado. Onde investigar?",
        "options": [
          "Somente na segmentação de visitantes",
          "Na liberação de todas as portas internas",
          "Na validação TLS e na identidade do servidor"
        ],
        "correct": 2,
        "explanation": "A regra permitiu a conexão; o erro aponta para a etapa de estabelecimento do canal seguro.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Protocolos, portas e serviços de comunicação",
        "studyReference": {
          "unit": "rede-text-m1-criterios",
          "label": "Protocolos, portas e serviços de comunicação"
        }
      }
    ]
  },
  "rede-video-m1-revisao": {
    "title": "Como funciona um firewall"
  },
  "rede-text-m1-revisao": {
    "title": "Segmentação de rede e controle de acesso",
    "sections": [
      {
        "title": "Segmentação por zonas de confiança",
        "text": "Uma zona reúne equipamentos com necessidades semelhantes. Numa escola, os celulares dos visitantes precisam de internet; os computadores da secretaria precisam também do sistema de matrícula. A separação só produz o efeito desejado quando existem regras que controlam o tráfego entre essas zonas.\n\nDois nomes de Wi-Fi diferentes não comprovam que os ambientes estão isolados. Eles podem levar ao mesmo conjunto de recursos. A evidência está no comportamento das conexões e nas políticas que regulam o tráfego entre os grupos."
      },
      {
        "title": "Critérios de permissão entre redes",
        "text": "Uma permissão entre redes começa com uma tarefa. Se a secretaria consulta o portal por HTTPS, a regra deve indicar a rede de origem, o destino e o serviço autorizado. O acesso do portal ao banco exige outra regra, pois quem inicia essa segunda conexão é o servidor da aplicação.\n\nUma forma de descobrir permissões excessivas é perguntar o que deixaria de funcionar se determinada conexão fosse retirada. Se ninguém souber responder, procure o responsável e observe as dependências antes de mudar a regra."
      },
      {
        "title": "Acesso remoto por VPN e limites de autorização",
        "text": "Uma rede privada virtual (VPN) cria um canal protegido entre pontos da rede. Uma professora pode usar esse canal para trabalhar de casa e, ainda assim, ter acesso apenas ao diário das próprias turmas. A VPN protege o trajeto; as permissões continuam limitando o destino e as operações.\n\nTambém é possível que o túnel esteja funcionando e o diário esteja fora do ar. Um diagnóstico útil distingue três resultados: conexão à VPN, comunicação com o portal e autorização para abrir a turma."
      },
      {
        "title": "Validação dos acessos de professores e visitantes",
        "text": "Na Escola Horizonte, a equipe confirma que o professor abre o diário e que um visitante acessa um site público. Depois verifica se o visitante permanece impedido de alcançar o diário interno. O site público serve como comparação: se ele também falhar, a falta de conexão pode estar mascarando o resultado.\n\nA equipe registra quatro dados para cada teste: perfil utilizado, destino, resultado esperado e resultado observado. Quando algum resultado diverge, o registro indica qual parte da política precisa ser revista."
      }
    ],
    "reviewQuestion": {
      "prompt": "Duas VLANs possuem nomes diferentes, mas seus dispositivos se acessam livremente. Qual controle ainda precisa ser revisto?",
      "options": [
        "O certificado do portal",
        "O nome do DNS",
        "As políticas entre os segmentos"
      ],
      "correct": 2,
      "explanation": "VLANs separam domínios, mas políticas entre elas determinam o tráfego autorizado."
    }
  },
  "rede-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de rede",
    "questions": [
      {
        "prompt": "Duas VLANs possuem nomes diferentes, mas seus dispositivos se acessam livremente. Qual controle ainda precisa ser revisto?",
        "options": [
          "O certificado do portal",
          "O nome do DNS",
          "As políticas entre os segmentos"
        ],
        "correct": 2,
        "explanation": "VLANs separam domínios, mas políticas entre elas determinam o tráfego autorizado.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Segmentação de rede e controle de acesso",
        "studyReference": {
          "unit": "rede-text-m1-revisao",
          "label": "Segmentação de rede e controle de acesso"
        }
      },
      {
        "prompt": "Qual fluxo é necessário para um visitante que só navega na internet?",
        "options": [
          "Visitantes → banco de dados e internet",
          "Visitantes → serviços de internet autorizados",
          "Visitantes → administração dos servidores"
        ],
        "correct": 1,
        "explanation": "A regra deve acompanhar a necessidade, sem autorizar recursos internos.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Segmentação de rede e controle de acesso",
        "studyReference": {
          "unit": "rede-text-m1-revisao",
          "label": "Segmentação de rede e controle de acesso"
        }
      },
      {
        "prompt": "Um prestador usa VPN para manutenção por uma semana. Qual configuração é adequada?",
        "options": [
          "Acesso aos segmentos internos por padrão",
          "Grupo administrativo geral até solicitação de revogação",
          "Identidade individual, destino específico e prazo"
        ],
        "correct": 2,
        "explanation": "O túnel não substitui autorização; escopo e prazo reduzem exposição.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Segmentação de rede e controle de acesso",
        "studyReference": {
          "unit": "rede-text-m1-revisao",
          "label": "Segmentação de rede e controle de acesso"
        }
      },
      {
        "prompt": "Que teste confirma melhor uma política de segmentação?",
        "options": [
          "Permitir a tarefa legítima e bloquear uma origem proibida",
          "Verificar somente o ping do gateway",
          "Verificar apenas o nome das VLANs"
        ],
        "correct": 0,
        "explanation": "Testes positivos e negativos avaliam as duas condições da política.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Segmentação de rede e controle de acesso",
        "studyReference": {
          "unit": "rede-text-m1-revisao",
          "label": "Segmentação de rede e controle de acesso"
        }
      },
      {
        "prompt": "Uma estação alcança o banco diretamente, embora use só o portal. O que fazer?",
        "options": [
          "Rever a regra para restringir a conexão ao fluxo necessário",
          "Ampliar a permissão da estação para facilitar testes",
          "Mover o banco para o mesmo grupo de visitantes"
        ],
        "correct": 0,
        "explanation": "A estação não necessita de conexão direta ao banco.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Segmentação de rede e controle de acesso",
        "studyReference": {
          "unit": "rede-text-m1-revisao",
          "label": "Segmentação de rede e controle de acesso"
        }
      }
    ]
  },
  "rede-video-pratica": {
    "title": "Protegendo uma rede corporativa"
  },
  "rede-text-aprofundamento": {
    "title": "Firewalls, VPNs e sistemas de detecção",
    "sections": [
      {
        "title": "Funções do firewall, da segmentação, da VPN e do IDS",
        "text": "A segmentação organiza os ambientes; o firewall decide quais conexões podem atravessá-los; a VPN protege um trajeto remoto; e o sistema de detecção de intrusões (IDS) sinaliza comportamentos que merecem investigação.\n\nQuando uma médica acessa a clínica de casa, essas funções se complementam. Um alerta do IDS indica algo a investigar, mas não significa, por si só, que a conexão foi bloqueada.\n\nUma forma de memorizar a diferença é acompanhar uma única conexão. Ela sai de uma zona, percorre um canal, passa por uma política de acesso e pode ser observada por um sensor. Nenhum desses componentes conhece sozinho toda a história da operação."
      },
      {
        "title": "Critérios de avaliação de regras de firewall",
        "text": "Compare “equipe → qualquer servidor” com “recepção → portal de atendimento → HTTPS”. As duas regras podem fazer a tela abrir. A segunda limita o alcance à tarefa documentada. Ao revisar a configuração, procure também permissões mais amplas que possam anular essa restrição.\n\nImagine que a regra abrangente tenha sido criada para uma mudança de fim de semana. Se ela continuar ativa na segunda-feira, a nova regra específica pode dar uma falsa impressão de restrição. Toda exceção precisa de uma data de revisão."
      },
      {
        "title": "Limites da proteção na camada de rede",
        "text": "O firewall informa “permitido”, mas o portal responde “acesso negado”. Os dois registros podem estar certos. A comunicação chegou ao servidor, que recusou a operação porque a conta não tinha permissão. Nesse caso, ampliar o acesso de rede não resolveria a causa da recusa.\n\nA mensagem exibida também orienta a investigação. Uma resposta do próprio portal indica que houve comunicação com algum componente do serviço. Já um tempo de espera esgotado admite outras causas, como indisponibilidade do servidor ou interrupção do trajeto."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um prestador se conecta por VPN para manter um servidor específico. Qual decisão respeita essa finalidade?",
      "options": [
        "Permitir somente os destinos e serviços aprovados, pelo período necessário",
        "Conceder administração de toda a rede porque a conexão é protegida",
        "Desativar a autorização nos aplicativos durante a manutenção",
        "Manter o acesso permanente para evitar novos pedidos"
      ],
      "correct": 0,
      "explanation": "A VPN protege a comunicação conforme sua configuração, mas não define sozinha o que o prestador pode acessar. Escopo e duração continuam necessários."
    }
  },
  "rede-text-exemplos": {
    "title": "Configuração de fluxos de comunicação",
    "sections": [
      {
        "title": "Fluxos entre visitantes, recepção e prontuários",
        "text": "Na Clínica Aurora, visitantes consultam horários no site público, a recepção registra chegadas e a equipe clínica consulta prontuários. O mapa de comunicação precisa distinguir essas três tarefas. Se duas funções usam o mesmo portal, cabe à aplicação separar o que cada perfil pode visualizar.\n\nPara conferir a divisão de responsabilidades, acompanhe uma consulta desde o agendamento até o atendimento. O visitante precisa ver horários livres, a recepção precisa confirmar presença e a médica precisa consultar informações clínicas. Exibir o prontuário nas três telas seria uma exposição desnecessária."
      },
      {
        "title": "Dependências de impressão na Clínica Aurora",
        "text": "Depois de uma mudança, o portal abre, mas a recepção não consegue imprimir etiquetas. O mapa registrava a comunicação com o portal e omitia a fila de impressão. A equipe confirma qual servidor atende a recepção, autoriza esse fluxo específico e testa a emissão de uma etiqueta de demonstração.\n\nHá uma diferença entre imprimir uma página de teste e concluir o atendimento. A primeira confirma parte da comunicação com a impressora. A segunda também verifica se o portal consegue gerar a etiqueta correta e encaminhá-la para a fila certa."
      },
      {
        "title": "Testes de conectividade e bloqueio",
        "text": "Um teste positivo confirma que uma tarefa legítima funciona. Um teste negativo confirma que uma ação proibida é recusada pelo controle esperado. Na clínica, a equipe verifica tanto a emissão da etiqueta quanto o bloqueio do acesso de visitantes ao serviço de impressão. Os registros ajudam a distinguir bloqueio intencional de falha técnica.\n\nQuando o resultado esperado é uma recusa, registre onde ela ocorreu. Uma mensagem de senha incorreta demonstra que o serviço respondeu. Ela não comprova que o firewall impediu a comunicação com aquele serviço."
      }
    ],
    "reviewQuestion": {
      "prompt": "Na Clínica Aurora, a recepção usa um aplicativo por HTTPS. O banco de dados é acessado pelo servidor do aplicativo. Qual permissão atende à tarefa da recepção?",
      "options": [
        "Recepção → todos os servidores, em qualquer porta",
        "Recepção → aplicativo por HTTPS, sem acesso direto ao banco",
        "Recepção → banco de dados, mesmo sem necessidade",
        "Visitantes → aplicativo, para facilitar o suporte"
      ],
      "correct": 1,
      "explanation": "A permissão acompanha a tarefa descrita: consultar o aplicativo por HTTPS. A conexão direta ao banco e os outros acessos não são necessários."
    }
  },
  "rede-quiz-aplicacao": {
    "title": "Análise de cenários de segurança de rede"
  },
  "rede-video-m2-demonstracao": {
    "title": "Investigando conexões suspeitas"
  },
  "rede-text-m2-criterios": {
    "title": "Planejamento de regras de firewall",
    "sections": [
      {
        "title": "Matriz de origem, destino e serviço",
        "text": "Uma matriz de comunicação organiza os fluxos em linhas. Uma linha da clínica poderia indicar “recepção → portal → TCP 443 → permitir”, seguida da finalidade e do responsável. O banco de dados fica em outra linha, com o portal como origem. Essa diferença evita confundir o usuário da informação com o serviço que a consulta.\n\nUma boa matriz também indica a direção da iniciativa. Se o portal consulta um serviço de agenda, isso não significa que o serviço de agenda precise iniciar qualquer operação no portal. Analise os dois sentidos de acordo com a tarefa."
      },
      {
        "title": "Precedência das regras de firewall",
        "text": "Em um firewall que aplica a primeira regra correspondente, uma permissão geral antes de uma restrição específica pode tornar a restrição inútil. Se a primeira regra já aceita qualquer destino, a seguinte nem chega a ser avaliada. Confira o modelo de decisão do equipamento antes de interpretar a ordem das regras.\n\nNa leitura de uma política, procure primeiro as condições que se sobrepõem. Duas regras podem mencionar o mesmo destino, mas tratar grupos ou horários diferentes. Entender essa interseção evita concluir que uma delas é redundante apenas pela aparência."
      },
      {
        "title": "Planejamento e reversão de mudanças",
        "text": "Uma mudança controlada precisa de um resultado esperado e de uma condição para voltar atrás. Se a nova política interromper o atendimento, quem pode restaurar a configuração anterior? A equipe resolve essa dúvida antes da janela de manutenção, registra a versão anterior e combina quais tarefas serão verificadas.\n\nDefina como medir a recuperação depois de uma reversão. Uma configuração restaurada ainda precisa permitir o uso do sistema. Na clínica, a referência poderia ser abrir a agenda e registrar uma chegada fictícia sem erro."
      },
      {
        "title": "Diagnóstico de interrupções de acesso",
        "text": "A recepção perdeu o acesso ao portal e o registro mostra uma conexão negada para 10.0.2.8 na porta 443. Antes de mudar a regra, confira se esse ainda é o endereço do portal e se a estação pertence ao grupo previsto. Um endereço desatualizado e uma estação mal classificada exigem correções diferentes.\n\nO alcance da falha também é uma pista. Se apenas uma recepção perdeu o acesso, compare o que mudou naquela unidade. Se todas as unidades pararam juntas, investigue os componentes que elas compartilham."
      },
      {
        "title": "Registro e revisão das regras autorizadas",
        "text": "Cada regra precisa de uma justificativa que continue válida depois da instalação. Uma exceção para manutenção deve indicar quando termina e quem confirma sua retirada. Na revisão seguinte, o responsável compara a regra com a necessidade atual do serviço e documenta a decisão de mantê-la ou removê-la.\n\nUma revisão útil deixa um histórico curto: quem solicitou, quem aprovou, o que mudou e como o resultado foi conferido. Esse histórico evita que a equipe precise reconstruir o motivo da configuração a cada troca de turno."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual coluna explica por que o tráfego deve ser autorizado?",
      "options": [
        "Justificativa",
        "Número da linha",
        "Cor da zona"
      ],
      "correct": 0,
      "explanation": "A justificativa relaciona a permissão à necessidade operacional."
    }
  },
  "rede-quiz-m2-criterios": {
    "title": "Tome decisões sobre o tráfego de rede",
    "questions": [
      {
        "prompt": "Qual coluna explica por que o tráfego deve ser autorizado?",
        "options": [
          "Justificativa",
          "Número da linha",
          "Cor da zona"
        ],
        "correct": 0,
        "explanation": "A justificativa relaciona a permissão à necessidade operacional.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Qual destino é apropriado para a recepção no cenário?",
        "options": [
          "Banco TCP 5432 diretamente",
          "Aplicativo de prontuários por HTTPS",
          "Todos os servidores internos"
        ],
        "correct": 1,
        "explanation": "A recepção usa o aplicativo; o banco é uma dependência do servidor.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Na política de primeira correspondência, uma permissão ampla precede um bloqueio específico. Qual é o efeito?",
        "options": [
          "O bloqueio sempre prevalece",
          "A permissão pode tornar o bloqueio ineficaz",
          "As duas regras necessariamente se anulam"
        ],
        "correct": 1,
        "explanation": "Nesse modelo a primeira correspondência decide.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Como corrigir a regra de visitantes?",
        "options": [
          "Aumentar o tempo de sessão dos visitantes",
          "Substituir a autorização ampla por fluxos aprovados",
          "Adicionar outra autorização geral depois do bloqueio"
        ],
        "correct": 1,
        "explanation": "Uma lista de fluxos específicos reduz a exposição.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Qual informação ajuda a reverter uma alteração com falha?",
        "options": [
          "Configuração anterior e procedimento de restauração",
          "A quantidade de usuários conectados",
          "Somente o endereço do portal"
        ],
        "correct": 0,
        "explanation": "O plano de reversão depende de uma referência recuperável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Qual sequência é adequada antes de mudar o firewall?",
        "options": [
          "Mapear, aprovar, testar e preparar reversão",
          "Publicar, ampliar, aprovar e documentar",
          "Bloquear, apagar registros e testar"
        ],
        "correct": 0,
        "explanation": "O planejamento reduz interrupções e fornece critérios de controle.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "O registro nega o HTTPS da recepção. Qual ação inicial?",
        "options": [
          "Desativar a VPN da administração",
          "Liberar tráfego de qualquer origem",
          "Conferir o fluxo esperado e a regra correspondente"
        ],
        "correct": 2,
        "explanation": "A comparação com a matriz identifica o ajuste necessário.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "O fluxo foi permitido, mas ainda não funciona. O que investigar?",
        "options": [
          "Somente a prioridade de uma regra de negação",
          "Dependências e saúde do serviço",
          "Substituir todos os controles de acesso"
        ],
        "correct": 1,
        "explanation": "DNS, TLS e aplicação podem falhar mesmo com passagem liberada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Como tratar uma autorização de manutenção de sete dias?",
        "options": [
          "Prazo, responsável e revogação ou expiração",
          "Transformá-la em regra permanente",
          "Retirar sua identificação de mudança"
        ],
        "correct": 0,
        "explanation": "A exceção precisa terminar quando a necessidade acaba.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      },
      {
        "prompt": "Qual evidência demonstra eficácia da nova regra?",
        "options": [
          "Resultado de testes permitidos e proibidos e registros",
          "A equipe recebeu o comunicado de mudança",
          "A regra aparece na interface"
        ],
        "correct": 0,
        "explanation": "A proteção se verifica por comportamento observado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de regras de firewall",
        "studyReference": {
          "unit": "rede-text-m2-criterios",
          "label": "Planejamento de regras de firewall"
        }
      }
    ]
  },
  "rede-video-m2-revisao": {
    "title": "Validando a proteção de uma rede"
  },
  "rede-text-m2-revisao": {
    "title": "Monitoramento e revisão de regras",
    "sections": [
      {
        "title": "Interpretação da telemetria de rede",
        "text": "Telemetria é o conjunto de informações que os sistemas produzem sobre o próprio funcionamento. O firewall registra a decisão sobre uma conexão, enquanto o portal registra a operação solicitada. Comparar horários e identificadores permite relacionar as duas informações sem atribuir ao firewall uma conclusão que ele não registrou.\n\nAntes de juntar duas linhas de registro, confirme a unidade de tempo e o fuso. Uma ocorrência registrada em UTC pode parecer posterior a outra anotada no horário de Fortaleza, mesmo que as duas tenham acontecido no mesmo instante."
      },
      {
        "title": "Padrões de tráfego e desvios",
        "text": "Um aumento de tráfego às duas da manhã pode ser normal durante uma cópia de segurança. Para interpretar o desvio, compare horário, origem, destino e volume com execuções anteriores. O mesmo volume enviado por outro equipamento para um destino desconhecido merece uma avaliação diferente.\n\nO padrão esperado também muda com o calendário. Um sistema escolar pode receber muito mais acessos na semana de matrículas. Comparar essa semana com outro período de matrículas pode ser mais informativo que compará-la com as férias."
      },
      {
        "title": "Lacunas na coleta de registros",
        "text": "Um painel sem alertas pode indicar uma rotina tranquila ou uma coleta interrompida. Confira quando cada fonte enviou o último registro e se os relógios estão sincronizados. Se uma fonte ficou horas sem transmitir, registre esse intervalo como uma lacuna na observação.\n\nUma medida simples é acompanhar o intervalo desde a última mensagem de cada fonte. Dez minutos de silêncio têm significados diferentes para um equipamento que transmite a cada minuto e para outro que envia um resumo por hora."
      },
      {
        "title": "Clínica Aurora: backup noturno ou acesso indevido?",
        "text": "A Clínica Aurora observa dois eventos às 2h: o servidor de cópias movimenta muitos dados e um dispositivo da rede de visitantes tenta alcançar a administração. A rotina programada pode explicar o primeiro evento. Para esclarecer o segundo, a equipe verifica a decisão do firewall e procura sinais de acesso efetivo no serviço.\n\nMesmo que o acesso da rede de visitantes tenha sido recusado, o registro ainda merece contexto. A equipe verifica se houve erro de configuração ou uso de um endereço antigo antes de concluir que existiu uma tentativa intencional de acesso."
      },
      {
        "title": "Revisão contínua da política de rede",
        "text": "Quando a clínica substitui o portal, as regras antigas podem continuar autorizando um servidor que já perdeu sua função. A revisão compara o inventário atual com os fluxos autorizados, identifica quem ainda depende de cada regra e registra os testes feitos após a mudança.\n\nAo final da revisão, compare o mapa atualizado com o funcionamento observado. Se o novo portal depende de um serviço que não aparece no desenho, inclua essa dependência agora. O próximo diagnóstico começará com uma referência mais confiável."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual campo permite saber qual serviço de transporte foi solicitado?",
      "options": [
        "Volume total do dia",
        "Porta de destino e protocolo",
        "Nome do operador do SOC"
      ],
      "correct": 1,
      "explanation": "A identificação do fluxo inclui protocolo e porta."
    }
  },
  "rede-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança de rede",
    "questions": [
      {
        "prompt": "Qual campo permite saber qual serviço de transporte foi solicitado?",
        "options": [
          "Volume total do dia",
          "Porta de destino e protocolo",
          "Nome do operador do SOC"
        ],
        "correct": 1,
        "explanation": "A identificação do fluxo inclui protocolo e porta.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Tráfego cifrado impede ler o conteúdo. Qual conclusão é adequada?",
        "options": [
          "A comunicação é necessariamente segura",
          "Metadados podem apoiar análise, mas não comprovam conteúdo",
          "Nenhum registro pode ser útil"
        ],
        "correct": 1,
        "explanation": "A criptografia limita a inspeção, mas direção, volume e contexto ainda ajudam.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Há um pico durante backup aprovado. O que verificar?",
        "options": [
          "Somente o horário",
          "Que todos os alertas da rede sejam encerrados",
          "Origem, destino, horário e volume em relação ao backup"
        ],
        "correct": 2,
        "explanation": "A correspondência dos atributos sustenta a hipótese de rotina.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Um alerta administrativo coincide com o backup. Como tratar?",
        "options": [
          "Bloquear todos os backups",
          "Investigar separadamente a autorização administrativa",
          "Classificar como parte do backup sem análise"
        ],
        "correct": 1,
        "explanation": "Coincidência temporal não prova que os eventos têm a mesma causa.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Uma fonte deixou de enviar registros. Qual medida é prioritária?",
        "options": [
          "Remover a fonte do inventário",
          "Verificar coleta, conectividade e configuração",
          "Assumir redução das ameaças"
        ],
        "correct": 1,
        "explanation": "Perda de telemetria cria lacuna de visibilidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Por que padronizar horários dos registros?",
        "options": [
          "Para correlacionar eventos de diferentes origens",
          "Para impedir conexões não autorizadas",
          "Para substituir a validação de identidade"
        ],
        "correct": 0,
        "explanation": "Referências temporais consistentes ajudam a reconstruir sequências.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "No caso Aurora, qual mudança preserva a operação?",
        "options": [
          "Manter backup aprovado e restringir administração de visitantes",
          "Desativar todas as comunicações externas",
          "Permitir administração de visitantes somente à noite"
        ],
        "correct": 0,
        "explanation": "A política precisa tratar a violação específica sem interromper rotina legítima.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Qual evidência deve ser preservada?",
        "options": [
          "Registros originais, horários e decisões de investigação",
          "Apenas a tela do alerta sem contexto",
          "Somente a conclusão do analista"
        ],
        "correct": 0,
        "explanation": "Evidências permitem verificar e reconstruir a análise.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Qual decisão cabe a uma regra sem finalidade atual?",
        "options": [
          "Mantê-la para toda eventualidade",
          "Ampliar a regra para compensar a falta de uso",
          "Revisar com responsável e remover de forma controlada"
        ],
        "correct": 2,
        "explanation": "Permissões sem justificativa devem ser reavaliadas com testes.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      },
      {
        "prompt": "Qual indicador é mais adequado para acompanhar visibilidade?",
        "options": [
          "Quantidade de contas administrativas",
          "Proporção de fontes esperadas que enviam registros",
          "Quantidade de portas liberadas"
        ],
        "correct": 1,
        "explanation": "Cobertura indica se os ativos relevantes estão sendo observados.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e revisão de regras",
        "studyReference": {
          "unit": "rede-text-m2-revisao",
          "label": "Monitoramento e revisão de regras"
        }
      }
    ]
  },
  "nuvem-video": {
    "title": "Introdução à segurança na nuvem"
  },
  "nuvem-text": {
    "title": "Fundamentos da proteção de serviços em nuvem",
    "sections": [
      {
        "title": "Introdução à segurança na nuvem",
        "text": "Na computação em nuvem, a organização usa recursos de um provedor para armazenar dados ou executar serviços. Proteger esses recursos envolve decidir quem pode acessá-los, quais ações cada pessoa pode realizar e como recuperar informações perdidas.\n\nUma professora salva a lista de presença na nuvem. Se qualquer pessoa com o link puder abrir o arquivo, encaminhar a mensagem basta para ampliar o público. Restringir a leitura às contas da coordenação evita que o link, sozinho, dê acesso à lista.\n\nHá uma diferença entre enviar um convite para uma conta e distribuir um link aberto. No primeiro caso, o serviço pode exigir que a pessoa comprove sua identidade. No segundo, quem receber uma cópia do endereço também poderá consultar o documento enquanto o link continuar válido."
      },
      {
        "title": "Responsabilidade compartilhada entre cliente e provedor",
        "text": "A responsabilidade compartilhada define quais tarefas cabem ao provedor e quais continuam com o cliente. Num editor on-line, o fornecedor mantém o aplicativo, enquanto a escola administra usuários e compartilhamentos. Se contratar uma máquina virtual, a escola normalmente também assume a manutenção do sistema operacional instalado.\n\nUma pergunta útil para a escola é quem resolve cada tipo de problema. A indisponibilidade da infraestrutura pode exigir suporte do provedor, enquanto corrigir um compartilhamento indevido costuma depender de quem administra os arquivos."
      },
      {
        "title": "Permissões de leitura, edição e administração",
        "text": "Ler, editar e administrar são permissões distintas. A coordenação pode precisar consultar uma turma, a professora pode registrar presenças e a secretaria pode incluir novos docentes. Separar essas ações evita que alguém autorizado apenas a consultar a lista também consiga mudar quem tem acesso a ela.\n\nA escolha depende do trabalho, não do cargo mais alto. Uma diretora que apenas acompanha resultados pode precisar de menos permissões na planilha que a professora responsável por registrar a frequência."
      },
      {
        "title": "Disponibilidade do serviço e recuperação de dados",
        "text": "Disponibilidade indica se o serviço está acessível. Recuperação é a capacidade de restabelecer os dados e as operações após uma perda. Se uma planilha foi sobrescrita, o serviço pode continuar funcionando perfeitamente. O que a escola precisa é localizar a versão correta e preservar as alterações legítimas posteriores.\n\nImagine que a turma preencheu dez linhas novas depois da última cópia. Substituir o arquivo atual pela cópia recupera a parte perdida, mas também pode apagar essas linhas. Compare as versões antes de escolher como combinar os registros."
      },
      {
        "title": "Rastreabilidade de alterações em arquivos",
        "text": "O histórico de versões mostra como o documento mudou. Já o registro de auditoria pode indicar quem o compartilhou e quando. Para investigar uma exposição, a escola precisa saber quais eventos o serviço registra: recuperar o arquivo de ontem não explica, por si só, quem recebeu o link.\n\nUm evento de compartilhamento confirma que uma autorização foi concedida. Para saber se o arquivo chegou a ser consultado, procure registros de leitura, quando disponíveis. Sem essa informação, diferencie acesso possível de acesso comprovado."
      }
    ],
    "reviewQuestion": {
      "prompt": "Quatro analistas precisam consultar relatórios internos. Como compartilhar?",
      "options": [
        "Link aberto na internet",
        "Permissão de edição para qualquer pessoa",
        "Acesso autenticado para o grupo de analistas"
      ],
      "correct": 2,
      "explanation": "O grupo limita o acesso às pessoas que precisam dos relatórios e facilita a revisão das permissões."
    }
  },
  "nuvem-quiz": {
    "title": "Teste seus conhecimentos sobre nuvem"
  },
  "nuvem-video-m1-demonstracao": {
    "title": "Entendendo a responsabilidade compartilhada"
  },
  "nuvem-text-m1-criterios": {
    "title": "Identidades, permissões e armazenamento",
    "sections": [
      {
        "title": "Identidades de usuários e serviços",
        "text": "Uma identidade permite atribuir uma ação a uma pessoa ou a um serviço. O programa que gera relatórios deve usar uma identidade própria, com acesso aos dados necessários. Se usar a conta pessoal de uma funcionária, o processamento poderá parar quando ela sair da equipe.\n\nUma rotina automática pode precisar trabalhar quando ninguém está conectado. Vincular sua identidade a um responsável facilita descobrir quem deve autorizar mudanças quando o relatório passar a incluir novas informações."
      },
      {
        "title": "Permissões em repositórios de dados",
        "text": "Em um repositório de arquivos, a permissão para consultar um relatório não precisa incluir a exclusão da pasta. Revise as ações concedidas diretamente e as herdadas dos grupos. O que importa é o conjunto de operações que cada pessoa consegue realizar no fim dessa combinação.\n\nConsidere um grupo de edição com acesso a toda uma pasta. Enviar a um membro um convite individual de leitura não garante que os direitos de edição herdados do grupo tenham desaparecido."
      },
      {
        "title": "Proteção de segredos de aplicações",
        "text": "Aplicações usam credenciais, como chaves e tokens, para acessar outros serviços. Guardar esses segredos no código pode expô-los a quem consulta o projeto. Um serviço de gestão de segredos permite restringir a leitura e substituir uma credencial sem precisar redistribuí-la manualmente a toda a equipe.\n\nPense na troca de uma chave usada por três aplicações. Se apenas duas receberem a nova credencial, a terceira poderá parar. Um inventário de dependências ajuda a organizar a substituição e confirmar o retorno de cada serviço."
      },
      {
        "title": "Divisão de responsabilidades por serviço",
        "text": "A divisão de tarefas varia conforme o serviço contratado. Antes de confiar a recuperação de arquivos ao provedor, confirme se o contrato prevê versões anteriores, por quanto tempo elas ficam disponíveis e quem pode restaurá-las. Se faltar alguma dessas condições, a organização precisa planejar uma alternativa.\n\nDocumente também os limites de suporte. Uma equipe pode conseguir restaurar a pasta inteira, mas não uma versão específica de uma planilha. Essa diferença muda o procedimento diante de uma exclusão acidental."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma aplicação precisa ler apenas um repositório. Qual política escolher?",
      "options": [
        "Administração da conta inteira",
        "Leitura no repositório necessário",
        "Edição de todos os repositórios"
      ],
      "correct": 1,
      "explanation": "O privilégio corresponde à ação e ao recurso exigidos."
    }
  },
  "nuvem-quiz-m1-criterios": {
    "title": "Identifique responsabilidades e riscos",
    "questions": [
      {
        "prompt": "Uma aplicação precisa ler apenas um repositório. Qual política escolher?",
        "options": [
          "Administração da conta inteira",
          "Leitura no repositório necessário",
          "Edição de todos os repositórios"
        ],
        "correct": 1,
        "explanation": "O privilégio corresponde à ação e ao recurso exigidos.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identidades, permissões e armazenamento",
        "studyReference": {
          "unit": "nuvem-text-m1-criterios",
          "label": "Identidades, permissões e armazenamento"
        }
      },
      {
        "prompt": "Qual característica melhora a segurança de uma identidade de aplicação?",
        "options": [
          "Chave permanente presente no código cliente",
          "Senha pessoal de um administrador",
          "Credenciais temporárias e função específica"
        ],
        "correct": 2,
        "explanation": "Credenciais de curta duração e escopo limitado reduzem exposição.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identidades, permissões e armazenamento",
        "studyReference": {
          "unit": "nuvem-text-m1-criterios",
          "label": "Identidades, permissões e armazenamento"
        }
      },
      {
        "prompt": "Um arquivo pode ser aberto sem autenticação por um link. O que revisar?",
        "options": [
          "A região física do provedor",
          "Somente seu tamanho",
          "Políticas de compartilhamento e acesso público"
        ],
        "correct": 2,
        "explanation": "O compartilhamento pode expor o arquivo independentemente de seu nome.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identidades, permissões e armazenamento",
        "studyReference": {
          "unit": "nuvem-text-m1-criterios",
          "label": "Identidades, permissões e armazenamento"
        }
      },
      {
        "prompt": "Uma chave foi enviada ao navegador. Qual resposta é adequada?",
        "options": [
          "Revogar a chave exposta e transferir o uso para serviço autorizado",
          "Alterar o nome da variável",
          "Ocultar o link que contém o código"
        ],
        "correct": 0,
        "explanation": "O segredo já pode ter sido copiado; ocultar sua exibição não revoga acesso.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identidades, permissões e armazenamento",
        "studyReference": {
          "unit": "nuvem-text-m1-criterios",
          "label": "Identidades, permissões e armazenamento"
        }
      },
      {
        "prompt": "Em um SaaS, quem normalmente administra os acessos dos funcionários da empresa?",
        "options": [
          "A equipe de manutenção física do datacenter",
          "A organização cliente, conforme os controles do serviço",
          "Somente o fabricante do navegador"
        ],
        "correct": 1,
        "explanation": "O uso de um serviço gerenciado não elimina as decisões de acesso do cliente.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identidades, permissões e armazenamento",
        "studyReference": {
          "unit": "nuvem-text-m1-criterios",
          "label": "Identidades, permissões e armazenamento"
        }
      }
    ]
  },
  "nuvem-video-m1-revisao": {
    "title": "Como proteger recursos na nuvem"
  },
  "nuvem-text-m1-revisao": {
    "title": "Criptografia, registros e cópias de segurança",
    "sections": [
      {
        "title": "Criptografia em trânsito e em repouso",
        "text": "A criptografia em trânsito protege a comunicação enquanto um arquivo é enviado. Em repouso, protege sua representação no armazenamento. Se o serviço autorizar uma pessoa a abrir o documento, poderá entregar a ela uma cópia legível. Por isso, proteger os dados também exige revisar as permissões.\n\nUma forma de visualizar os dois estados é acompanhar uma foto. Ela está em trânsito durante o envio e em repouso quando fica gravada. Se alguém autorizado a baixa para outro aparelho, essa nova cópia também precisa de proteção."
      },
      {
        "title": "Gestão de chaves e registros de uso",
        "text": "As chaves permitem que serviços autorizados usem os dados protegidos. Se uma equipe perder o acesso à chave necessária, uma cópia íntegra poderá ficar inutilizável. Defina responsáveis pela gestão das chaves e acompanhe os registros de uso para investigar operações inesperadas.\n\nSepare quem administra as chaves de quem usa os dados quando a tarefa comportar essa divisão. Uma pessoa responsável por manter o serviço de proteção não precisa, por esse motivo, consultar o conteúdo de todos os documentos."
      },
      {
        "title": "Verificação da integridade das cópias",
        "text": "Uma cópia útil precisa estar acessível, íntegra e suficientemente atualizada. Para avaliar essas condições, restaure uma amostra em local separado, abra os arquivos e compare o resultado com uma referência conhecida. Um aviso de cópia concluída confirma apenas uma parte desse processo.\n\nPara um relatório mensal, a amostra pode incluir o total consolidado e algumas linhas conhecidas. Um arquivo que abre normalmente ainda pode estar incompleto ou pertencer ao período errado."
      },
      {
        "title": "Escola Horizonte: recuperação de uma pasta excluída",
        "text": "Na Escola Horizonte, alguém exclui uma pasta de relatórios. A equipe localiza uma versão anterior à exclusão e a recupera em outra pasta. Antes de devolvê-la à coordenação, confere as datas, identifica arquivos mais recentes que precisam ser recuperados separadamente e revisa os destinatários.\n\nSe a exclusão aconteceu na terça-feira às 11h, uma cópia das 8h pode recuperar a pasta sem incluir o trabalho da manhã. A coordenação precisa identificar esse intervalo antes de comunicar que todos os relatórios voltaram."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma pessoa autorizada lê um arquivo criptografado em repouso. Que controle ainda importa?",
      "options": [
        "Autorização da identidade",
        "Desativação dos registros",
        "Somente criptografia de disco"
      ],
      "correct": 0,
      "explanation": "A criptografia em repouso não impede leitura por identidades autorizadas."
    }
  },
  "nuvem-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de nuvem",
    "questions": [
      {
        "prompt": "Uma pessoa autorizada lê um arquivo criptografado em repouso. Que controle ainda importa?",
        "options": [
          "Autorização da identidade",
          "Desativação dos registros",
          "Somente criptografia de disco"
        ],
        "correct": 0,
        "explanation": "A criptografia em repouso não impede leitura por identidades autorizadas.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Criptografia, registros e cópias de segurança",
        "studyReference": {
          "unit": "nuvem-text-m1-revisao",
          "label": "Criptografia, registros e cópias de segurança"
        }
      },
      {
        "prompt": "O console mostra que o backup finalizou. O que comprova sua utilidade?",
        "options": [
          "O volume reservado no armazenamento",
          "Uma restauração testada com dados válidos",
          "A mensagem de sucesso exibida pelo console"
        ],
        "correct": 1,
        "explanation": "O teste verifica se os dados podem realmente ser recuperados.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Criptografia, registros e cópias de segurança",
        "studyReference": {
          "unit": "nuvem-text-m1-revisao",
          "label": "Criptografia, registros e cópias de segurança"
        }
      },
      {
        "prompt": "Qual dado é útil para investigar uma alteração de política?",
        "options": [
          "Somente nome de exibição da conta",
          "Identidade, ação, recurso e horário registrados",
          "Quantidade de objetos antigos"
        ],
        "correct": 1,
        "explanation": "Esses campos permitem correlacionar a alteração com uma identidade e recurso.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Criptografia, registros e cópias de segurança",
        "studyReference": {
          "unit": "nuvem-text-m1-revisao",
          "label": "Criptografia, registros e cópias de segurança"
        }
      },
      {
        "prompt": "A mesma conta pode apagar o ambiente e todos os backups. Qual risco existe?",
        "options": [
          "Um comprometimento pode afetar a produção e sua recuperação",
          "O TLS deixa de funcionar",
          "O armazenamento passa automaticamente a público"
        ],
        "correct": 0,
        "explanation": "A concentração de privilégios compromete a independência da recuperação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Criptografia, registros e cópias de segurança",
        "studyReference": {
          "unit": "nuvem-text-m1-revisao",
          "label": "Criptografia, registros e cópias de segurança"
        }
      },
      {
        "prompt": "Que medida responde à exclusão acidental de relatórios?",
        "options": [
          "Aumentar apenas a disponibilidade do provedor",
          "Restaurar uma versão ou cópia validada",
          "Conceder edição a todos os analistas"
        ],
        "correct": 1,
        "explanation": "Recuperação exige uma versão recuperável dos dados.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Criptografia, registros e cópias de segurança",
        "studyReference": {
          "unit": "nuvem-text-m1-revisao",
          "label": "Criptografia, registros e cópias de segurança"
        }
      }
    ]
  },
  "nuvem-video-pratica": {
    "title": "Protegendo um ambiente em nuvem"
  },
  "nuvem-text-aprofundamento": {
    "title": "Modelos de serviço e exposição de recursos",
    "sections": [
      {
        "title": "Divisão de tarefas em IaaS, PaaS e SaaS",
        "text": "Na infraestrutura como serviço (IaaS), o cliente costuma administrar o sistema operacional. Na plataforma como serviço (PaaS), o provedor assume mais componentes de execução. No software como serviço (SaaS), o cliente usa uma aplicação pronta.\n\nEm todos os modelos, vale fazer a mesma pergunta: quem administra as contas e decide quais dados serão compartilhados? A resposta depende das funções contratadas e da configuração adotada.\n\nUma mesma escola pode usar os três modelos: uma máquina virtual para um sistema antigo, uma plataforma gerenciada para o portal e um aplicativo pronto para reuniões. A matriz de responsabilidades muda de um serviço para outro."
      },
      {
        "title": "Alcance de rede e autorização de identidade",
        "text": "Alcançar um serviço pela rede e ter autorização para ler um arquivo são condições diferentes. Um portal aberto à internet pode exigir uma conta autorizada. Já uma pasta interna pode estar visível a funcionários de setores que não precisam dela. A revisão deve avaliar as duas condições separadamente.\n\nNa prática, um erro de conexão pede uma investigação diferente de uma recusa de permissão. Identificar em qual ponto o pedido parou ajuda a encaminhar a questão à equipe responsável."
      },
      {
        "title": "Exposição de dados em cópias e exportações",
        "text": "Ao exportar uma planilha restrita para outra pasta, a equipe cria uma cópia que pode seguir permissões diferentes das originais. Revogar o primeiro link talvez não afete a exportação. Acompanhe o caminho do arquivo até o destino em que as pessoas efetivamente o utilizam.\n\nUma exportação também perde parte do vínculo com o original. Se a coordenação corrigir uma informação na planilha principal, um arquivo enviado anteriormente por e-mail pode continuar mostrando a versão incorreta."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um grupo só consulta relatórios. Que conjunto de permissões atende à tarefa?",
      "options": [
        "Leitura e administração das políticas",
        "Leitura dos relatórios autorizados",
        "Escrita e exclusão de todos os arquivos"
      ],
      "correct": 1,
      "explanation": "Leitura atende à consulta; alterar políticas ou excluir documentos amplia o alcance sem necessidade."
    }
  },
  "nuvem-text-exemplos": {
    "title": "Compartilhamento seguro e recuperação de dados",
    "sections": [
      {
        "title": "Compartilhamento de relatórios por função",
        "text": "Para distribuir relatórios mensais, a equipe identifica quem consulta, quem atualiza e quem administra o compartilhamento. Cada função recebe as permissões correspondentes. Se um analista mudar de setor, a revisão do grupo ajuda a ajustar o acesso sem alterar cada documento separadamente.\n\nConsidere o caso de uma pessoa que prepara o relatório e outra que o aprova. Manter o documento em edição até a aprovação evita que leitores recebam uma versão incompleta e reduz a necessidade de distribuir várias cópias."
      },
      {
        "title": "Permissões individuais após a saída de um prestador",
        "text": "Um prestador deixa o grupo do projeto e continua abrindo os relatórios. A equipe encontra uma autorização concedida diretamente à conta dele. Retirar o vínculo com o grupo resolveu apenas uma das formas de acesso. A confirmação final deve considerar também os compartilhamentos individuais.\n\nAlém da conta pessoal, confira integrações vinculadas ao projeto. Uma rotina automática criada pelo prestador pode continuar consultando documentos mesmo depois que o acesso individual dele termina."
      },
      {
        "title": "Validação de dados e acessos após a restauração",
        "text": "Uma restauração exige duas verificações: os arquivos voltaram completos e continuam disponíveis apenas para as pessoas certas? Compare registros e versões com a cópia escolhida. Em seguida, valide as permissões no destino antes de liberar a pasta para uso cotidiano.\n\nUma pasta temporária pode herdar a política do local em que foi criada. Antes de mover o conteúdo de volta, compare quem consegue abrir a cópia com quem tinha autorização para abrir o original."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um projeto terminou, mas o armazenamento ainda aceita prestadores. Qual providência encerra a exposição?",
      "options": [
        "Remover vínculos sem finalidade e testar o acesso da equipe interna",
        "Excluir todos os relatórios sem consulta",
        "Manter as permissões até ocorrer um incidente"
      ],
      "correct": 0,
      "explanation": "O ciclo de vida do projeto inclui encerrar acessos. O teste evita retirar também permissões ainda necessárias."
    }
  },
  "nuvem-quiz-aplicacao": {
    "title": "Análise de cenários de segurança em nuvem"
  },
  "nuvem-video-m2-demonstracao": {
    "title": "Investigando configurações incorretas"
  },
  "nuvem-text-m2-criterios": {
    "title": "Planejamento de acessos e proteção de dados",
    "sections": [
      {
        "title": "Inventário e classificação de dados",
        "text": "O inventário responde onde os dados estão e quem cuida deles. A classificação indica o nível de proteção necessário. No projeto Atlas, um catálogo público e uma planilha de clientes podem ocupar o mesmo serviço, mas precisam de regras de acesso e prazos de retenção diferentes.\n\nA classificação precisa acompanhar as transformações dos dados. Uma tabela de totais por turma pode se tornar identificável quando inclui um grupo com um único estudante. Avalie o conteúdo que o destinatário realmente receberá."
      },
      {
        "title": "Isolamento de ambientes de produção e desenvolvimento",
        "text": "O ambiente de produção atende usuários reais. O de desenvolvimento permite experimentar alterações. Separar contas e permissões reduz a possibilidade de um teste modificar dados em uso. Quando a equipe precisa reproduzir um cenário, dados fictícios podem representar as situações necessárias sem expor cadastros reais.\n\nDados de teste precisam reproduzir os comportamentos relevantes. Para conferir o tratamento de nomes longos, por exemplo, basta criar registros fictícios com comprimentos diferentes. Não é necessário copiar a lista real de clientes."
      },
      {
        "title": "Matriz de acesso por operação",
        "text": "Em uma matriz de acesso, cada linha representa uma função e cada coluna representa uma ação. No Atlas, o analista pode ler relatórios, o responsável pela publicação pode atualizá-los e o administrador pode mudar os acessos. A matriz permite identificar permissões sem justificativa antes da concessão.\n\nLeia a matriz também por coluna. Se várias funções conseguem apagar relatórios e só uma responde pela retenção, existe uma diferença entre o desenho do processo e as permissões concedidas."
      },
      {
        "title": "Proteção dos dados durante a recuperação",
        "text": "A recuperação cria uma segunda localização para os dados, mesmo que temporária. Restrinja o destino e as ferramentas de administração antes de trazer os arquivos de volta. Depois da validação, trate as cópias temporárias conforme a regra de retenção aplicável ao projeto.\n\nA pressa pode levar alguém a recuperar os dados em uma pasta de uso geral. Preparar antecipadamente um destino restrito evita que a equipe tenha de decidir permissões sensíveis durante uma interrupção."
      },
      {
        "title": "Revisão de permissões no ciclo do projeto",
        "text": "Ao encerrar o Atlas, a equipe identifica contas temporárias, integrações e dados que precisam permanecer disponíveis. Retira os acessos que perderam a finalidade e atribui um responsável pelos arquivos mantidos. O fim do projeto não encerra automaticamente os vínculos criados durante o trabalho.\n\nAlguns contratos exigem que certos documentos sejam mantidos após a entrega. Nessa situação, conservar os arquivos e manter os acessos da antiga equipe são decisões separadas."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação estabelece quem responde por um repositório?",
      "options": [
        "Endereço do datacenter",
        "Apenas nome do bucket",
        "Responsável registrado no inventário"
      ],
      "correct": 2,
      "explanation": "O proprietário permite justificar e revisar as permissões."
    }
  },
  "nuvem-quiz-m2-criterios": {
    "title": "Decisões de segurança na nuvem",
    "questions": [
      {
        "prompt": "Qual informação estabelece quem responde por um repositório?",
        "options": [
          "Endereço do datacenter",
          "Apenas nome do bucket",
          "Responsável registrado no inventário"
        ],
        "correct": 2,
        "explanation": "O proprietário permite justificar e revisar as permissões.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Por que classificar dados antes de definir acesso?",
        "options": [
          "Para eliminar a necessidade de backups",
          "Para permitir que todos os grupos usem a mesma política",
          "Para adequar controles à sensibilidade e à finalidade"
        ],
        "correct": 2,
        "explanation": "Classificação orienta decisões de proteção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Qual alternativa reduz o alcance de uma falha em testes?",
        "options": [
          "Mesma conta administrativa e dados de produção",
          "Acesso geral de desenvolvimento aos backups reais",
          "Ambientes segregados com dados sintéticos"
        ],
        "correct": 2,
        "explanation": "Separação e dados sintéticos limitam exposição.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Qual permissão atende aos analistas do Atlas?",
        "options": [
          "Administração da conta de backup",
          "Exclusão de relatórios e edição de políticas",
          "Leitura dos relatórios aprovados"
        ],
        "correct": 2,
        "explanation": "A política acompanha a necessidade da função.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "O serviço de backup só precisa gravar cópias. O que evitar?",
        "options": [
          "Registrar a identidade de serviço",
          "Conceder administração de todos os recursos",
          "Limitar o recurso de destino"
        ],
        "correct": 1,
        "explanation": "A administração ampla cria uma possibilidade de dano sem finalidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Um contratado precisa de acesso por três dias. Qual decisão?",
        "options": [
          "Reutilizar a identidade de outro funcionário",
          "Criar uma função sem data de revisão",
          "Conceder função restrita com prazo definido"
        ],
        "correct": 2,
        "explanation": "O acesso temporário deve terminar com a necessidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Uma pasta interna tornou-se pública. Qual primeira ação adequada?",
        "options": [
          "Restringir exposição e preservar registros",
          "Declarar que houve vazamento antes de analisar",
          "Apagar todos os registros de compartilhamento"
        ],
        "correct": 0,
        "explanation": "A contenção e a preservação permitem investigar o alcance.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Qual prática melhora a independência de recuperação?",
        "options": [
          "Reutilização obrigatória da mesma conta",
          "Separação de privilégios de produção e backup",
          "Permitir exclusão das cópias a todos os editores"
        ],
        "correct": 1,
        "explanation": "Privilégios distintos limitam o impacto de uma conta comprometida.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Ao terminar um projeto, o que rever além das contas humanas?",
        "options": [
          "Somente o nome do projeto",
          "Somente o custo da aplicação",
          "Identidades de serviço, chaves e sessões"
        ],
        "correct": 2,
        "explanation": "Acessos não humanos podem continuar ativos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      },
      {
        "prompt": "Qual teste demonstra encerramento de acesso?",
        "options": [
          "Tentativa de leitura que deve ser negada à identidade desligada",
          "Verificação do nome do repositório",
          "Confirmação de que a página inicial abre"
        ],
        "correct": 0,
        "explanation": "Um teste negativo confirma a revogação no recurso.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de acessos e proteção de dados",
        "studyReference": {
          "unit": "nuvem-text-m2-criterios",
          "label": "Planejamento de acessos e proteção de dados"
        }
      }
    ]
  },
  "nuvem-video-m2-revisao": {
    "title": "Validando permissões e restaurações"
  },
  "nuvem-text-m2-revisao": {
    "title": "Auditoria e melhoria de ambientes em nuvem",
    "sections": [
      {
        "title": "Evidências para auditoria de configurações",
        "text": "Uma auditoria compara uma exigência com o que a configuração permite de fato. Se a regra diz que só a coordenação pode ler a pasta, registre a política vigente, os grupos autorizados e o resultado da verificação. Inclua a data para que a conclusão tenha um período definido.\n\nUma captura de tela isolada pode omitir permissões herdadas. Combine a configuração visível com a relação dos grupos e uma verificação de acesso efetivo para sustentar a conclusão."
      },
      {
        "title": "Recertificação de acessos na nuvem",
        "text": "Recertificar um acesso é pedir que o responsável confirme se ele ainda faz sentido. Uma conta sem uso recente pode pertencer a uma rotina mensal. Antes de decidir, verifique a finalidade, o responsável e o último uso esperado, em vez de tratar toda inatividade como abandono.\n\nUma revisão por função ajuda a perceber diferenças entre pessoas que realizam a mesma tarefa. Se uma delas puder administrar todo o ambiente, procure a justificativa e a validade dessa exceção."
      },
      {
        "title": "Detecção de mudanças em recursos",
        "text": "Uma alteração de permissão pode tornar público um arquivo privado em segundos. Um registro útil identifica o recurso, a conta responsável, o horário e a mudança realizada. Comparar esses dados com a autorização correspondente ajuda a distinguir manutenção prevista de exposição acidental.\n\nRegistrar o estado anterior e o posterior facilita medir o alcance da mudança. Trocar um leitor por outro tem efeito diferente de permitir que qualquer pessoa com o link abra a pasta."
      },
      {
        "title": "Atlas: exposição pública, contas antigas e cópias sem teste",
        "text": "No Atlas, o auditor encontra um repositório público, uma conta antiga e cópias nunca restauradas. A equipe confirma primeiro quais dados ficaram expostos e restringe o acesso indevido. Depois, revisa os vínculos da conta e testa a recuperação. Cada achado exige uma evidência própria de correção.\n\nA ordem das ações depende da exposição. Se o repositório contém dados internos acessíveis ao público, restringir o compartilhamento é urgente. Essa decisão não dispensa verificar o histórico e preservar as informações disponíveis sobre o ocorrido."
      },
      {
        "title": "Acompanhamento das correções de auditoria",
        "text": "O encerramento de um achado depende do resultado observado. Para o repositório, vale demonstrar que o público externo perdeu o acesso e que a equipe autorizada manteve a consulta. Para as cópias, a evidência relevante é uma restauração bem-sucedida, com dados e prazos conferidos.\n\nUma correção pode funcionar hoje e se perder quando o recurso for recriado. Confira se a configuração usada para criar novos repositórios também recebeu o ajuste, para evitar que o próximo projeto repita a falha."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual objetivo de uma auditoria de configuração?",
      "options": [
        "Contar recursos sem considerar finalidade",
        "Comparar estado observado com política esperada",
        "Confirmar que um provedor nunca tem falhas"
      ],
      "correct": 1,
      "explanation": "Auditar envolve um critério verificável."
    }
  },
  "nuvem-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança em nuvem",
    "questions": [
      {
        "prompt": "Qual objetivo de uma auditoria de configuração?",
        "options": [
          "Contar recursos sem considerar finalidade",
          "Comparar estado observado com política esperada",
          "Confirmar que um provedor nunca tem falhas"
        ],
        "correct": 1,
        "explanation": "Auditar envolve um critério verificável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Um repositório público foi encontrado. Qual conclusão é sustentada?",
        "options": [
          "Houve exposição potencial; acesso precisa ser investigado",
          "A criptografia elimina qualquer risco",
          "Todos os objetos foram necessariamente copiados"
        ],
        "correct": 0,
        "explanation": "Configuração pública permite exposição, mas não comprova acesso efetivo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Uma pessoa não tem política direta, mas pertence a um grupo administrador. O que revisar?",
        "options": [
          "A quantidade de contas no provedor",
          "Somente permissões diretas",
          "Permissões efetivas e associação ao grupo"
        ],
        "correct": 2,
        "explanation": "A autorização pode vir de grupos e papéis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Qual dado revela uma alteração de política?",
        "options": [
          "O nome comercial do plano",
          "Evento com identidade, recurso e horário",
          "O tamanho da tela do console"
        ],
        "correct": 1,
        "explanation": "O registro de auditoria associa ação e autoria.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Uma fonte de auditoria ficou indisponível. Como documentar?",
        "options": [
          "Descartar a investigação",
          "Concluir que não houve mudanças",
          "Registrar a lacuna e restaurar a coleta"
        ],
        "correct": 2,
        "explanation": "Sem telemetria suficiente não é possível sustentar certas conclusões.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Qual medida trata a conta de um projeto encerrado?",
        "options": [
          "Manter a conta para possível uso futuro",
          "Dar acesso temporário a outro colaborador",
          "Revogar acessos e sessões aplicáveis"
        ],
        "correct": 2,
        "explanation": "A identidade perdeu a finalidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Como validar os backups no caso Atlas?",
        "options": [
          "Contar os arquivos copiados",
          "Restaurar dados em ambiente separado e verificar integridade",
          "Conferir somente a data da última cópia"
        ],
        "correct": 1,
        "explanation": "Recuperação precisa ser demonstrada por teste.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Qual evidência confirma correção da exposição pública?",
        "options": [
          "Teste anônimo negativo e política revisada",
          "Somente um novo nome do repositório",
          "Aumento de espaço de armazenamento"
        ],
        "correct": 0,
        "explanation": "O teste e a configuração demonstram o bloqueio desejado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "O que deve acompanhar uma ação corretiva?",
        "options": [
          "Apenas o nome do fornecedor",
          "Somente comentário informal",
          "Responsável, prazo e critério de validação"
        ],
        "correct": 2,
        "explanation": "Critérios de acompanhamento tornam a correção verificável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      },
      {
        "prompt": "Quando revisar a política novamente?",
        "options": [
          "Somente na renovação do contrato",
          "Apenas após um incidente confirmado",
          "Quando houver mudanças relevantes e em revisões regulares"
        ],
        "correct": 2,
        "explanation": "O ambiente evolui; riscos e permissões precisam acompanhar as mudanças.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria de ambientes em nuvem",
        "studyReference": {
          "unit": "nuvem-text-m2-revisao",
          "label": "Auditoria e melhoria de ambientes em nuvem"
        }
      }
    ]
  },
  "appsec-video": {
    "title": "Introdução à segurança de aplicações"
  },
  "appsec-text": {
    "title": "Fundamentos do desenvolvimento seguro",
    "sections": [
      {
        "title": "Introdução à segurança de aplicações",
        "text": "A segurança de aplicações protege os dados e as operações de um software desde o planejamento até o uso cotidiano. Uma parte essencial desse trabalho é decidir quais ações cada pessoa pode executar e sobre quais registros.\n\nDois clientes usam o mesmo botão para consultar pedidos. Como o sistema sabe o que mostrar? O servidor identifica a conta da sessão e verifica o vínculo com a compra antes de devolver os dados.\n\nO mesmo princípio vale para os dados que entram no sistema. Um campo de preço pode aparecer na tela para informar o cliente, mas a loja continua responsável por determinar o valor que será cobrado."
      },
      {
        "title": "Ciclo de desenvolvimento seguro (SSDLC)",
        "text": "O ciclo de desenvolvimento seguro (SSDLC) distribui as verificações de segurança pelas etapas do projeto. Ao planejar o cancelamento de uma compra, a equipe define quem pode cancelar e até quando. Depois implementa essas condições, testa situações permitidas e proibidas e acompanha o comportamento após a publicação.\n\nUm requisito bem escrito já sugere os testes. Se a regra permite cancelar até o início da separação, verifique um pedido anterior a esse momento, um já em separação e outro que já foi cancelado."
      },
      {
        "title": "Autorização de operações no servidor",
        "text": "Esconder o botão de cancelamento ajuda a orientar o usuário. A decisão efetiva cabe ao servidor, que deve conferir a identidade, a relação com a compra e o estado da entrega. Se a encomenda já saiu e a política não permite cancelamento nessa fase, o serviço precisa recusar a operação.\n\nUma tela pode ficar aberta por vários minutos. Nesse intervalo, a encomenda pode sair para entrega. Por isso, a autorização e as condições da compra precisam ser avaliadas no momento em que o servidor recebe a solicitação."
      },
      {
        "title": "Privacidade, integridade e disponibilidade nas transações",
        "text": "Uma compra envolve dados pessoais, valores e prazos. A privacidade limita o uso e a exposição do endereço. A integridade protege o valor registrado contra alterações indevidas. A disponibilidade permite concluir a transação e consultar o comprovante quando necessário.\n\nOutro exemplo é a confirmação duplicada. Se a rede oscilar durante o pagamento, o comprador pode repetir a ação. O sistema deve reconhecer quando o pedido já foi processado e informar o resultado sem gerar uma segunda cobrança."
      },
      {
        "title": "Processamento seguro de requisições",
        "text": "Uma requisição é um pedido enviado pelo aplicativo ao servidor. No fechamento de uma compra, o cliente informa os itens e as quantidades. O servidor valida a sessão, consulta os preços atuais, aplica descontos e registra o resultado. A resposta apresenta o total confirmado e os dados necessários para acompanhar o pedido.\n\nSe o estoque mudar enquanto a pessoa escolhe os produtos, a resposta precisa indicar o que ainda está disponível. Uma confirmação só deve representar aquilo que o serviço conseguiu registrar."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um usuário muda o número do documento na URL. Onde verificar sua permissão?",
      "options": [
        "No servidor, para cada documento solicitado",
        "Somente no botão da interface",
        "Não verificar depois do login"
      ],
      "correct": 0,
      "explanation": "Autenticação identifica a pessoa. A autorização precisa conferir quais documentos ela pode acessar."
    }
  },
  "appsec-quiz": {
    "title": "Teste seus conhecimentos sobre AppSec"
  },
  "appsec-video-m1-demonstracao": {
    "title": "Como uma aplicação processa requisições"
  },
  "appsec-text-m1-criterios": {
    "title": "Validação de entradas e autorização",
    "sections": [
      {
        "title": "Fronteiras de confiança entre cliente e servidor",
        "text": "A fronteira de confiança é o ponto em que uma informação passa de um ambiente para outro com regras diferentes. O navegador pode sugerir uma quantidade mínima, mas o servidor precisa aplicar essa regra por conta própria antes de reservar o estoque.\n\nO conceito de confiança também se aplica a integrações. Receber uma informação de um sistema parceiro não garante que ela esteja atualizada ou compatível com as regras da loja. Convém conferir a origem, o formato e o contexto."
      },
      {
        "title": "Autenticação da conta e autorização da ação",
        "text": "A autenticação confirma a identidade associada à sessão. A autorização decide se essa identidade pode realizar a ação solicitada. Um cliente autenticado pode consultar a própria compra e receber uma recusa ao solicitar um registro de outra pessoa. Nesse caso, o controle funciona como previsto.\n\nA autorização pode mudar durante uma sessão. Se uma pessoa deixa a equipe de atendimento enquanto permanece conectada, as próximas operações precisam respeitar os direitos vigentes, de acordo com a política do serviço."
      },
      {
        "title": "Validação de entradas e consultas parametrizadas",
        "text": "Validar a entrada significa conferir se o dado faz sentido para a tarefa. Uma quantidade precisa respeitar os limites de venda. Já uma consulta parametrizada mantém os valores recebidos separados das instruções enviadas ao banco. As duas medidas resolvem problemas diferentes e podem ser usadas juntas.\n\nImagine um sobrenome que contém apóstrofo. O apóstrofo pode fazer parte de um nome legítimo. Consultas parametrizadas permitem tratar o nome como dado sem obrigar a aplicação a eliminar caracteres válidos para a pessoa."
      },
      {
        "title": "Loja virtual: cálculo do pedido no servidor",
        "text": "Uma loja recebe três unidades de um item que custa R$ 20. O servidor consulta o preço cadastrado, verifica o estoque e calcula R$ 60 antes dos descontos. O total que aparece no navegador ajuda o cliente a conferir a compra, mas não substitui esse cálculo.\n\nAgora suponha que a loja só tenha duas unidades disponíveis. Mesmo com a multiplicação correta, o pedido de três unidades não pode ser confirmado integralmente. Validar preço e validar disponibilidade são responsabilidades distintas."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma entrada é validada apenas em JavaScript no navegador. Onde a regra também precisa existir?",
      "options": [
        "No servidor",
        "No nome do campo",
        "Somente no CSS"
      ],
      "correct": 0,
      "explanation": "O cliente pode modificar a entrada; o servidor define o limite confiável."
    }
  },
  "appsec-quiz-m1-criterios": {
    "title": "Identifique falhas de segurança em aplicações",
    "questions": [
      {
        "prompt": "Uma entrada é validada apenas em JavaScript no navegador. Onde a regra também precisa existir?",
        "options": [
          "No servidor",
          "No nome do campo",
          "Somente no CSS"
        ],
        "correct": 0,
        "explanation": "O cliente pode modificar a entrada; o servidor define o limite confiável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Validação de entradas e autorização",
        "studyReference": {
          "unit": "appsec-text-m1-criterios",
          "label": "Validação de entradas e autorização"
        }
      },
      {
        "prompt": "Qual verificação falta quando uma pessoa autenticada solicita documento de outro usuário?",
        "options": [
          "Somente comprimento da senha",
          "Apenas formato numérico do documento",
          "Autorização sobre o recurso específico"
        ],
        "correct": 2,
        "explanation": "Autenticação não garante permissão sobre todos os documentos.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Validação de entradas e autorização",
        "studyReference": {
          "unit": "appsec-text-m1-criterios",
          "label": "Validação de entradas e autorização"
        }
      },
      {
        "prompt": "Que prática separa os dados do usuário da estrutura de uma consulta SQL?",
        "options": [
          "Concatenação com limite de caracteres",
          "Consulta parametrizada",
          "Renomear as colunas antes da consulta"
        ],
        "correct": 1,
        "explanation": "Parâmetros evitam interpretar os dados como parte da instrução.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Validação de entradas e autorização",
        "studyReference": {
          "unit": "appsec-text-m1-criterios",
          "label": "Validação de entradas e autorização"
        }
      },
      {
        "prompt": "Para exibir texto fornecido pelo usuário em HTML, o que considerar?",
        "options": [
          "Uso de endereço HTTPS como substituto de escape",
          "Somente validação de comprimento",
          "Codificação de saída adequada ao contexto"
        ],
        "correct": 2,
        "explanation": "Conteúdo exibido precisa ser tratado conforme o contexto.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Validação de entradas e autorização",
        "studyReference": {
          "unit": "appsec-text-m1-criterios",
          "label": "Validação de entradas e autorização"
        }
      },
      {
        "prompt": "Na loja fictícia, quem deve calcular o total válido?",
        "options": [
          "Servidor, usando preço autorizado do catálogo",
          "Navegador, com valor recebido de qualquer formulário",
          "Cliente, desde que o campo seja numérico"
        ],
        "correct": 0,
        "explanation": "O cálculo de negócio deve usar fontes confiáveis no servidor.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Validação de entradas e autorização",
        "studyReference": {
          "unit": "appsec-text-m1-criterios",
          "label": "Validação de entradas e autorização"
        }
      }
    ]
  },
  "appsec-video-m1-revisao": {
    "title": "Segurança no ciclo de desenvolvimento"
  },
  "appsec-text-m1-revisao": {
    "title": "Dependências, segredos e configurações seguras",
    "sections": [
      {
        "title": "Riscos de bibliotecas e dependências",
        "text": "Bibliotecas são componentes que o programa reutiliza. Uma delas pode depender de outras, por isso o inventário precisa incluir também as dependências indiretas. Ao receber um aviso de segurança, a equipe confere quais versões estão em uso e se a função afetada participa da aplicação.\n\nUma atualização da biblioteca principal pode não mudar a versão de um componente incluído por ela. Conferir a composição final do aplicativo evita considerar resolvido um problema que ainda está presente na versão distribuída."
      },
      {
        "title": "Proteção de credenciais no código da aplicação",
        "text": "O código enviado ao navegador fica disponível para quem usa a página. Uma credencial privada de serviço deve permanecer em ambiente controlado pelo servidor. Quando o aplicativo precisar daquele serviço, o servidor verifica a autorização e realiza apenas a operação necessária.\n\nO mesmo cuidado vale para diagnósticos. Se uma mensagem de erro registrar a credencial inteira, quem puder ler o histórico poderá vê-la. Um identificador da operação costuma ser suficiente para localizar o evento."
      },
      {
        "title": "Separação das configurações por ambiente",
        "text": "Durante o desenvolvimento, uma mensagem detalhada ajuda a localizar um erro. Em produção, os mesmos detalhes podem revelar informações internas. A aplicação deve orientar o usuário sobre como continuar e reservar os dados técnicos para registros acessíveis à equipe responsável.\n\nSeparar ambientes inclui separar destinos. Um teste de confirmação de pedido deve usar um canal de demonstração para que uma mensagem de laboratório não chegue a um cliente real."
      },
      {
        "title": "Revisões de segurança ao longo do desenvolvimento",
        "text": "Uma revisão de segurança começa nos requisitos e acompanha as mudanças. Quando a equipe inclui uma nova forma de pagamento, revisa as permissões, os dados enviados ao fornecedor e o comportamento em caso de falha. Os testes posteriores verificam se as regras anteriores continuam válidas.\n\nMudanças pequenas também precisam de revisão. Acrescentar um campo ao recibo pode parecer uma alteração visual, mas o novo campo talvez exponha informações que antes ficavam restritas à equipe de atendimento."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual item deve constar no inventário de componentes?",
      "options": [
        "Apenas a linguagem principal",
        "Somente os arquivos HTML próprios",
        "Dependências diretas e transitivas"
      ],
      "correct": 2,
      "explanation": "Falhas também podem ocorrer nas dependências incorporadas indiretamente."
    }
  },
  "appsec-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de AppSec",
    "questions": [
      {
        "prompt": "Qual item deve constar no inventário de componentes?",
        "options": [
          "Apenas a linguagem principal",
          "Somente os arquivos HTML próprios",
          "Dependências diretas e transitivas"
        ],
        "correct": 2,
        "explanation": "Falhas também podem ocorrer nas dependências incorporadas indiretamente.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Dependências, segredos e configurações seguras",
        "studyReference": {
          "unit": "appsec-text-m1-revisao",
          "label": "Dependências, segredos e configurações seguras"
        }
      },
      {
        "prompt": "Uma biblioteca foi corrigida localmente. Como confirmar a mudança em produção?",
        "options": [
          "Verificar o artefato implantado e os testes",
          "Desligar mensagens de log",
          "Apenas visualizar o novo número no editor"
        ],
        "correct": 0,
        "explanation": "O ambiente em execução precisa usar a versão corrigida.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Dependências, segredos e configurações seguras",
        "studyReference": {
          "unit": "appsec-text-m1-revisao",
          "label": "Dependências, segredos e configurações seguras"
        }
      },
      {
        "prompt": "Um token apareceu no histórico de código. Qual resposta?",
        "options": [
          "Trocar o nome do arquivo",
          "Apagar somente a linha mais recente",
          "Revogar ou rotacionar o token e investigar seu uso"
        ],
        "correct": 2,
        "explanation": "O histórico pode ter sido copiado, por isso a credencial precisa ser invalidada.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Dependências, segredos e configurações seguras",
        "studyReference": {
          "unit": "appsec-text-m1-revisao",
          "label": "Dependências, segredos e configurações seguras"
        }
      },
      {
        "prompt": "Qual mensagem de erro é adequada ao usuário final?",
        "options": [
          "Mensagem clara com referência segura para suporte",
          "Todo o registro de diagnóstico e tokens",
          "Consulta SQL completa e caminho do servidor"
        ],
        "correct": 0,
        "explanation": "Detalhes técnicos sensíveis devem ficar em canal restrito.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Dependências, segredos e configurações seguras",
        "studyReference": {
          "unit": "appsec-text-m1-revisao",
          "label": "Dependências, segredos e configurações seguras"
        }
      },
      {
        "prompt": "Qual etapa complementa uma análise automatizada sem encontrar falhas?",
        "options": [
          "Revisão de lógica de negócio e autorização",
          "Dispensar testes de permissões",
          "Publicar sem revisão de mudanças"
        ],
        "correct": 0,
        "explanation": "Ferramentas não garantem que toda decisão de autorização esteja correta.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Dependências, segredos e configurações seguras",
        "studyReference": {
          "unit": "appsec-text-m1-revisao",
          "label": "Dependências, segredos e configurações seguras"
        }
      }
    ]
  },
  "appsec-video-pratica": {
    "title": "Aplicando controles em uma aplicação"
  },
  "appsec-text-aprofundamento": {
    "title": "Camadas de proteção e vulnerabilidades",
    "sections": [
      {
        "title": "Controles na interface, no serviço e no banco de dados",
        "text": "A interface orienta o preenchimento, o serviço aplica as regras da compra e o banco mantém a consistência dos registros. Se duas pessoas tentarem reservar a última unidade, uma mensagem na tela não basta. O sistema precisa garantir que a mesma unidade não seja confirmada para ambos.\n\nImagine duas confirmações chegando quase ao mesmo tempo. Para evitar vender duas vezes a última unidade, a verificação do estoque e a reserva precisam funcionar como uma operação coerente, inclusive quando há pedidos simultâneos."
      },
      {
        "title": "Validação de formato e autorização por objeto",
        "text": "Um número de pedido pode ter o formato correto e pertencer a outro comprador. A validação de formato aceita o número; a autorização por objeto verifica se a conta pode consultar aquele pedido específico. O sistema precisa tomar as duas decisões antes de exibir o registro.\n\nA regra ainda pode variar conforme a ação. Uma pessoa pode ter direito de consultar uma compra compartilhada sem ter direito de modificar o endereço de entrega. Verifique o vínculo e a operação separadamente."
      },
      {
        "title": "Exposição de dados nas respostas da aplicação",
        "text": "Uma página pode mostrar apenas as iniciais do comprador enquanto recebe do servidor o cadastro inteiro. Nesse caso, o dado já chegou ao dispositivo. Para reduzir a exposição, a equipe define quais campos a tela realmente usa e limita a resposta a esses campos.\n\nUma abordagem simples é listar o que cada tela precisa apresentar. Se a tela mostra apenas o status da entrega, não há motivo para incluir nela o histórico de pagamentos do comprador."
      }
    ],
    "reviewQuestion": {
      "prompt": "O identificador de um pedido tem formato válido, mas pertence a outro cliente. O que fazer?",
      "options": [
        "Aceitar porque a validação de formato passou",
        "Verificar a autorização e negar acesso se necessário",
        "Permitir quando o endereço usa HTTPS"
      ],
      "correct": 1,
      "explanation": "Validação e autorização têm finalidades distintas. Um dado bem formado não concede permissão sobre o objeto."
    }
  },
  "appsec-text-exemplos": {
    "title": "Testes de segurança e correção de falhas",
    "sections": [
      {
        "title": "Testes de acesso entre contas de compradores",
        "text": "Em uma demonstração com dois compradores fictícios, cada conta deve consultar a própria compra e receber uma recusa para a outra. Registrar os dois resultados é importante: uma aplicação que bloqueia todas as consultas também recusa a indevida, mas deixou de atender os clientes legítimos.\n\nTambém é importante conferir o conteúdo da recusa. Uma mensagem que nega o acesso, mas revela o endereço do outro comprador, continua expondo dados. Avalie o que foi devolvido junto com o resultado."
      },
      {
        "title": "Regras de desconto e validade de promoções",
        "text": "Um desconto de 10% sobre R$ 80 reduz o total em R$ 8. O cliente paga R$ 72 se a promoção ainda for válida. Se ela terminar entre a montagem do carrinho e a confirmação, a equipe precisa definir qual horário determina o preço e comunicar o valor antes da cobrança.\n\nOutro ponto é a ordem dos descontos. Com R$ 10 de abatimento e depois 10% sobre os R$ 70 restantes, o total é R$ 63. Aplicar primeiro 10% sobre R$ 80 e só depois tirar R$ 10 resulta em R$ 62. A regra precisa definir a ordem."
      },
      {
        "title": "Testes de regressão no fechamento da compra",
        "text": "Um teste de regressão verifica se uma mudança prejudicou algo que já funcionava. Depois de corrigir o desconto, compare compras sem cupom, com cupom válido e com cupom vencido. Se todas perderem o desconto, a equipe terá eliminado o benefício junto com o erro.\n\nInclua no teste o que acontece após a confirmação. Se o carrinho mostra R$ 72, o recibo e o valor registrado para pagamento devem refletir o mesmo total. A inconsistência pode surgir entre componentes diferentes."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma loja recebe do navegador o total calculado da compra. Como corrigir a confiança indevida?",
      "options": [
        "Recalcular no servidor com preços e condições confiáveis",
        "Ocultar o campo do total na página",
        "Desabilitar o botão direito do navegador"
      ],
      "correct": 0,
      "explanation": "O usuário controla os dados enviados. Decisões financeiras precisam ser verificadas pelo serviço responsável."
    }
  },
  "appsec-quiz-aplicacao": {
    "title": "Análise de vulnerabilidades em aplicações"
  },
  "appsec-video-m2-demonstracao": {
    "title": "Investigando uma falha de autorização"
  },
  "appsec-text-m2-criterios": {
    "title": "Planejamento de correções de segurança",
    "sections": [
      {
        "title": "Priorização de falhas por impacto e exposição",
        "text": "Para priorizar uma falha, identifique qual operação ela afeta, quem está exposto e quais consequências podem ocorrer. Um erro que revela dados de clientes exige uma análise diferente de uma mensagem confusa em uma tela interna. A justificativa da prioridade deve registrar essa diferença.\n\nA prioridade pode mudar com o contexto. Uma função de matrícula usada raramente durante o ano passa a concentrar a operação na semana de inscrições. Atualize a avaliação quando a exposição mudar."
      },
      {
        "title": "Correção da autorização por recurso",
        "text": "Na consulta de pedidos, a correção deve relacionar a conta autenticada ao registro solicitado antes de devolver qualquer informação. A mesma regra precisa valer nas diferentes formas de consulta, como a tela de detalhes e a emissão do comprovante.\n\nPara evitar decisões conflitantes, a equipe pode centralizar a regra de acesso e reutilizá-la na consulta e na emissão do comprovante. Isso reduz o risco de uma mudança atingir apenas uma das funções."
      },
      {
        "title": "Critérios de aceitação de uma correção",
        "text": "Critérios de aceitação descrevem resultados verificáveis. Para uma consulta de pedido, o titular deve receber os dados corretos, uma pessoa sem permissão não deve receber informações da compra e uma recusa não pode modificar o registro. Esses resultados orientam a revisão da correção.\n\nEvite critérios como “o sistema deve ficar seguro”. Prefira descrever quem realiza a ação, o que solicita e qual resultado deve observar. Assim, duas pessoas conseguem avaliar a mesma entrega usando a mesma referência."
      },
      {
        "title": "Atualização de dependências vulneráveis",
        "text": "Antes de atualizar uma biblioteca, identifique a versão instalada e quais funções dependem dela. A equipe compara a versão corrigida com os requisitos do aplicativo e testa os fluxos afetados. A atualização só protege o serviço quando a versão correta chega ao ambiente em uso.\n\nTambém verifique mudanças de comportamento entre versões. Uma biblioteca que interpreta datas de outra forma pode alterar o prazo de uma promoção mesmo quando a equipe não modificou o código de descontos."
      },
      {
        "title": "Validação após a implantação",
        "text": "Depois da publicação, confirme a versão ativa e acompanhe erros nas operações modificadas. Uma queda repentina nas compras concluídas pode indicar que uma regra ficou restritiva demais. A equipe precisa de critérios claros para interromper a mudança ou voltar à versão anterior.\n\nCompare os resultados com períodos equivalentes. Uma queda nas compras de madrugada pode seguir a rotina da loja. Uma alta nas recusas imediatamente após a atualização, concentrada em uma única função, merece investigação."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação torna um achado útil?",
      "options": [
        "Apenas o nome da ferramenta",
        "Somente o número de linhas de código",
        "Recurso afetado, condições, impacto e evidência"
      ],
      "correct": 2,
      "explanation": "Um achado precisa orientar reprodução controlada e tratamento."
    }
  },
  "appsec-quiz-m2-criterios": {
    "title": "Decisões de desenvolvimento seguro",
    "questions": [
      {
        "prompt": "Qual informação torna um achado útil?",
        "options": [
          "Apenas o nome da ferramenta",
          "Somente o número de linhas de código",
          "Recurso afetado, condições, impacto e evidência"
        ],
        "correct": 2,
        "explanation": "Um achado precisa orientar reprodução controlada e tratamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Qual fator influencia a prioridade de uma falha?",
        "options": [
          "Ordem alfabética do componente",
          "Impacto e exposição do recurso",
          "Quantidade de telas disponíveis"
        ],
        "correct": 1,
        "explanation": "A prioridade depende de risco e contexto.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Na API fictícia, qual mudança trata a causa?",
        "options": [
          "Mudar a cor da interface",
          "Verificar a autorização no servidor para cada pedido",
          "Ocultar o botão de pedido"
        ],
        "correct": 1,
        "explanation": "O servidor precisa proteger cada recurso solicitado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Uma ID difícil de prever substitui autorização?",
        "options": [
          "Sim, se a rota não estiver no menu",
          "Não; ainda é necessário validar permissões",
          "Sim, se for suficientemente longa"
        ],
        "correct": 1,
        "explanation": "Identificadores menos previsíveis não implementam autorização.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Qual teste negativo avalia a correção?",
        "options": [
          "Usuário B solicita pedido de A e recebe negação adequada",
          "Usuário A abre seu próprio pedido",
          "Administrador acessa um pedido autorizado"
        ],
        "correct": 0,
        "explanation": "O teste verifica que o acesso indevido foi bloqueado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Qual teste positivo deve acompanhar o negativo?",
        "options": [
          "Usuário A continua acessando seu pedido autorizado",
          "Usuário B altera pedido de A",
          "Usuário sem sessão acessa pedidos privados"
        ],
        "correct": 0,
        "explanation": "O objetivo inclui preservar a função legítima.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Uma dependência precisa ser atualizada. Qual sequência?",
        "options": [
          "Remover testes, implantar e avaliar depois",
          "Alterar apenas seu nome no inventário",
          "Identificar versão, avaliar impacto, atualizar e testar"
        ],
        "correct": 2,
        "explanation": "A atualização deve ser aplicada e validada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Quando uma mitigação temporária é aceitável no plano?",
        "options": [
          "Quando tem limites, prazo e responsável definidos",
          "Quando não é registrada para evitar trabalho",
          "Quando elimina a necessidade de corrigir a causa"
        ],
        "correct": 0,
        "explanation": "O controle temporário não encerra o tratamento definitivo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "O relatório de falha afirma que o acesso foi corrigido, sem teste. O que falta?",
        "options": [
          "Um novo identificador de pedido",
          "Evidência dos critérios de aceitação",
          "Mais detalhes da interface"
        ],
        "correct": 1,
        "explanation": "A correção necessita de comprovação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      },
      {
        "prompt": "Após a publicação, qual acompanhamento é útil?",
        "options": [
          "Retirar a revisão de código",
          "Desativar todos os logs de autorização",
          "Monitorar regressões e eventos relacionados à falha"
        ],
        "correct": 2,
        "explanation": "A observação posterior ajuda a verificar segurança e funcionamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de correções de segurança",
        "studyReference": {
          "unit": "appsec-text-m2-criterios",
          "label": "Planejamento de correções de segurança"
        }
      }
    ]
  },
  "appsec-video-m2-revisao": {
    "title": "Validando uma correção de segurança"
  },
  "appsec-text-m2-revisao": {
    "title": "Testes de regressão e prevenção de falhas",
    "sections": [
      {
        "title": "Cobertura de testes por função e recurso",
        "text": "A cobertura dos testes melhora quando a equipe cruza função, recurso e operação. Um atendente pode consultar um pedido para prestar suporte sem poder aprovar um reembolso. Testar apenas se ele consegue entrar na aplicação deixaria essa diferença sem verificação.\n\nUma matriz simples ajuda a encontrar combinações esquecidas. Para duas funções, três operações e dois tipos de vínculo com o pedido, existem doze combinações possíveis. A equipe pode priorizá-las conforme o impacto."
      },
      {
        "title": "Valores de entrada e dados de resposta",
        "text": "Se a loja permite de uma a cinco unidades, os valores zero, um, cinco e seis mostram o comportamento nos limites. Além de conferir a aceitação ou a recusa, observe se a resposta contém o total correto e se o estoque permanece intacto quando a compra é recusada.\n\nConsidere também o significado de um campo ausente. Omitir a quantidade, informar zero e informar uma unidade são três situações diferentes. A política do serviço deve indicar quais delas são aceitas."
      },
      {
        "title": "Automação de testes e revisão humana",
        "text": "A automação repete verificações conhecidas sempre que o código muda. A revisão humana avalia se as regras ainda representam o negócio. Se a loja começa a vender assinaturas, por exemplo, alguém precisa decidir se os cupons de produtos comuns também valem para a renovação.\n\nQuando uma regra muda, revise os resultados esperados nos testes. Um teste pode continuar passando porque confirma o comportamento antigo, mesmo que a regra comercial tenha mudado."
      },
      {
        "title": "Regressão no cálculo de cupons de desconto",
        "text": "Um novo cupom concede R$ 5 de desconto. Em uma compra de R$ 50, o total esperado é R$ 45. Se o cliente atualizar a página e o valor cair para R$ 40, o desconto foi aplicado duas vezes. Esse caso deve entrar nos testes das próximas versões.\n\nA expectativa de R$ 45 deve permanecer válida no carrinho, na confirmação e no recibo. Se apenas o carrinho mostrar R$ 40, a diferença aponta para um problema de exibição ou de atualização do estado antes da cobrança."
      },
      {
        "title": "Prevenção de falhas recorrentes no código",
        "text": "Quando o mesmo erro aparece em várias telas, procure a regra que elas deveriam compartilhar. Centralizar o cálculo de descontos e documentar os casos de teste ajuda a manter carrinho, confirmação e recibo coerentes nas próximas mudanças.\n\nUma correção bem documentada registra a condição em que a falha aparecia, o resultado esperado e a verificação que agora protege esse comportamento. Esse registro ajuda a próxima pessoa a entender por que a regra existe."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual objetivo de um teste de regressão?",
      "options": [
        "Substituir todos os testes de integração",
        "Aumentar a quantidade de código publicado",
        "Detectar retorno de comportamento incorreto já conhecido"
      ],
      "correct": 2,
      "explanation": "Regressão verifica se uma alteração reintroduziu falha."
    }
  },
  "appsec-quiz-m2-revisao": {
    "title": "Avaliação prática de AppSec",
    "questions": [
      {
        "prompt": "Qual objetivo de um teste de regressão?",
        "options": [
          "Substituir todos os testes de integração",
          "Aumentar a quantidade de código publicado",
          "Detectar retorno de comportamento incorreto já conhecido"
        ],
        "correct": 2,
        "explanation": "Regressão verifica se uma alteração reintroduziu falha.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Testar somente com conta administradora pode ocultar qual problema?",
        "options": [
          "A indisponibilidade física do datacenter",
          "O atraso de um backup externo",
          "Acesso indevido entre usuários comuns"
        ],
        "correct": 2,
        "explanation": "Permissões amplas não revelam separação inadequada entre perfis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Qual teste verifica limite de regra de negócio?",
        "options": [
          "Exibir apenas a página inicial",
          "Confirmar que o campo tem um nome",
          "Enviar quantidade fora do intervalo permitido"
        ],
        "correct": 2,
        "explanation": "Formato válido não garante valor aceito pela regra.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Qual prática evita exposição de detalhes internos em erros?",
        "options": [
          "Impedir qualquer investigação por registros",
          "Exibir todos os parâmetros da consulta",
          "Resposta adequada e detalhes em registro protegido"
        ],
        "correct": 2,
        "explanation": "Separe a comunicação ao usuário dos detalhes técnicos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Uma análise automatizada aponta uma possível falha. Qual próximo passo?",
        "options": [
          "Ignorar o achado porque veio de ferramenta",
          "Publicar a conclusão sem validação",
          "Investigar evidência, contexto e relevância"
        ],
        "correct": 2,
        "explanation": "Alertas precisam de interpretação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "O relatório automatizado não detectou problema de autorização. O que ainda fazer?",
        "options": [
          "Assumir ausência de falhas",
          "Remover a verificação de autorização",
          "Testar decisões de acesso por perfil e recurso"
        ],
        "correct": 2,
        "explanation": "Lógica de negócio exige testes contextuais.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Qual teste impede regressão de preço na loja?",
        "options": [
          "Enviar total alterado e verificar cálculo independente no servidor",
          "Enviar apenas o preço válido pelo navegador",
          "Verificar a cor do botão de compra"
        ],
        "correct": 0,
        "explanation": "O servidor deve usar dados autorizados e não o total do cliente.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "O novo cupom produz desconto fora da política. Qual controle falta?",
        "options": [
          "Somente limite de caracteres do campo",
          "Regra de negócio e validação no servidor",
          "Aumento de portas no firewall"
        ],
        "correct": 1,
        "explanation": "Desconto precisa obedecer às condições autorizadas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "A versão implantada difere da versão testada. O que revisar?",
        "options": [
          "Somente documentação do usuário",
          "Processo de entrega e identificação do artefato",
          "A resolução da tela"
        ],
        "correct": 1,
        "explanation": "A validação precisa se referir à versão efetiva.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      },
      {
        "prompt": "Qual registro ajuda a evitar repetição do problema?",
        "options": [
          "Vínculo entre achado, correção, teste e versão",
          "Apenas título do chamado",
          "Quantidade de reuniões da equipe"
        ],
        "correct": 0,
        "explanation": "Rastreabilidade permite verificar e reproduzir a correção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Testes de regressão e prevenção de falhas",
        "studyReference": {
          "unit": "appsec-text-m2-revisao",
          "label": "Testes de regressão e prevenção de falhas"
        }
      }
    ]
  },
  "endpoint-video": {
    "title": "Introdução à proteção de dispositivos"
  },
  "endpoint-text": {
    "title": "Fundamentos da segurança de endpoint",
    "sections": [
      {
        "title": "Introdução à segurança de endpoints",
        "text": "Um endpoint é um dispositivo que se conecta a uma rede e participa do processamento de informações. Computadores, celulares e servidores são exemplos. A segurança de endpoints protege os dados, os programas e as contas usados nesses equipamentos.\n\nQuando um notebook da secretaria sai da escola, ele ainda pode guardar documentos e sessões abertas. A proteção do disco, o bloqueio da tela e o controle dos acessos continuam importantes mesmo longe da rede escolar.\n\nA palavra endpoint se refere ao ponto em que a comunicação começa ou termina. Um celular que consulta documentos da empresa também faz parte desse conjunto. O local de uso muda, mas os dados continuam exigindo cuidado."
      },
      {
        "title": "Inventário e responsabilidade pelos dispositivos",
        "text": "Um inventário relaciona cada dispositivo ao responsável, à finalidade e ao estado de manutenção. Se surgir uma atualização urgente, o cadastro permite localizar os equipamentos afetados, combinar a intervenção e confirmar quais máquinas ainda aguardam atendimento.\n\nUm equipamento guardado em um armário pode aparecer como ativo por meses. Confirme periodicamente se os registros correspondem aos aparelhos em circulação, em manutenção, emprestados ou retirados de uso."
      },
      {
        "title": "Privilégios de uso e de manutenção",
        "text": "Uma conta usada para ler e-mails e criar apresentações raramente precisa administrar o sistema inteiro. Separar o trabalho cotidiano das tarefas de manutenção reduz o alcance de um erro e torna mais fácil reconhecer operações que exigem autorização especial.\n\nEssa separação também facilita o suporte. Quando uma tarefa exige elevação de privilégio, a equipe pode autorizar apenas a intervenção prevista, registrar o atendimento e retirar a permissão ao final."
      },
      {
        "title": "Impacto operacional da perda de uma estação",
        "text": "O impacto de uma falha depende do serviço que o equipamento sustenta. Dois computadores iguais podem ter prioridades diferentes se um exibe avisos e o outro é a única estação capaz de emitir documentos. A existência de uma alternativa muda a urgência da recuperação.\n\nA prioridade muda conforme o calendário. Uma estação usada para emitir certificados pode ficar ociosa a maior parte do ano e se tornar essencial no dia da formatura. O inventário precisa incluir essa dependência."
      },
      {
        "title": "Proteção do equipamento da entrega à devolução",
        "text": "A proteção começa antes da entrega, com o cadastro e a configuração do aparelho. Durante o uso, acompanhe atualizações e alertas. Na devolução, preserve os arquivos necessários, retire os acessos da pessoa anterior e prepare o equipamento para o próximo usuário.\n\nNa transferência entre setores, confira também impressoras, pastas compartilhadas e aplicativos que iniciam automaticamente. Um atalho antigo pode levar a uma área que já não faz parte da função do novo usuário."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual conta usar para ler e-mail no cotidiano?",
      "options": [
        "Uma conta administrativa compartilhada",
        "Uma conta comum, elevando privilégios apenas quando necessário",
        "A conta de outro funcionário"
      ],
      "correct": 1,
      "explanation": "O menor privilégio reduz o alcance de ações acidentais e de programas executados pelo usuário."
    }
  },
  "endpoint-quiz": {
    "title": "Teste seus conhecimentos sobre dispositivos"
  },
  "endpoint-video-m1-demonstracao": {
    "title": "Como funcionam as ameaças aos endpoints"
  },
  "endpoint-text-m1-criterios": {
    "title": "Inventário, atualizações e privilégios",
    "sections": [
      {
        "title": "Identificação e classificação dos equipamentos",
        "text": "O nome de um computador pode mudar. Um identificador de inventário permite acompanhar o mesmo aparelho apesar das trocas de usuário ou setor. Associe a ele a versão do sistema, a localização, o responsável e os serviços que dependem do equipamento.\n\nClassificar o dispositivo ajuda a escolher a configuração adequada. Uma máquina de consulta pública exige restrições diferentes de um computador que o suporte usa para manutenção. Aplicar exatamente o mesmo perfil aos dois pode prejudicar o trabalho."
      },
      {
        "title": "Priorização das atualizações de software",
        "text": "Uma atualização pode corrigir uma falha importante e também mudar o comportamento de um programa essencial. A equipe avalia a urgência e, quando possível, começa por um grupo representativo de máquinas. Assim, consegue identificar incompatibilidades antes de atingir todo o atendimento.\n\nO grupo inicial deve representar a diversidade do ambiente. Atualizar apenas computadores novos não mostra se a versão funciona nas máquinas antigas que ainda utilizam uma impressora ou um programa específico."
      },
      {
        "title": "Contas locais e configuração segura",
        "text": "Uma configuração segura define quais contas podem entrar, quais privilégios recebem e quando a sessão é bloqueada. Em uma estação compartilhada, contas individuais permitem encerrar o turno de uma pessoa sem entregar seus arquivos e sessões à próxima.\n\nA conta local existe no próprio equipamento. Em organizações com contas centralizadas, ela pode continuar ativa mesmo após a saída de alguém do diretório institucional. Inclua essas contas na revisão de acessos."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um dispositivo não consta no inventário. Qual primeiro passo?",
      "options": [
        "Identificar responsável, sistema e finalidade",
        "Instalar qualquer ferramenta sem autorização",
        "Classificá-lo como descartável"
      ],
      "correct": 0,
      "explanation": "Inventário começa pelo conhecimento do ativo."
    }
  },
  "endpoint-quiz-m1-criterios": {
    "title": "Identifique dispositivos e riscos",
    "questions": [
      {
        "prompt": "Um dispositivo não consta no inventário. Qual primeiro passo?",
        "options": [
          "Identificar responsável, sistema e finalidade",
          "Instalar qualquer ferramenta sem autorização",
          "Classificá-lo como descartável"
        ],
        "correct": 0,
        "explanation": "Inventário começa pelo conhecimento do ativo.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Inventário, atualizações e privilégios",
        "studyReference": {
          "unit": "endpoint-text-m1-criterios",
          "label": "Inventário, atualizações e privilégios"
        }
      },
      {
        "prompt": "Qual atributo orienta a prioridade de correções?",
        "options": [
          "Tempo de posse do usuário",
          "Exposição e criticidade do equipamento",
          "Apenas ordem alfabética do fabricante"
        ],
        "correct": 1,
        "explanation": "A prioridade precisa refletir risco e impacto.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Inventário, atualizações e privilégios",
        "studyReference": {
          "unit": "endpoint-text-m1-criterios",
          "label": "Inventário, atualizações e privilégios"
        }
      },
      {
        "prompt": "O pacote de atualização foi baixado. O que falta verificar?",
        "options": [
          "Instalação e versão efetiva",
          "Nome do fornecedor",
          "Somente tamanho do arquivo"
        ],
        "correct": 0,
        "explanation": "Receber o pacote não comprova aplicação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Inventário, atualizações e privilégios",
        "studyReference": {
          "unit": "endpoint-text-m1-criterios",
          "label": "Inventário, atualizações e privilégios"
        }
      },
      {
        "prompt": "Qual conta é adequada à leitura de e-mail cotidiana?",
        "options": [
          "Conta comum com privilégios necessários",
          "Conta administrativa compartilhada",
          "Conta de manutenção de servidores"
        ],
        "correct": 0,
        "explanation": "O menor privilégio limita o impacto de uma ação indevida.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Inventário, atualizações e privilégios",
        "studyReference": {
          "unit": "endpoint-text-m1-criterios",
          "label": "Inventário, atualizações e privilégios"
        }
      },
      {
        "prompt": "Uma ferramenta de suporte exige elevação por uma hora. O que configurar?",
        "options": [
          "Privilégio administrativo permanente",
          "Autorização específica e temporária",
          "Credenciais do colega ausente"
        ],
        "correct": 1,
        "explanation": "Elevação controlada atende à necessidade sem perpetuar privilégio.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Inventário, atualizações e privilégios",
        "studyReference": {
          "unit": "endpoint-text-m1-criterios",
          "label": "Inventário, atualizações e privilégios"
        }
      }
    ]
  },
  "endpoint-video-m1-revisao": {
    "title": "Conhecendo as ferramentas de proteção"
  },
  "endpoint-text-m1-revisao": {
    "title": "Antimalware, EDR e criptografia de disco",
    "sections": [
      {
        "title": "Antimalware e detecção e resposta em endpoints (EDR)",
        "text": "O antimalware identifica e pode bloquear programas maliciosos. Uma ferramenta de detecção e resposta em endpoints (EDR) também registra atividades do dispositivo para ajudar na investigação. Se um programa inesperado abrir vários arquivos, o histórico ajuda a entender o que ocorreu antes do alerta.\n\nUm alerta de comportamento é um ponto de partida. Um programa de cópias autorizado também pode abrir muitos arquivos em sequência. Identificar o processo, o horário e a tarefa prevista ajuda a interpretar o aviso."
      },
      {
        "title": "Criptografia de disco e proteção de sessões",
        "text": "A criptografia de disco dificulta a leitura dos arquivos sem a chave apropriada. Já o bloqueio de tela impede o uso imediato de uma sessão abandonada. Se o notebook estiver aberto e desbloqueado, a proteção do disco sozinha não impede que outra pessoa consulte os documentos disponíveis.\n\nA proteção também depende de como a equipe recupera o acesso em caso de perda da chave. Um procedimento de recuperação autorizado evita que a organização perca os próprios arquivos e limita quem pode desbloquear o equipamento."
      },
      {
        "title": "Notebook sem comunicação com o agente de proteção",
        "text": "O notebook de uma analista deixou de enviar informações ao EDR. Isso pode ocorrer por falta de conexão ou por uma falha no agente de proteção. A equipe confere o último contato, verifica o estado do aparelho e confirma o retorno dos registros antes de considerar normal o período observado.\n\nSe o último contato ocorreu na sexta à tarde e a analista estava de folga, pode haver uma explicação simples. Se ela trabalhou na segunda com o notebook conectado, o intervalo sem registros exige uma investigação adicional."
      }
    ],
    "reviewQuestion": {
      "prompt": "Que recurso caracteriza um EDR?",
      "options": [
        "Gestão exclusiva de chaves TLS",
        "Telemetria e investigação de atividade nos endpoints",
        "Segmentação física do datacenter"
      ],
      "correct": 1,
      "explanation": "O EDR apoia visibilidade e resposta no dispositivo."
    }
  },
  "endpoint-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de endpoint",
    "questions": [
      {
        "prompt": "Que recurso caracteriza um EDR?",
        "options": [
          "Gestão exclusiva de chaves TLS",
          "Telemetria e investigação de atividade nos endpoints",
          "Segmentação física do datacenter"
        ],
        "correct": 1,
        "explanation": "O EDR apoia visibilidade e resposta no dispositivo.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Antimalware, EDR e criptografia de disco",
        "studyReference": {
          "unit": "endpoint-text-m1-revisao",
          "label": "Antimalware, EDR e criptografia de disco"
        }
      },
      {
        "prompt": "O disco é criptografado e a sessão está aberta. Qual medida continua necessária?",
        "options": [
          "Manter a tela aberta para facilitar a auditoria",
          "Dispensar autenticação por causa da criptografia",
          "Bloquear a sessão e controlar o acesso"
        ],
        "correct": 2,
        "explanation": "Criptografia não impede leitura por sessão ativa autorizada.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Antimalware, EDR e criptografia de disco",
        "studyReference": {
          "unit": "endpoint-text-m1-revisao",
          "label": "Antimalware, EDR e criptografia de disco"
        }
      },
      {
        "prompt": "O agente parou de enviar eventos. Qual conclusão é adequada?",
        "options": [
          "A criptografia foi automaticamente desativada",
          "Existe uma lacuna de visibilidade",
          "Nenhuma ameaça existe no dispositivo"
        ],
        "correct": 1,
        "explanation": "Ausência de eventos pode decorrer de falha de coleta.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Antimalware, EDR e criptografia de disco",
        "studyReference": {
          "unit": "endpoint-text-m1-revisao",
          "label": "Antimalware, EDR e criptografia de disco"
        }
      },
      {
        "prompt": "Um alerta aponta execução suspeita. O que fazer primeiro conforme procedimento?",
        "options": [
          "Apagar todos os registros",
          "Preservar informações e avaliar a situação",
          "Desinstalar o agente para reduzir alertas"
        ],
        "correct": 1,
        "explanation": "A investigação precisa de evidências e contenção proporcional.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Antimalware, EDR e criptografia de disco",
        "studyReference": {
          "unit": "endpoint-text-m1-revisao",
          "label": "Antimalware, EDR e criptografia de disco"
        }
      },
      {
        "prompt": "Qual prática complementa a proteção do disco?",
        "options": [
          "Compartilhar a chave com todos os usuários",
          "Gestão segura de chaves de recuperação",
          "Armazenar a chave em arquivo público"
        ],
        "correct": 1,
        "explanation": "A recuperação também precisa de controle de acesso.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Antimalware, EDR e criptografia de disco",
        "studyReference": {
          "unit": "endpoint-text-m1-revisao",
          "label": "Antimalware, EDR e criptografia de disco"
        }
      }
    ]
  },
  "endpoint-video-pratica": {
    "title": "Protegendo uma estação de trabalho"
  },
  "endpoint-text-aprofundamento": {
    "title": "Camadas de defesa e configurações seguras",
    "sections": [
      {
        "title": "Bloqueio de tela, criptografia e monitoramento",
        "text": "A escolha do controle depende do momento. Ao sair da mesa, a pessoa bloqueia a sessão. Se o equipamento desligado for perdido, a criptografia ajuda a proteger os arquivos. Se houver atividade incomum durante o uso, a equipe consulta os registros de monitoramento.\n\nA eficácia dessas camadas aparece em momentos diferentes. O bloqueio de tela tem efeito imediato para quem passa pela mesa. O monitoramento, por sua vez, pode ajudar a reconstruir um fato percebido horas depois."
      },
      {
        "title": "Cobertura real das atualizações",
        "text": "Um painel mostra 98 de 100 máquinas atualizadas. Para interpretar os 98%, confira se as duas restantes estão atrasadas ou se pararam de enviar informações. A falta de dados exige recuperar a comunicação antes de afirmar qual versão está instalada.\n\nSuponha que o painel conte apenas as 98 máquinas que responderam. Ele pode exibir 100% de conformidade entre as respondentes. Comparar o painel com o inventário completo evita confundir essa taxa com a cobertura de toda a organização."
      },
      {
        "title": "Falhas silenciosas dos agentes de segurança",
        "text": "Um agente de segurança pode continuar instalado sem conseguir transmitir eventos. Se o painel ficar silencioso, compare a hora do último alerta com a última comunicação do agente. A ausência de comunicação indica um período sem visibilidade, e não um período comprovadamente seguro.\n\nUma verificação de rotina pode comparar a quantidade de aparelhos ligados com a quantidade de agentes que enviaram informações recentemente. Diferenças persistentes ajudam a localizar instalações incompletas, falhas de configuração ou problemas de comunicação."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um notebook parou de enviar eventos por meses. Como interpretar a ausência de alertas?",
      "options": [
        "Pode representar perda de visibilidade e exige verificação",
        "Comprova que não há ameaças",
        "Significa que não precisa mais de atualização"
      ],
      "correct": 0,
      "explanation": "A leitura apresenta o dispositivo sem comunicação: falta de sinais não equivale a segurança comprovada."
    }
  },
  "endpoint-text-exemplos": {
    "title": "Investigação de alertas em dispositivos",
    "sections": [
      {
        "title": "Priorização de estações na janela de manutenção",
        "text": "Uma janela de manutenção curta exige prioridades. A equipe considera a exposição de cada estação, o serviço que ela presta e a disponibilidade de substitutos. Para uma máquina essencial, preparar uma estação reserva pode permitir uma correção urgente sem interromper o atendimento.\n\nAo montar a fila, separe urgência de facilidade. Atualizar vinte equipamentos de baixo impacto pode melhorar a porcentagem do painel e deixar de fora a estação mais importante para o funcionamento da unidade."
      },
      {
        "title": "Validação de alertas durante uma atualização",
        "text": "Um alerta às 14h coincide com uma atualização aprovada. A equipe confere se o equipamento, o programa executado e a conta usada constam na ordem de serviço. O horário ajuda a explicar o evento, mas não justifica automaticamente ações em máquinas fora do grupo previsto.\n\nUma ordem de serviço também tem limites. Se a atualização foi aprovada para a recepção, um aviso semelhante no computador da direção precisa de conferência própria, mesmo quando o nome do programa coincide."
      },
      {
        "title": "Verificação do dispositivo após a manutenção",
        "text": "Depois da manutenção, confirme a versão instalada e o retorno do monitoramento. Em seguida, peça uma verificação da tarefa principal, como emitir um documento. Esse teste revela problemas que a mensagem de instalação concluída não consegue mostrar.\n\nAnote o resultado em termos do trabalho da pessoa. “O sistema abriu, a consulta funcionou e a etiqueta saiu na fila correta” oferece uma referência melhor para o próximo atendimento do que apenas “máquina liberada”."
      }
    ],
    "reviewQuestion": {
      "prompt": "A ferramenta enviou uma atualização. O que falta verificar?",
      "options": [
        "Somente a data do envio",
        "Instalação e funcionamento do equipamento",
        "A quantidade de e-mails do responsável"
      ],
      "correct": 1,
      "explanation": "Enviar não comprova aplicar. A validação confirma o estado real e eventuais impactos no trabalho."
    }
  },
  "endpoint-quiz-aplicacao": {
    "title": "Análise de cenários de proteção de endpoint"
  },
  "endpoint-video-m2-demonstracao": {
    "title": "Investigando um dispositivo comprometido"
  },
  "endpoint-text-m2-criterios": {
    "title": "Planejamento de isolamento e correção",
    "sections": [
      {
        "title": "Alcance do incidente e impacto no serviço",
        "text": "Antes de decidir o que interromper, identifique quais equipamentos apresentam sinais semelhantes, quais contas estavam em uso e quais serviços dependem deles. Uma falha em uma estação isolada e uma ocorrência que afeta um setor inteiro exigem respostas de alcance diferente.\n\nUm mapa simples de dependências ajuda a estimar o efeito de uma pausa. Se a estação compartilha uma impressora com todo o setor, a intervenção pode interromper outras mesas que pareciam independentes."
      },
      {
        "title": "Critérios para isolar uma estação",
        "text": "Isolar uma estação limita sua comunicação para reduzir a possibilidade de o problema se espalhar. A medida também pode interromper o trabalho. A equipe autorizada avalia o risco imediato, os meios disponíveis de acompanhamento e a alternativa de atendimento durante a intervenção.\n\nUma decisão de isolamento também precisa prever acompanhamento. Defina quem observará o equipamento, qual condição permite sua liberação e como a equipe receberá informações enquanto a estação estiver restrita."
      },
      {
        "title": "Correção e retorno controlado à rede",
        "text": "O retorno à rede depende de evidências de que a causa foi tratada. A equipe preserva os registros necessários, aplica a correção e verifica a proteção do equipamento. Depois acompanha o uso normal para identificar se o comportamento suspeito volta a ocorrer.\n\nAntes de reabrir o uso geral, confirme o funcionamento dos controles que deveriam detectar o problema. Caso contrário, a equipe pode devolver a estação sem condições de perceber uma nova ocorrência."
      },
      {
        "title": "Recepção Horizonte: continuidade com estação reserva",
        "text": "Na recepção da Horizonte, a estação principal apresenta atividade incomum. A equipe transfere o atendimento para uma máquina reserva já aprovada e restringe a comunicação do equipamento afetado. A solução mantém o serviço disponível sem transferir automaticamente para a reserva os arquivos sob investigação.\n\nA estação reserva precisa estar pronta antes da emergência. Se depender de uma senha desconhecida ou de um programa que não foi instalado, ela existe no inventário, mas não representa uma alternativa de atendimento."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual dado deve orientar a escolha de isolamento?",
      "options": [
        "Somente idade do equipamento",
        "Marca do monitor",
        "Criticidade do serviço e sinais observados"
      ],
      "correct": 2,
      "explanation": "Impacto e atividade suspeita determinam uma medida proporcional."
    }
  },
  "endpoint-quiz-m2-criterios": {
    "title": "Decisões de contenção e proteção",
    "questions": [
      {
        "prompt": "Qual dado deve orientar a escolha de isolamento?",
        "options": [
          "Somente idade do equipamento",
          "Marca do monitor",
          "Criticidade do serviço e sinais observados"
        ],
        "correct": 2,
        "explanation": "Impacto e atividade suspeita determinam uma medida proporcional.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Por que avaliar dependências antes de isolar?",
        "options": [
          "Para prever interrupções e planejar continuidade",
          "Para conceder acesso administrativo ao usuário",
          "Para substituir análise de malware"
        ],
        "correct": 0,
        "explanation": "Dependências revelam consequências operacionais.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Qual medida reduz comunicação sem exigir formatação?",
        "options": [
          "Isolamento de rede controlado",
          "Desligamento permanente da proteção",
          "Exclusão de todos os arquivos"
        ],
        "correct": 0,
        "explanation": "Isolamento limita tráfego e pode preservar evidências.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Uma conta suspeita mantém outra sessão ativa. Qual ação complementar?",
        "options": [
          "Alterar somente o nome do dispositivo",
          "Aumentar sua permissão de rede",
          "Revogar sessões e credenciais conforme o procedimento"
        ],
        "correct": 2,
        "explanation": "O comprometimento pode envolver identidade além do host.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Por que evitar formatar imediatamente?",
        "options": [
          "Impediria qualquer atualização futura",
          "Pode eliminar evidências e esconder a causa",
          "Criptografia sempre falharia"
        ],
        "correct": 1,
        "explanation": "A coleta precisa preservar informações úteis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Há estação reserva validada. Como manter a operação?",
        "options": [
          "Usar a mesma estação suspeita sem controle",
          "Liberar a rede de visitantes para o serviço",
          "Transferir a tarefa autorizada e isolar a estação afetada"
        ],
        "correct": 2,
        "explanation": "A alternativa reduz impacto da contenção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Qual medida trata uma configuração vulnerável confirmada?",
        "options": [
          "Silenciar todos os alertas",
          "Apenas mover o dispositivo de mesa",
          "Corrigir a configuração e validar o controle"
        ],
        "correct": 2,
        "explanation": "Tratar a causa ajuda a evitar que o mesmo problema se repita.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Qual critério deve anteceder retorno à rede?",
        "options": [
          "Proteção ativa, causa tratada e testes aprovados",
          "Fim do expediente",
          "Apenas tempo decorrido desde o incidente"
        ],
        "correct": 0,
        "explanation": "O retorno exige evidências de condição aceitável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "Qual elemento deve constar no registro do isolamento?",
        "options": [
          "Somente número patrimonial",
          "Horário, responsável, motivo e resultado",
          "Somente nome da ferramenta"
        ],
        "correct": 1,
        "explanation": "Rastreabilidade permite reconstruir as decisões.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      },
      {
        "prompt": "O alerta reaparece após recuperação. O que fazer?",
        "options": [
          "Concluir que o agente está com defeito sem evidência",
          "Reabrir investigação e verificar causa ou alcance",
          "Excluir o alerta do histórico"
        ],
        "correct": 1,
        "explanation": "Recorrência pode indicar tratamento incompleto.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de isolamento e correção",
        "studyReference": {
          "unit": "endpoint-text-m2-criterios",
          "label": "Planejamento de isolamento e correção"
        }
      }
    ]
  },
  "endpoint-video-m2-revisao": {
    "title": "Validando controles de endpoint"
  },
  "endpoint-text-m2-revisao": {
    "title": "Monitoramento, atualização e recuperação",
    "sections": [
      {
        "title": "Indicadores de cobertura dos agentes",
        "text": "Uma organização tem 80 máquinas cadastradas e 76 agentes em comunicação. A cobertura observada é de 95%, mas ainda faltam informações sobre quatro equipamentos. Identificar quais são e por que deixaram de responder é mais útil do que acompanhar apenas a porcentagem.\n\nDistribuir os quatro equipamentos sem resposta por setor pode mudar a avaliação. Se todos estiverem na única unidade responsável pela emissão de documentos, a lacuna está concentrada em um serviço importante."
      },
      {
        "title": "Conformidade de versões e configurações",
        "text": "A conformidade depende de uma referência. Se a política exige uma versão mínima e o bloqueio automático de tela, uma máquina atualizada ainda pode estar fora do padrão. Registre separadamente os desvios e a data prevista para corrigir cada um.\n\nExceções também precisam ser visíveis. Se uma máquina permanece em versão anterior por incompatibilidade, registre a justificativa, a medida temporária, o responsável e a data combinada para rever a situação."
      },
      {
        "title": "Recuperação e devolução do equipamento",
        "text": "Antes de devolver um dispositivo recuperado, confira os arquivos autorizados, os programas essenciais e as permissões do novo usuário. Uma impressão de teste ou a abertura do sistema de atendimento pode revelar uma dependência esquecida durante a recuperação.\n\nNo momento da entrega, a confirmação do usuário ajuda a identificar pendências. Pergunte se os documentos de trabalho estão disponíveis e se o equipamento voltou a executar as tarefas esperadas sem recuperar acessos antigos."
      },
      {
        "title": "Estação desatualizada com perda de telemetria",
        "text": "Uma estação desatualizada registra uma execução inesperada e deixa de transmitir dados. A equipe trata os sinais em conjunto, sem presumir uma causa única. Registra o último evento disponível, avalia a necessidade de isolamento e exige o retorno da telemetria antes de encerrar a análise.\n\nDepois que o agente voltar a responder, ainda existirá uma lacuna no histórico. Compare os registros disponíveis em outras fontes e deixe claro quais fatos não puderam ser confirmados durante aquele intervalo."
      }
    ],
    "reviewQuestion": {
      "prompt": "18 de 20 dispositivos enviam registros. Qual cobertura observada?",
      "options": [
        "100%",
        "80%",
        "90%"
      ],
      "correct": 2,
      "explanation": "18 dividido por 20 equivale a 90%."
    }
  },
  "endpoint-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança de endpoint",
    "questions": [
      {
        "prompt": "18 de 20 dispositivos enviam registros. Qual cobertura observada?",
        "options": [
          "100%",
          "80%",
          "90%"
        ],
        "correct": 2,
        "explanation": "18 dividido por 20 equivale a 90%.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "O painel mostra 100% dos agentes cadastrados ativos. O que precisa conferir?",
        "options": [
          "A frequência de erros do navegador",
          "Se o cadastro corresponde ao inventário esperado",
          "Somente o tema do painel"
        ],
        "correct": 1,
        "explanation": "Dispositivos não cadastrados podem ficar fora da métrica.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Qual evidência confirma atualização aplicada?",
        "options": [
          "Versão efetiva e resultado de teste",
          "Somente envio do comando de atualização",
          "A data do comunicado"
        ],
        "correct": 0,
        "explanation": "O comando não garante instalação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Uma atualização crítica tem incompatibilidade confirmada. Qual tratamento?",
        "options": [
          "Excluir permanentemente do inventário",
          "Atualizar às cegas todos os equipamentos",
          "Exceção justificada, mitigação e plano de correção"
        ],
        "correct": 2,
        "explanation": "A exceção precisa de controle e prazo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Um equipamento será entregue a outra pessoa. O que revisar?",
        "options": [
          "Dados, contas, sessões e configuração aprovada",
          "Somente seu papel de parede",
          "Somente o número de patrimônio"
        ],
        "correct": 0,
        "explanation": "A troca de responsável exige proteção de dados e identidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Uma reinstalação resolve automaticamente uma sessão roubada?",
        "options": [
          "Não; as sessões e credenciais também precisam de revisão",
          "Sim, quando o disco estiver criptografado",
          "Sim, se for feita com backup"
        ],
        "correct": 0,
        "explanation": "A identidade pode continuar comprometida fora do dispositivo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "O dispositivo suspeito parou de enviar registros. O que priorizar?",
        "options": [
          "Remover o agente e evitar novos eventos",
          "Investigar perda de visibilidade e sinais de comprometimento",
          "Considerar o alerta encerrado"
        ],
        "correct": 1,
        "explanation": "Os dois sinais precisam de contexto e tratamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Qual teste confirma proteção no retorno?",
        "options": [
          "Verificação autorizada de agente, versão e controles funcionais",
          "Aparência do sistema reinstalado",
          "Somente ping para a internet"
        ],
        "correct": 0,
        "explanation": "Operação segura exige controles validados.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Após um caso, por que revisar outros endpoints?",
        "options": [
          "Para bloquear toda atualização",
          "Para identificar exposição ou configurações semelhantes",
          "Para eliminar todos os equipamentos antigos sem análise"
        ],
        "correct": 1,
        "explanation": "A causa pode afetar outros ativos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      },
      {
        "prompt": "Qual informação ajuda a acompanhar ações pendentes?",
        "options": [
          "Apenas a quantidade de dispositivos",
          "Somente a ferramenta instalada",
          "Responsável, prazo, ativo e evidência de conclusão"
        ],
        "correct": 2,
        "explanation": "Ações verificáveis permitem acompanhar a melhoria.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento, atualização e recuperação",
        "studyReference": {
          "unit": "endpoint-text-m2-revisao",
          "label": "Monitoramento, atualização e recuperação"
        }
      }
    ]
  },
  "iot-video": {
    "title": "Introdução à segurança de dispositivos inteligentes"
  },
  "iot-text": {
    "title": "Fundamentos da proteção de IoT",
    "sections": [
      {
        "title": "Introdução à segurança da Internet das Coisas",
        "text": "A Internet das Coisas (IoT) conecta objetos físicos a sistemas que recebem dados ou enviam comandos. A segurança desses dispositivos protege tanto as informações quanto a função física que depende delas.\n\nUma geladeira exibe 4 °C há uma hora. A temperatura está estável ou o painel repete uma medida antiga? Conferir o horário da última leitura e a frequência esperada ajuda a distinguir as duas situações.\n\nSe o aparelho deveria enviar uma medida por minuto e a última é de 40 minutos atrás, o painel informa o passado. A equipe precisa reconhecer essa diferença antes de decidir se o estoque continua em condição adequada."
      },
      {
        "title": "Proteção do dispositivo, do serviço e da conta",
        "text": "Uma câmera conectada envolve o aparelho, o serviço que armazena as imagens e as contas que permitem consultá-las. Trancar a sala protege o equipamento físico. Para impedir que um ex-funcionário continue vendo as gravações, também é necessário retirar o acesso dele ao serviço.\n\nUma única conta compartilhada entre turnos dificulta saber quem visualizou uma gravação. Contas individuais permitem retirar o acesso de uma pessoa e preservar o trabalho dos demais responsáveis."
      },
      {
        "title": "Separação entre medição e administração",
        "text": "Um sensor envia medições ao coletor. A equipe de manutenção altera a configuração do sensor. São tarefas distintas: a primeira transmite informações, enquanto a segunda pode mudar o funcionamento do aparelho. Os usuários que consultam as leituras não precisam receber permissões administrativas.\n\nUma mudança aparentemente pequena, como alterar a frequência de envio de um minuto para uma hora, muda a rapidez com que a equipe percebe um problema. A administração do sensor tem efeito direto sobre a operação."
      },
      {
        "title": "Consequências físicas de dados desatualizados",
        "text": "Quando uma leitura deixa de chegar, mostrar o último valor sem indicar sua idade pode ocultar uma mudança real de temperatura. Um painel útil identifica a hora da medição e destaca atrasos. Assim, a equipe sabe quando precisa consultar outra fonte antes de tomar uma decisão.\n\nUma interface pode indicar separadamente o valor medido, o horário da coleta e o estado da comunicação. Essa distinção evita que uma marca verde de conexão seja interpretada como garantia de que o ambiente físico está seguro."
      },
      {
        "title": "Ciclo de vida dos dispositivos conectados",
        "text": "O ciclo de vida inclui compra, instalação, uso, manutenção e retirada. Ao comparar dois aparelhos, considere por quanto tempo receberão correções e como os dados poderão ser removidos. Um preço inicial menor pode deixar de compensar se a substituição precisar ocorrer cedo.\n\nPlanejar a retirada ainda na compra permite perguntar como exportar os registros, remover contas e transferir a configuração. Essas respostas ajudam a estimar o trabalho necessário quando a organização mudar de fornecedor."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma câmera envia imagens a um gravador. Que acesso é adequado?",
      "options": [
        "Qualquer servidor da organização",
        "Acesso irrestrito de administração",
        "Somente os destinos e serviços necessários ao gravador"
      ],
      "correct": 2,
      "explanation": "Limitar as conexões à finalidade do dispositivo reduz caminhos desnecessários dentro da rede."
    }
  },
  "iot-quiz": {
    "title": "Teste seus conhecimentos sobre IoT"
  },
  "iot-video-m1-demonstracao": {
    "title": "Como dispositivos inteligentes se comunicam"
  },
  "iot-text-m1-criterios": {
    "title": "Credenciais, interfaces e conexões",
    "sections": [
      {
        "title": "Identidades e interfaces de administração",
        "text": "A interface de administração permite alterar o funcionamento do dispositivo. Identifique quais contas podem usá-la e de onde o acesso é necessário. Uma câmera usada pela portaria pode permitir a visualização das imagens sem deixar que todo atendente altere as configurações.\n\nAlém do painel no navegador, alguns equipamentos oferecem administração por aplicativo ou por central do fabricante. A revisão precisa considerar todos os caminhos oficialmente utilizados para gerenciar o aparelho."
      },
      {
        "title": "Destinos autorizados para os dados do sensor",
        "text": "O fluxo esperado descreve o que o sensor envia, a qual serviço e com que frequência. Se a medição vai para um coletor local, documente também as dependências auxiliares, como a sincronização de horário. Isso permite restringir conexões sem interromper a função do aparelho.\n\nPara representar o fluxo, escreva uma linha por finalidade: enviar medição ao coletor, obter horário da fonte autorizada e receber manutenção pela central. A lista ajuda a diferenciar uma dependência legítima de uma conexão sem justificativa conhecida."
      },
      {
        "title": "Câmera com senha de fábrica na rede de visitantes",
        "text": "Uma câmera ainda usa a senha inicial e aceita administração pela rede de visitantes. A equipe substitui a credencial, restringe a administração ao ambiente de manutenção e confirma que o gravador continua recebendo as imagens. Cada mudança resolve uma exposição diferente.\n\nA validação deve incluir quem depende das imagens. Se o gravador continua recebendo vídeo, mas a portaria perdeu a visualização, a manutenção ainda não foi concluída. Confira cada tarefa autorizada separadamente."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual medida reduz o risco de credencial inicial conhecida?",
      "options": [
        "Manter a senha inicial em dispositivos iguais",
        "Substituí-la por uma credencial única e protegida",
        "Mover a câmera para outro local sem mudar a senha"
      ],
      "correct": 1,
      "explanation": "Credenciais iniciais podem ser conhecidas e reutilizadas."
    }
  },
  "iot-quiz-m1-criterios": {
    "title": "Identifique riscos em dispositivos conectados",
    "questions": [
      {
        "prompt": "Qual medida reduz o risco de credencial inicial conhecida?",
        "options": [
          "Manter a senha inicial em dispositivos iguais",
          "Substituí-la por uma credencial única e protegida",
          "Mover a câmera para outro local sem mudar a senha"
        ],
        "correct": 1,
        "explanation": "Credenciais iniciais podem ser conhecidas e reutilizadas.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, interfaces e conexões",
        "studyReference": {
          "unit": "iot-text-m1-criterios",
          "label": "Credenciais, interfaces e conexões"
        }
      },
      {
        "prompt": "Qual interface deve ser mantida?",
        "options": [
          "Todas as interfaces oferecidas pelo fabricante",
          "A necessária à operação ou administração autorizada",
          "Qualquer interface acessível a visitantes"
        ],
        "correct": 1,
        "explanation": "Interfaces sem finalidade ampliam exposição.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, interfaces e conexões",
        "studyReference": {
          "unit": "iot-text-m1-criterios",
          "label": "Credenciais, interfaces e conexões"
        }
      },
      {
        "prompt": "Um sensor precisa falar somente com o coletor. Qual política escolher?",
        "options": [
          "Permitir administração por qualquer origem",
          "Autorizar todos os destinos internos",
          "Restringir destinos e serviços ao necessário"
        ],
        "correct": 2,
        "explanation": "O fluxo precisa refletir a função.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, interfaces e conexões",
        "studyReference": {
          "unit": "iot-text-m1-criterios",
          "label": "Credenciais, interfaces e conexões"
        }
      },
      {
        "prompt": "Antes de bloquear comunicação externa de um dispositivo, o que verificar?",
        "options": [
          "Somente endereço do usuário",
          "Somente a cor do equipamento",
          "Dependências de atualização e funcionamento"
        ],
        "correct": 2,
        "explanation": "O bloqueio precisa considerar o serviço legítimo.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, interfaces e conexões",
        "studyReference": {
          "unit": "iot-text-m1-criterios",
          "label": "Credenciais, interfaces e conexões"
        }
      },
      {
        "prompt": "Qual teste confirma a correção da câmera?",
        "options": [
          "Gravação normal e interface inacessível a visitantes",
          "Apenas mudança do nome da câmera",
          "Apenas imagem aparecendo no monitor"
        ],
        "correct": 0,
        "explanation": "A proteção e a disponibilidade precisam ser testadas.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, interfaces e conexões",
        "studyReference": {
          "unit": "iot-text-m1-criterios",
          "label": "Credenciais, interfaces e conexões"
        }
      }
    ]
  },
  "iot-video-m1-revisao": {
    "title": "Protegendo a comunicação de sensores"
  },
  "iot-text-m1-revisao": {
    "title": "Firmware, atualizações e ciclo de vida",
    "sections": [
      {
        "title": "Atualizações de firmware e prazo de suporte",
        "text": "Firmware é o software interno que controla as funções do dispositivo. As atualizações do fabricante podem corrigir falhas e mudar comportamentos. Confira se a versão corresponde ao modelo instalado e qual é o prazo de suporte antes de planejar a manutenção.\n\nDois dispositivos com a mesma aparência podem ter revisões internas diferentes. O modelo e a revisão do hardware ajudam a escolher o pacote correto e a evitar interrupções por incompatibilidade."
      },
      {
        "title": "Critérios de compra e manutenção de dispositivos",
        "text": "Uma boa compra considera a manutenção futura. Verifique se o fornecedor informa o período de suporte, oferece atualizações verificáveis e permite recuperar a configuração. Em um conjunto de câmeras, considere também quantas podem ficar temporariamente indisponíveis sem comprometer a cobertura.\n\nCompare também o tempo necessário para manutenção. Atualizar cinquenta sensores individualmente pode exigir várias visitas, enquanto uma central de gestão pode organizar a manutenção por grupos e registrar os resultados."
      },
      {
        "title": "Remoção de dados e vínculos no descarte",
        "text": "Retirar uma câmera da parede não desfaz os vínculos digitais. Identifique gravações que precisam ser preservadas, remova a associação com a conta da organização e siga o procedimento de limpeza do fabricante. Atualize o inventário e confirme que o equipamento antigo não continua autorizado.\n\nUma câmera pode guardar gravações em cartão removível, no gravador local e em uma conta externa. A limpeza do aparelho trata apenas parte desse conjunto. Liste os locais relevantes antes de decidir o destino dos dados."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação é relevante antes de comprar sensores?",
      "options": [
        "Política de atualização e suporte",
        "Apenas preço inicial",
        "Somente a embalagem"
      ],
      "correct": 0,
      "explanation": "Suporte influencia manutenção da proteção durante a vida útil."
    }
  },
  "iot-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de IoT",
    "questions": [
      {
        "prompt": "Qual informação é relevante antes de comprar sensores?",
        "options": [
          "Política de atualização e suporte",
          "Apenas preço inicial",
          "Somente a embalagem"
        ],
        "correct": 0,
        "explanation": "Suporte influencia manutenção da proteção durante a vida útil.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Firmware, atualizações e ciclo de vida",
        "studyReference": {
          "unit": "iot-text-m1-revisao",
          "label": "Firmware, atualizações e ciclo de vida"
        }
      },
      {
        "prompt": "Qual cuidado antecede atualização de firmware?",
        "options": [
          "Instalar arquivo de origem desconhecida",
          "Desativar toda proteção da rede",
          "Verificar origem, compatibilidade e impacto"
        ],
        "correct": 2,
        "explanation": "A atualização precisa ser confiável e adequada ao equipamento.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Firmware, atualizações e ciclo de vida",
        "studyReference": {
          "unit": "iot-text-m1-revisao",
          "label": "Firmware, atualizações e ciclo de vida"
        }
      },
      {
        "prompt": "Um dispositivo ficou sem suporte. O que planejar?",
        "options": [
          "Mitigação temporária e substituição",
          "Retirar o ativo do inventário sem tratá-lo",
          "Acesso irrestrito para facilitar manutenção"
        ],
        "correct": 0,
        "explanation": "Sem suporte, o risco deve ser acompanhado e tratado.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Firmware, atualizações e ciclo de vida",
        "studyReference": {
          "unit": "iot-text-m1-revisao",
          "label": "Firmware, atualizações e ciclo de vida"
        }
      },
      {
        "prompt": "Por que registrar a versão instalada?",
        "options": [
          "Para substituir a autenticação",
          "Para impedir qualquer falha física",
          "Para identificar exposição e confirmar atualização"
        ],
        "correct": 2,
        "explanation": "Inventário de versões apoia manutenção e resposta.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Firmware, atualizações e ciclo de vida",
        "studyReference": {
          "unit": "iot-text-m1-revisao",
          "label": "Firmware, atualizações e ciclo de vida"
        }
      },
      {
        "prompt": "Qual cuidado é necessário antes de descartar uma câmera?",
        "options": [
          "Remover dados, credenciais e vínculos de conta",
          "Reutilizar seu token em outro equipamento",
          "Apagar apenas o nome da câmera"
        ],
        "correct": 0,
        "explanation": "O dispositivo pode armazenar informações sensíveis.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Firmware, atualizações e ciclo de vida",
        "studyReference": {
          "unit": "iot-text-m1-revisao",
          "label": "Firmware, atualizações e ciclo de vida"
        }
      }
    ]
  },
  "iot-video-pratica": {
    "title": "Protegendo um ambiente com dispositivos IoT"
  },
  "iot-text-aprofundamento": {
    "title": "Protocolos, dependências e limitações de IoT",
    "sections": [
      {
        "title": "Comunicação direta e por central local",
        "text": "Alguns sensores se comunicam diretamente com o serviço remoto. Outros enviam dados a uma central local que reúne várias medições. Nesse segundo modelo, a falha da central pode fazer todos os sensores parecerem indisponíveis ao mesmo tempo. O ponto em comum orienta o diagnóstico.\n\nHá ainda uma diferença entre perder a coleta e perder a visualização. Uma central pode continuar recebendo medições enquanto o painel remoto está fora do ar. Verifique se as informações ficaram armazenadas para envio posterior."
      },
      {
        "title": "Dependências de gravação e acesso remoto",
        "text": "Uma câmera pode continuar gravando localmente enquanto o celular deixa de exibir vídeo. Para localizar o problema, separe três funções: captura, armazenamento e transmissão remota. A existência de novas gravações no dispositivo ajuda a restringir a investigação ao caminho de acesso remoto.\n\nPara demonstrar que a gravação continuou, consulte o período correspondente à interrupção. Ver uma imagem ao vivo após o retorno da internet mostra o estado atual, mas não confirma o que aconteceu durante a falha."
      },
      {
        "title": "Riscos de manter equipamentos sem suporte",
        "text": "Um aparelho pode continuar medindo corretamente depois que o fabricante deixa de fornecer correções. Limitar sua comunicação reduz parte da exposição, mas não devolve o suporte perdido. A equipe precisa decidir se a operação temporária é aceitável e estabelecer uma data de substituição.\n\nUma solução temporária precisa de limites claros. Se o equipamento apresentar novos desvios, se a manutenção deixar de ser possível ou se a função se tornar mais crítica, a organização deve reavaliar o prazo planejado."
      }
    ],
    "reviewQuestion": {
      "prompt": "Antes de comprar câmeras, que informação deve orientar a escolha?",
      "options": [
        "Suporte, atualização, troca de credenciais e documentação",
        "Somente o tamanho da embalagem",
        "Apenas a quantidade de efeitos do aplicativo"
      ],
      "correct": 0,
      "explanation": "O ciclo de proteção começa na compra, quando ainda é possível avaliar manutenção e suporte."
    }
  },
  "iot-text-exemplos": {
    "title": "Segmentação e proteção de câmeras e sensores",
    "sections": [
      {
        "title": "Fluxo de vídeo entre câmera, gravador e estação",
        "text": "A câmera envia vídeo ao gravador, e a estação da portaria consulta as imagens disponíveis. O acesso de manutenção segue outro caminho. Essa separação permite que a pessoa acompanhe a entrada do prédio sem receber autorização para apagar gravações ou reconfigurar a câmera.\n\nO desenho muda quando se acrescenta acesso pelo celular. Identifique qual serviço intermedeia a consulta e quem está autorizado a utilizá-lo. A consulta remota passa a ser outra dependência a manter e revisar."
      },
      {
        "title": "Sincronização de horário em redes segmentadas",
        "text": "Depois de separar as redes, a imagem continua chegando, mas o relógio da câmera se atrasa. A equipe verifica que o aparelho perdeu contato com a fonte de horário. Ao restaurar essa comunicação específica, consegue alinhar as gravações com os registros de entrada sem liberar outros serviços.\n\nUm atraso de três minutos pode fazer a gravação mostrar a porta vazia no horário indicado pela catraca. Ao comparar os registros, anote a diferença observada e preserve os horários originais para explicar a correção."
      },
      {
        "title": "Substituição e desativação segura de câmeras",
        "text": "Antes de desligar a câmera antiga, a equipe confirma o enquadramento, o horário e a gravação da nova unidade. Depois retira as permissões do aparelho anterior e trata os dados armazenados. A ordem evita uma interrupção de cobertura e reduz o risco de deixar vínculos ativos.\n\nRegistre também a relação entre o identificador antigo e o novo. Se uma gravação precisar ser consultada depois da troca, a equipe saberá qual equipamento cobria o local na data de interesse."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um sensor parou após uma regra de rede. Qual ação evita uma liberação excessiva?",
      "options": [
        "Liberar qualquer destino interno e externo",
        "Identificar as dependências e autorizar apenas os fluxos necessários",
        "Desativar os registros para reduzir ruído"
      ],
      "correct": 1,
      "explanation": "O cenário mostra que disponibilidade depende de fluxos específicos, como gateway e horário, sem exigir acesso irrestrito."
    }
  },
  "iot-quiz-aplicacao": {
    "title": "Análise de cenários de segurança de IoT"
  },
  "iot-video-m2-demonstracao": {
    "title": "Investigando um dispositivo vulnerável"
  },
  "iot-text-m2-criterios": {
    "title": "Planejamento de redes e manutenção de IoT",
    "sections": [
      {
        "title": "Arquitetura da rede e serviços essenciais",
        "text": "Um mapa de IoT deve mostrar dispositivos, centrais, serviços de horário, energia e acesso à internet. Se todos os sensores dependem de uma mesma central, ela se torna prioridade no plano de continuidade. O mapa ajuda a prever quais funções serão afetadas por uma intervenção.\n\nUma fonte de energia compartilhada pode explicar por que vários dispositivos de fabricantes diferentes param juntos. Mapear a infraestrutura física permite investigar essa hipótese antes de concluir que todos os sensores falharam individualmente."
      },
      {
        "title": "Impacto físico da interrupção de sensores",
        "text": "A interrupção de um sensor pode afetar uma decisão física, como conservar um estoque refrigerado. Antes da manutenção, defina uma forma alternativa de acompanhar a temperatura, quem fará a conferência e como sinalizar que o valor automático está temporariamente indisponível.\n\nSe uma conferência manual substituir temporariamente o sensor, estabeleça intervalos e uma forma de registrar cada resultado. A pessoa do turno seguinte precisa saber qual foi a última medição confiável e quando voltar a verificar."
      },
      {
        "title": "Plano de manutenção e suporte do fabricante",
        "text": "Um plano de manutenção associa cada modelo a uma versão, a um responsável e a uma janela de atualização. Quando vários aparelhos fazem a mesma tarefa, a equipe pode começar por uma unidade e confirmar a operação antes de atualizar as demais.\n\nO planejamento deve incluir o que fazer quando uma atualização não termina. A equipe pode precisar de uma unidade reserva ou de assistência do fornecedor. Descobrir essa dependência durante uma parada aumenta o tempo de indisponibilidade."
      },
      {
        "title": "Testes de funcionamento e isolamento",
        "text": "Para validar o isolamento, confirme que a câmera envia imagens ao gravador e que o painel administrativo permanece inacessível aos visitantes. Um teste só de bloqueio não revelaria se a câmera ficou completamente sem comunicação. Compare o resultado com os fluxos previstos.\n\nRegistre as funções separadamente. A câmera pode enviar vídeo, mas deixar de receber o horário correto. O teste de imagem passaria, enquanto o teste de sincronização revelaria uma falha relevante para a investigação de eventos."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual elemento deve aparecer no desenho de IoT?",
      "options": [
        "Apenas quantidade de sensores",
        "Dispositivos, gateways, serviços e fluxos",
        "Somente localização do monitor"
      ],
      "correct": 1,
      "explanation": "A arquitetura precisa mostrar dependências e comunicação."
    }
  },
  "iot-quiz-m2-criterios": {
    "title": "Decisões de proteção de dispositivos inteligentes",
    "questions": [
      {
        "prompt": "Qual elemento deve aparecer no desenho de IoT?",
        "options": [
          "Apenas quantidade de sensores",
          "Dispositivos, gateways, serviços e fluxos",
          "Somente localização do monitor"
        ],
        "correct": 1,
        "explanation": "A arquitetura precisa mostrar dependências e comunicação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Qual destino é adequado para um sensor que publica dados ao coletor?",
        "options": [
          "Painel de administração de qualquer setor",
          "Todos os servidores corporativos",
          "Coletor autorizado no serviço necessário"
        ],
        "correct": 2,
        "explanation": "A regra segue a finalidade do sensor.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "O dispositivo controla uma função física. O que avaliar antes de bloquear o fluxo?",
        "options": [
          "Somente endereço MAC",
          "Impacto operacional e contingência",
          "Somente volume de tráfego"
        ],
        "correct": 1,
        "explanation": "A segurança digital pode afetar segurança e disponibilidade física.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Qual medida protege interface administrativa?",
        "options": [
          "Rede restrita e identidade autorizada",
          "Acesso público para facilitar suporte",
          "Credencial compartilhada entre visitantes"
        ],
        "correct": 0,
        "explanation": "Administração precisa de controle específico.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "O equipamento perdeu suporte. Qual decisão temporária é mais adequada?",
        "options": [
          "Ignorar até falhar fisicamente",
          "Liberar internet irrestrita",
          "Isolar conforme necessidade e planejar substituição"
        ],
        "correct": 2,
        "explanation": "Isolamento reduz exposição enquanto se trata o risco.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Qual dado ajuda a planejar manutenção?",
        "options": [
          "Somente velocidade do Wi-Fi",
          "Versão, suporte, criticidade e responsável",
          "Somente a cor do dispositivo"
        ],
        "correct": 1,
        "explanation": "Esses dados orientam prioridade e janela.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Após segmentar, a câmera deixou de gravar. Qual ação inicial?",
        "options": [
          "Investigar o caminho aprovado até o gravador",
          "Desligar permanentemente a câmera",
          "Liberar todos os destinos imediatamente"
        ],
        "correct": 0,
        "explanation": "Identificar dependência permite correção restrita.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Qual teste negativo cabe ao cenário?",
        "options": [
          "Visitante tenta abrir administração e é bloqueado",
          "Técnico autorizado consulta estado",
          "Gravador recebe vídeo autorizado"
        ],
        "correct": 0,
        "explanation": "O teste avalia acesso que deve ser negado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Um novo gateway altera o destino dos sensores. O que atualizar?",
        "options": [
          "Matriz de comunicação, regras e inventário",
          "Somente nome do painel",
          "Apenas o horário do backup"
        ],
        "correct": 0,
        "explanation": "A arquitetura e as regras precisam refletir mudança.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      },
      {
        "prompt": "Qual evidência confirma substituição segura?",
        "options": [
          "Apenas nota fiscal de compra",
          "Apenas desligamento visual do antigo",
          "Novo dispositivo validado e acessos antigos encerrados"
        ],
        "correct": 2,
        "explanation": "A substituição inclui funcionamento e encerramento de vínculos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de redes e manutenção de IoT",
        "studyReference": {
          "unit": "iot-text-m2-criterios",
          "label": "Planejamento de redes e manutenção de IoT"
        }
      }
    ]
  },
  "iot-video-m2-revisao": {
    "title": "Validando a comunicação de dispositivos"
  },
  "iot-text-m2-revisao": {
    "title": "Monitoramento e substituição segura",
    "sections": [
      {
        "title": "Frequência de comunicação e desvios de comportamento",
        "text": "Se um sensor transmite uma vez por minuto, dez minutos de silêncio exigem atenção. Uma mudança na frequência também pode resultar de uma configuração aprovada. Compare o novo padrão com o histórico do aparelho e o calendário de manutenção antes de classificar o desvio.\n\nEm dez minutos, o coletor espera cerca de dez leituras de um sensor configurado para transmitir uma vez por minuto. Se todas chegarem juntas ao final do período, a contagem estará correta, mas houve atraso na entrega."
      },
      {
        "title": "Manutenção programada e sinais de incidente",
        "text": "Durante uma atualização, é esperado que o aparelho pare de responder por algum tempo. O retorno deve ocorrer na janela prevista, com a versão e os destinos de comunicação esperados. Se o comportamento continuar diferente, registre a divergência para investigação.\n\nUma mudança planejada em um grupo pequeno também cria uma referência. Se aparelhos fora do grupo pararem de responder na mesma janela, confira se eles dependem de um recurso compartilhado que foi afetado pela intervenção."
      },
      {
        "title": "Critérios para substituir equipamentos antigos",
        "text": "A substituição ganha prioridade quando o dispositivo deixou de receber correções, está muito exposto ou sustenta uma função essencial sem alternativa. A equipe compara o custo de mantê-lo protegido temporariamente com o risco de falha e o prazo para instalar o substituto.\n\nO prazo de compra entra nessa decisão. Se a reposição exige três meses e o suporte termina em quatro, adiar a escolha por dois meses pode criar um período sem cobertura antes da chegada do novo aparelho."
      },
      {
        "title": "Rede escolar: separação de câmeras e sensores",
        "text": "Em uma escola, as câmeras enviam imagens ao gravador e os sensores de temperatura enviam dados ao coletor. Nenhuma dessas tarefas exige comunicação livre entre os dois grupos. A equipe separa os fluxos, mantém as dependências necessárias e confirma que vídeo e medições continuam disponíveis.\n\nNa manutenção de um gravador, os sensores devem continuar enviando leituras se realmente forem independentes. Se as medições pararem, a equipe descobriu uma dependência ausente no mapa e precisa registrá-la."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação ajuda a identificar um destino inesperado?",
      "options": [
        "Somente fabricante do aparelho",
        "Apenas quantidade de imagens gravadas",
        "Matriz de comunicação autorizada"
      ],
      "correct": 2,
      "explanation": "A matriz permite comparar fluxo observado e esperado."
    }
  },
  "iot-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança de IoT",
    "questions": [
      {
        "prompt": "Qual informação ajuda a identificar um destino inesperado?",
        "options": [
          "Somente fabricante do aparelho",
          "Apenas quantidade de imagens gravadas",
          "Matriz de comunicação autorizada"
        ],
        "correct": 2,
        "explanation": "A matriz permite comparar fluxo observado e esperado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Uma câmera tenta acessar rede administrativa sem finalidade. Como tratar?",
        "options": [
          "Permitir porque a câmera é interna",
          "Preservar registro, investigar e restringir o fluxo conforme política",
          "Apagar os logs para eliminar o alerta"
        ],
        "correct": 1,
        "explanation": "O fluxo incompatível precisa de análise e contenção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Horários de dois dispositivos divergem. Qual problema surge?",
        "options": [
          "Dificuldade de correlacionar eventos",
          "Criptografia automaticamente inválida",
          "Todas as senhas são redefinidas"
        ],
        "correct": 0,
        "explanation": "Horários inconsistentes complicam a reconstrução.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Um sensor fica indisponível. Qual investigação é adequada?",
        "options": [
          "Presumir invasão sem evidência",
          "Somente remover a credencial do administrador",
          "Energia, conectividade, regras e estado do dispositivo"
        ],
        "correct": 2,
        "explanation": "Existem causas técnicas e de segurança que precisam ser diferenciadas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Qual cuidado é importante ao conter dispositivo crítico?",
        "options": [
          "Desligá-lo sempre sem plano",
          "Aumentar permissões de administração",
          "Coordenar com responsáveis e preservar função segura"
        ],
        "correct": 2,
        "explanation": "A contenção precisa considerar o impacto físico.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Qual medida mantém controle após fim de suporte?",
        "options": [
          "Mitigação acompanhada e plano de substituição",
          "Acesso permanente de manutenção pública",
          "Remover registros de versão"
        ],
        "correct": 0,
        "explanation": "O risco deve ser tratado ao longo do tempo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Antes de substituir o gateway, qual verificação fazer?",
        "options": [
          "Testar alternativa e fluxos dependentes",
          "Desligar o coletor sem aviso",
          "Copiar todos os segredos sem revisão"
        ],
        "correct": 0,
        "explanation": "Testes protegem a operação durante migração.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "O dispositivo antigo ainda aparece em conta de nuvem. O que fazer?",
        "options": [
          "Compartilhar a conta com o próximo usuário",
          "Manter porque foi desligado fisicamente",
          "Encerrar seu vínculo e revogar credenciais"
        ],
        "correct": 2,
        "explanation": "Vínculos digitais podem persistir após retirada física.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Qual informação deve ser registrada ao descartar o equipamento?",
        "options": [
          "Somente cor do equipamento",
          "Responsável, tratamento de dados e destinação",
          "Somente data da compra"
        ],
        "correct": 1,
        "explanation": "O registro demonstra encerramento controlado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      },
      {
        "prompt": "Qual conjunto de evidências indica melhoria na escola?",
        "options": [
          "Regras testadas, horários coerentes e fluxo legítimo preservado",
          "Apenas menor quantidade de alertas",
          "Apenas compra de novos sensores"
        ],
        "correct": 0,
        "explanation": "Efetividade exige validação da proteção e do funcionamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Monitoramento e substituição segura",
        "studyReference": {
          "unit": "iot-text-m2-revisao",
          "label": "Monitoramento e substituição segura"
        }
      }
    ]
  },
  "ofensiva-video": {
    "title": "Introdução à segurança ofensiva"
  },
  "ofensiva-text": {
    "title": "Fundamentos dos testes de segurança autorizados",
    "sections": [
      {
        "title": "Introdução aos testes de segurança autorizados",
        "text": "Uma avaliação de segurança autorizada verifica se os controles de uma organização atendem a critérios definidos. Antes de começar, as partes registram quais sistemas estão incluídos, quem responde por eles e quais limites devem ser respeitados.\n\nUma empresa autoriza uma avaliação do portal de treinamento. O portal usa um serviço de pagamentos de terceiros. Essa conexão não estende a autorização ao fornecedor. A equipe mantém o serviço externo fora da avaliação e documenta a dependência.\n\nO resultado esperado é uma decisão de melhoria. Antes de aceitar o trabalho, o responsável precisa saber qual dúvida será esclarecida, qual evidência será suficiente e quais partes do ambiente ficarão fora da conclusão."
      },
      {
        "title": "Objetivos e critérios de uma avaliação",
        "text": "Um objetivo útil permite comparar uma expectativa com uma evidência. Em vez de pedir que a equipe “avalie a segurança”, a organização pode perguntar se toda concessão administrativa do trimestre tem uma aprovação registrada. Essa pergunta define o período, os documentos necessários e o critério de análise.\n\nO objetivo determina a unidade de análise. Ao estudar concessões de privilégios, conte as decisões de concessão, não apenas o número de funcionários. Uma mesma pessoa pode ter recebido permissões diferentes em datas distintas."
      },
      {
        "title": "Evidências para correção de falhas",
        "text": "Um achado precisa explicar o que era esperado, o que foi observado e qual consequência pode surgir. “Dois registros da amostra não mostram o aprovador” indica uma diferença verificável. A equipe consegue revisar o processo sem expor dados pessoais desnecessários no relatório.\n\nPara tornar o relato útil, inclua a quantidade de registros examinados. Dois casos em uma amostra de cinco e dois em uma amostra de quinhentos representam proporções distintas, embora possam exigir a mesma correção individual."
      },
      {
        "title": "Gestão de riscos durante a avaliação",
        "text": "O trabalho de avaliação também pode afetar pessoas e serviços. Se surgir informação de outro cliente, a equipe deve saber interromper a análise, restringir a circulação do material e avisar o contato autorizado. Decidir isso antecipadamente reduz improvisos em situações delicadas.\n\nCombine também como registrar uma pausa. Horário, motivo, pessoa avisada e decisão tomada ajudam a equipe a explicar por que uma parte do trabalho ficou pendente e quais condições precisam mudar."
      },
      {
        "title": "Escopo, documentação e reteste",
        "text": "O escopo delimita o trabalho, as evidências sustentam o relatório e o reteste verifica o resultado da correção. Se a falha era a ausência de aprovação registrada, publicar uma política nova é apenas uma etapa. A confirmação depende de registros posteriores que atendam ao critério.\n\nUma boa prática é conservar o critério de sucesso junto ao achado. Se a equipe mudar o critério durante a correção, registre o motivo e a aprovação. Isso permite distinguir uma melhoria efetiva de uma simples mudança de expectativa."
      }
    ],
    "reviewQuestion": {
      "prompt": "Você encontra um sistema fora do escopo contratado. O que fazer?",
      "options": [
        "Testar imediatamente",
        "Registrar e solicitar autorização antes de testar",
        "Publicar a suspeita sem verificar"
      ],
      "correct": 1,
      "explanation": "A autorização tem limites. Um sistema adicional precisa ser incluído no acordo antes de ser testado."
    }
  },
  "ofensiva-quiz": {
    "title": "Teste seus conhecimentos sobre Pentesting"
  },
  "ofensiva-video-m1-demonstracao": {
    "title": "Entendendo as etapas de uma avaliação"
  },
  "ofensiva-text-m1-criterios": {
    "title": "Escopo, autorização e regras de engajamento",
    "sections": [
      {
        "title": "Autorização formal e ativos abrangidos",
        "text": "A autorização deve identificar quem concedeu a permissão, quais recursos estão abrangidos e em que período o trabalho pode ocorrer. Um nome comercial pode reunir vários sistemas de responsáveis distintos. Por isso, uma autorização genérica para avaliar “a plataforma” pode deixar dúvidas que precisam ser resolvidas antes do início.\n\nUm ambiente de treinamento pode ter nome parecido com o serviço de produção. Para evitar interpretações divergentes, use as identificações oficiais fornecidas pelo responsável e esclareça qualquer ambiguidade antes da avaliação."
      },
      {
        "title": "Limites operacionais e critérios de interrupção",
        "text": "As regras de engajamento traduzem a autorização em limites de trabalho. Elas incluem horários, atividades permitidas, cuidados com os dados e motivos para interromper a avaliação. Uma condição de parada só é útil quando todos sabem a quem comunicar o fato e quem pode autorizar a retomada.\n\nConsidere a hipótese de o contato principal ficar indisponível. Uma pessoa substituta com autoridade definida evita que o trabalho prossiga por falta de orientação ou fique parado sem necessidade."
      },
      {
        "title": "Portal de treinamento: limites de horário e escopo",
        "text": "Uma instituição autoriza a avaliação do portal de treinamento das 14h às 16h. Durante o trabalho aparece uma referência ao portal financeiro. Como ele não está no acordo, a equipe registra a dependência sem ampliar a avaliação. Às 16h, qualquer pendência exige uma nova definição de prazo.\n\nÀs 15h55, a equipe percebe que não conseguirá concluir a revisão prevista. A saída adequada é registrar a parte examinada, informar a pendência e combinar outra janela. A proximidade do fim não amplia a autorização."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma aplicação está pública na internet. Isso autoriza teste de segurança?",
      "options": [
        "Não, é necessário autorização e escopo explícito",
        "Sim, quando não exige login",
        "Sim, durante horário comercial"
      ],
      "correct": 0,
      "explanation": "Disponibilidade pública não equivale a autorização."
    }
  },
  "ofensiva-quiz-m1-criterios": {
    "title": "Identifique os limites de um teste",
    "questions": [
      {
        "prompt": "Uma aplicação está pública na internet. Isso autoriza teste de segurança?",
        "options": [
          "Não, é necessário autorização e escopo explícito",
          "Sim, quando não exige login",
          "Sim, durante horário comercial"
        ],
        "correct": 0,
        "explanation": "Disponibilidade pública não equivale a autorização.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Escopo, autorização e regras de engajamento",
        "studyReference": {
          "unit": "ofensiva-text-m1-criterios",
          "label": "Escopo, autorização e regras de engajamento"
        }
      },
      {
        "prompt": "Qual item deve constar nas regras de engajamento?",
        "options": [
          "Somente a marca das ferramentas",
          "Condições de interrupção e contatos",
          "Somente quantidade de páginas do relatório"
        ],
        "correct": 1,
        "explanation": "As condições orientam o tratamento de situações inesperadas.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Escopo, autorização e regras de engajamento",
        "studyReference": {
          "unit": "ofensiva-text-m1-criterios",
          "label": "Escopo, autorização e regras de engajamento"
        }
      },
      {
        "prompt": "Foi encontrado um sistema fora do escopo. Qual decisão?",
        "options": [
          "Incluir o sistema no relatório como falha confirmada",
          "Testar rapidamente para confirmar impacto",
          "Registrar a descoberta e solicitar orientação"
        ],
        "correct": 2,
        "explanation": "A autorização não pode ser ampliada unilateralmente.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Escopo, autorização e regras de engajamento",
        "studyReference": {
          "unit": "ofensiva-text-m1-criterios",
          "label": "Escopo, autorização e regras de engajamento"
        }
      },
      {
        "prompt": "O serviço apresenta instabilidade durante o teste. O que fazer?",
        "options": [
          "Continuar para obter mais evidências",
          "Ocultar o problema no relatório",
          "Interromper ações relevantes e avisar o responsável"
        ],
        "correct": 2,
        "explanation": "Os limites operacionais exigem comunicação e contenção do impacto.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Escopo, autorização e regras de engajamento",
        "studyReference": {
          "unit": "ofensiva-text-m1-criterios",
          "label": "Escopo, autorização e regras de engajamento"
        }
      },
      {
        "prompt": "O período autorizado terminou. Qual conduta?",
        "options": [
          "Trocar de conta para retomar",
          "Continuar enquanto o portal estiver disponível",
          "Encerrar ações e solicitar extensão se necessária"
        ],
        "correct": 2,
        "explanation": "A janela temporal faz parte da autorização.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Escopo, autorização e regras de engajamento",
        "studyReference": {
          "unit": "ofensiva-text-m1-criterios",
          "label": "Escopo, autorização e regras de engajamento"
        }
      }
    ]
  },
  "ofensiva-video-m1-revisao": {
    "title": "Como documentar uma vulnerabilidade"
  },
  "ofensiva-text-m1-revisao": {
    "title": "Evidências, impacto e relatórios técnicos",
    "sections": [
      {
        "title": "Coleta mínima de evidências",
        "text": "A evidência deve ser suficiente para sustentar a conclusão e limitada ao que é necessário. Se uma amostra sem nomes demonstra a falta de aprovação, copiar cadastros inteiros não melhora a análise. O relatório deve indicar a origem e a data do registro e restringir o acesso ao material original.\n\nUm trecho com identificadores fictícios pode explicar o problema no relatório distribuído à gestão. Quando houver necessidade de preservar o original, mantenha-o sob controle de acesso e faça referência a ele apenas para os responsáveis autorizados."
      },
      {
        "title": "Classificação do impacto e da prioridade",
        "text": "Impacto descreve o dano possível. Prioridade indica a ordem em que a organização deve agir, considerando também a exposição, a urgência e os controles existentes. A mesma ausência de registro pode ter consequências diferentes em uma conta de demonstração e em uma conta que autoriza pagamentos.\n\nUse a linguagem do serviço afetado. Em vez de classificar um achado apenas como grave, explique se ele dificulta a prestação de contas, interrompe uma operação ou expõe informações. Essa descrição permite discutir a urgência com quem decide."
      },
      {
        "title": "Estrutura de um relatório de segurança",
        "text": "Um relatório começa pela decisão que o leitor precisa tomar. Apresente o escopo, resuma o achado e explique sua consequência. Em seguida, relacione a evidência ao critério, indique uma medida corretiva e descreva como a equipe poderá confirmar o resultado.\n\nDiferencie recomendação de evidência. “Duas solicitações estavam sem aprovação visível” descreve a observação. “Tornar o aprovador um campo obrigatório” propõe uma mudança que ainda precisa ser avaliada pelo responsável."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual evidência é adequada para demonstrar uma falha?",
      "options": [
        "Apenas afirmar que uma ferramenta achou erro",
        "Coletar todos os dados disponíveis",
        "A mínima necessária, contextualizada e protegida"
      ],
      "correct": 2,
      "explanation": "A evidência deve sustentar a conclusão sem exposição desnecessária."
    }
  },
  "ofensiva-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de segurança ofensiva",
    "questions": [
      {
        "prompt": "Qual evidência é adequada para demonstrar uma falha?",
        "options": [
          "Apenas afirmar que uma ferramenta achou erro",
          "Coletar todos os dados disponíveis",
          "A mínima necessária, contextualizada e protegida"
        ],
        "correct": 2,
        "explanation": "A evidência deve sustentar a conclusão sem exposição desnecessária.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Evidências, impacto e relatórios técnicos",
        "studyReference": {
          "unit": "ofensiva-text-m1-revisao",
          "label": "Evidências, impacto e relatórios técnicos"
        }
      },
      {
        "prompt": "Uma hipótese ainda não foi confirmada. Como registrar?",
        "options": [
          "Como vulnerabilidade comprovada",
          "Omitir qualquer menção à incerteza",
          "Como hipótese com limites e próximos passos"
        ],
        "correct": 2,
        "explanation": "O relatório precisa separar observação de conclusão.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Evidências, impacto e relatórios técnicos",
        "studyReference": {
          "unit": "ofensiva-text-m1-revisao",
          "label": "Evidências, impacto e relatórios técnicos"
        }
      },
      {
        "prompt": "Qual fator influencia a prioridade?",
        "options": [
          "Quantidade de ferramentas utilizadas",
          "Somente nome conhecido da falha",
          "Impacto, exposição e contexto do ativo"
        ],
        "correct": 2,
        "explanation": "Prioridade acompanha risco concreto.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Evidências, impacto e relatórios técnicos",
        "studyReference": {
          "unit": "ofensiva-text-m1-revisao",
          "label": "Evidências, impacto e relatórios técnicos"
        }
      },
      {
        "prompt": "Que conteúdo torna o relatório técnico acionável?",
        "options": [
          "Apenas gráfico de quantidade de testes",
          "Condição, evidência, impacto e recomendação",
          "Apenas lista de comandos usados"
        ],
        "correct": 1,
        "explanation": "A equipe precisa saber o que corrigir e como verificar.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Evidências, impacto e relatórios técnicos",
        "studyReference": {
          "unit": "ofensiva-text-m1-revisao",
          "label": "Evidências, impacto e relatórios técnicos"
        }
      },
      {
        "prompt": "Qual reteste verifica correção de autorização?",
        "options": [
          "Verificar apenas remoção de um botão",
          "Testar acesso legítimo e negar acesso indevido",
          "Testar somente a conta administradora"
        ],
        "correct": 1,
        "explanation": "Correção deve ser validada no limite de segurança.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Evidências, impacto e relatórios técnicos",
        "studyReference": {
          "unit": "ofensiva-text-m1-revisao",
          "label": "Evidências, impacto e relatórios técnicos"
        }
      }
    ]
  },
  "ofensiva-video-pratica": {
    "title": "Conduzindo uma avaliação em ambiente controlado"
  },
  "ofensiva-text-aprofundamento": {
    "title": "Métodos e limites dos testes de segurança",
    "sections": [
      {
        "title": "Revisão documental, entrevista e demonstração",
        "text": "Uma política informa o que deveria acontecer. Uma entrevista esclarece como a equipe entende a tarefa. Uma demonstração autorizada mostra o comportamento observado naquele cenário. Se as três fontes divergirem, registre a diferença e procure evidências adicionais antes de atribuir uma causa.\n\nSe a política exigir dupla aprovação e uma entrevista mencionar apenas uma pessoa, a diferença gera uma pergunta para a revisão. Pode haver uma segunda decisão automática ou uma etapa registrada em outra ferramenta."
      },
      {
        "title": "Limites das conclusões por amostragem",
        "text": "Em uma amostra de vinte solicitações, duas não mostram aprovação. É possível afirmar que 10% da amostra não apresentam esse registro. Para concluir que as decisões nunca foram aprovadas, seria necessário descartar outras fontes válidas. Para estimar a situação da organização inteira, seria preciso avaliar a representatividade da amostra.\n\nA seleção da amostra também influencia a conclusão. Examinar apenas solicitações feitas durante o expediente pode deixar de fora o processo usado no plantão. Declare esse limite antes de comparar os resultados entre equipes."
      },
      {
        "title": "Encerramento da janela autorizada",
        "text": "Quando a janela autorizada termina, a equipe interrompe o trabalho e registra as questões em aberto. O relatório distingue o que foi avaliado do que ficou pendente. Um item sem avaliação não deve aparecer como aprovado nem como reprovado.\n\nUma pendência bem descrita informa o objetivo que ficou aberto, a razão da interrupção e a evidência que ainda falta. Isso reduz o risco de outra equipe interpretar a ausência de achados como prova de conformidade."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma evidência mínima demonstra a falha. Qual decisão respeita proporcionalidade?",
      "options": [
        "Copiar todos os documentos disponíveis",
        "Publicar o material para obter confirmação",
        "Encerrar a coleta desnecessária e documentar o resultado"
      ],
      "correct": 2,
      "explanation": "Demonstrar impacto não exige ampliar exposição além do mínimo autorizado."
    }
  },
  "ofensiva-text-exemplos": {
    "title": "Preparação, documentação e reteste",
    "sections": [
      {
        "title": "Papéis e decisões em um exercício de mesa",
        "text": "Um exercício de mesa permite ensaiar decisões sem tocar no serviço real. Distribua os papéis de responsável pelo serviço, avaliador e contato de emergência. Diante de uma indisponibilidade fictícia, cada participante explica quem pode suspender o trabalho e quem decide a retomada.\n\nDurante a conversa, apresente uma mudança fictícia: o responsável principal saiu de férias. Peça que o grupo identifique o substituto e o canal de comunicação. Se as respostas divergirem, o plano precisa de uma atualização."
      },
      {
        "title": "Tratamento de informações fora do escopo",
        "text": "A equipe recebe um anexo referente a outro cliente. Como esse material está fora do acordo, interrompe a análise do anexo e comunica o recebimento ao responsável. O registro da ocorrência descreve a limitação sem reproduzir as informações alheias.\n\nLimitar a circulação inclui evitar cópias em canais de conversa ou anexos de relatórios gerais. A pessoa autorizada a tratar a ocorrência deve orientar o destino do arquivo conforme o acordo de proteção de dados."
      },
      {
        "title": "Verificação das medidas corretivas",
        "text": "Uma nova política passou a exigir o nome do aprovador. Para verificar a correção, a equipe examina uma amostra posterior à mudança e confere se as decisões podem ser atribuídas aos responsáveis. Se ainda houver exceções, o relatório indica quais continuam abertas.\n\nObserve a diferença entre o campo estar preenchido e a aprovação ser válida. Um nome genérico pode atender à exigência visual do formulário sem identificar quem realmente tomou a decisão."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um cliente pede avaliação de um sistema sem definir alvos. Qual primeiro passo?",
      "options": [
        "Formalizar escopo, autorização e limites antes dos testes",
        "Começar por qualquer sistema público da empresa",
        "Testar primeiro e pedir autorização depois"
      ],
      "correct": 0,
      "explanation": "A leitura coloca autorização e delimitação como condição prévia para uma avaliação ofensiva."
    }
  },
  "ofensiva-quiz-aplicacao": {
    "title": "Análise de cenários de segurança ofensiva"
  },
  "ofensiva-video-m2-demonstracao": {
    "title": "Investigando uma vulnerabilidade em laboratório"
  },
  "ofensiva-text-m2-criterios": {
    "title": "Planejamento de avaliações autorizadas",
    "sections": [
      {
        "title": "Escolha do método conforme o objetivo",
        "text": "A escolha do método depende da pergunta. Uma revisão documental ajuda a verificar se existe uma política. Para saber se ela orienta decisões no cotidiano, pode ser necessário comparar registros de execução e ouvir os responsáveis. Declare os limites de cada fonte ao apresentar a conclusão.\n\nQuando a pergunta é sobre frequência, uma entrevista isolada tem alcance limitado. Registros de um período definido ajudam a dimensionar a ocorrência. As entrevistas podem então explicar por que os casos se concentram em determinado turno."
      },
      {
        "title": "Responsabilidades e condições da avaliação",
        "text": "Um plano de avaliação associa cada objetivo a um responsável, a uma fonte de evidência e a um prazo. Ele também define quem receberá o relatório e como o material será protegido. Se uma condição essencial não estiver disponível, o plano identifica quem pode resolver a pendência.\n\nO plano também precisa dizer quem guarda o material depois da entrega e por quanto tempo. Decidir isso no início evita que documentos de avaliação permaneçam indefinidamente em pastas de trabalho."
      },
      {
        "title": "Separação de dados entre contas fictícias",
        "text": "Em um ambiente didático, duas contas fictícias representam pessoas com registros distintos. O critério de aprovação estabelece que cada pessoa deve consultar apenas seus próprios dados. A equipe compara o resultado da demonstração autorizada com essa regra e registra as diferenças sem recorrer a dados reais.\n\nO resultado esperado tem duas partes: cada pessoa consulta os dados que lhe pertencem e as informações da outra permanecem protegidas. Um serviço indisponível para ambas não demonstra que a separação funciona."
      },
      {
        "title": "Comunicação de mudanças e pausas",
        "text": "Uma mudança de horário, responsável ou ambiente pode alterar as condições de segurança combinadas. A equipe registra o pedido, identifica o que ele afeta e aguarda a confirmação de quem tem autoridade para aprová-lo. O registro de retomada explica o que mudou e a partir de quando.\n\nUma comunicação de pausa deve informar o que foi interrompido e quem continua responsável pelo serviço. Na retomada, a equipe confirma se ainda está dentro da janela autorizada e registra as restrições que permanecem."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual método se adequa à busca ampla de condições vulneráveis?",
      "options": [
        "Gestão de identidade cotidiana",
        "Recuperação de backups",
        "Avaliação de vulnerabilidades"
      ],
      "correct": 2,
      "explanation": "A avaliação identifica e prioriza condições a investigar."
    }
  },
  "ofensiva-quiz-m2-criterios": {
    "title": "Decisões durante testes de segurança",
    "questions": [
      {
        "prompt": "Qual método se adequa à busca ampla de condições vulneráveis?",
        "options": [
          "Gestão de identidade cotidiana",
          "Recuperação de backups",
          "Avaliação de vulnerabilidades"
        ],
        "correct": 2,
        "explanation": "A avaliação identifica e prioriza condições a investigar.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Qual pergunta pode orientar um exercício Red Team autorizado?",
        "options": [
          "Qual é a marca do firewall?",
          "Quantos usuários usam a aplicação por dia?",
          "Como a organização detecta e responde a um objetivo simulado?"
        ],
        "correct": 2,
        "explanation": "O exercício avalia capacidades de defesa conforme objetivos acordados.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Qual informação permite decidir se uma ação está autorizada?",
        "options": [
          "Escopo e regras de engajamento",
          "A publicidade do domínio",
          "O resultado de uma busca"
        ],
        "correct": 0,
        "explanation": "A autorização é definida pelo acordo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Qual material é preferível para testar separação de registros?",
        "options": [
          "Credenciais de funcionários emprestadas",
          "Dados pessoais reais sem necessidade",
          "Dados sintéticos e contas de teste aprovadas"
        ],
        "correct": 2,
        "explanation": "Dados sintéticos reduzem impacto e preservam o objetivo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Uma conta acessa um registro sintético indevido. Qual ação?",
        "options": [
          "Procurar todo o conjunto de dados reais",
          "Registrar evidência mínima e comunicar",
          "Alterar registros para ampliar o efeito"
        ],
        "correct": 1,
        "explanation": "A demonstração já sustenta a condição observada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "O responsável solicita incluir outro ambiente durante uma reunião. Como proceder?",
        "options": [
          "Usar a autorização anterior para qualquer ambiente",
          "Documentar e confirmar a autorização e seus limites antes de testar",
          "Iniciar imediatamente sem atualização de escopo"
        ],
        "correct": 1,
        "explanation": "A ampliação precisa ser formalmente definida.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Um teste não produziu resultados. Qual conclusão é legítima?",
        "options": [
          "O sistema está totalmente seguro",
          "A condição não foi confirmada nesse escopo e período",
          "A equipe pode testar serviços externos"
        ],
        "correct": 1,
        "explanation": "O resultado tem limites de método e observação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Qual situação aciona a condição de interrupção?",
        "options": [
          "Instabilidade relevante durante a avaliação",
          "O encerramento de uma reunião",
          "Uma recomendação já registrada"
        ],
        "correct": 0,
        "explanation": "O teste deve respeitar limites de impacto.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Qual deve ser o conteúdo de uma recomendação de autorização?",
        "options": [
          "Aumentar o número de usuários de teste",
          "Apenas esconder a rota na interface",
          "Verificar permissão no recurso e testar perfis"
        ],
        "correct": 2,
        "explanation": "A correção precisa atuar no limite de segurança.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      },
      {
        "prompt": "Quando agendar reteste?",
        "options": [
          "Sem comunicar ao responsável",
          "Antes de qualquer correção",
          "Depois de corrigir, com autorização e critérios definidos"
        ],
        "correct": 2,
        "explanation": "O reteste verifica o tratamento realizado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de avaliações autorizadas",
        "studyReference": {
          "unit": "ofensiva-text-m2-criterios",
          "label": "Planejamento de avaliações autorizadas"
        }
      }
    ]
  },
  "ofensiva-video-m2-revisao": {
    "title": "Validando a correção de vulnerabilidades"
  },
  "ofensiva-text-m2-revisao": {
    "title": "Relatórios, recomendações e retestes",
    "sections": [
      {
        "title": "Relatórios para gestores e equipes técnicas",
        "text": "A gestão precisa entender o impacto e decidir prioridades. A equipe técnica precisa conhecer o comportamento observado e o resultado esperado após a correção. As duas versões do relatório podem usar níveis de detalhe diferentes, desde que apresentem a mesma evidência e as mesmas limitações.\n\nPara um gestor, “aprovações sem identificação dificultam apurar mudanças” descreve a consequência. Para a equipe do sistema, a mesma conclusão precisa indicar qual registro deveria conter a identificação e como conferir a correção."
      },
      {
        "title": "Rastreabilidade entre achados e riscos",
        "text": "Rastreabilidade é a possibilidade de acompanhar o caminho de uma conclusão até sua evidência. Um identificador liga o achado ao requisito, ao registro observado, à decisão de tratamento e à verificação posterior. Isso facilita a revisão mesmo quando muda a equipe responsável.\n\nUma referência estável permite que duas pessoas discutam o mesmo achado sem copiar informações sensíveis entre documentos. Também ajuda a diferenciar um caso reaberto de um novo caso com sintomas semelhantes."
      },
      {
        "title": "Critérios de reteste e encerramento",
        "text": "O reteste compara o resultado posterior à correção com o critério original. Se a mudança resolveu apenas parte do problema, registre a parte confirmada e a condição que continua pendente. A entrega de uma nova versão, isoladamente, não demonstra que o requisito foi atendido.\n\nVale distinguir três estados: a correção foi entregue, foi verificada ou continua pendente. Um relatório que usa somente “concluído” pode misturar o fim do desenvolvimento com a confirmação independente do resultado."
      },
      {
        "title": "Correção de autorização ou mudança apenas visual?",
        "text": "Uma equipe removeu da tela um botão que não deveria aparecer para determinado perfil. A interface ficou coerente, mas o requisito dizia que a operação precisava ser recusada pelo serviço. Sem evidência dessa recusa, a correção visual não basta para encerrar o achado.\n\nO responsável pelo produto pode demonstrar a mudança visual, enquanto o registro de decisão do serviço comprova a autorização. A conclusão deve indicar qual dessas evidências foi apresentada e qual requisito ela realmente cobre."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual é o objetivo do resumo executivo?",
      "options": [
        "Comunicar riscos, impactos e prioridades",
        "Exibir credenciais de teste",
        "Listar todo o código da aplicação"
      ],
      "correct": 0,
      "explanation": "O resumo apoia decisões sem detalhes desnecessários."
    }
  },
  "ofensiva-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança ofensiva",
    "questions": [
      {
        "prompt": "Qual é o objetivo do resumo executivo?",
        "options": [
          "Comunicar riscos, impactos e prioridades",
          "Exibir credenciais de teste",
          "Listar todo o código da aplicação"
        ],
        "correct": 0,
        "explanation": "O resumo apoia decisões sem detalhes desnecessários.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Qual informação facilita corrigir um achado?",
        "options": [
          "Quantidade de capturas feitas",
          "Condição reproduzível, evidência e limite esperado",
          "Somente título genérico da vulnerabilidade"
        ],
        "correct": 1,
        "explanation": "A equipe precisa entender a condição e o objetivo da correção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Uma vulnerabilidade foi aceita temporariamente. O que acompanhar?",
        "options": [
          "Excluir do controle de riscos",
          "Somente o título do relatório",
          "Decisão, prazo, responsável e risco residual"
        ],
        "correct": 2,
        "explanation": "Aceitação não elimina a necessidade de acompanhamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Por que atribuir identificador ao achado?",
        "options": [
          "Relacionar evidência, correção e reteste",
          "Substituir a avaliação técnica",
          "Tornar o impacto automaticamente crítico"
        ],
        "correct": 0,
        "explanation": "O identificador garante rastreabilidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "O botão sumiu após correção. Qual teste ainda é necessário?",
        "options": [
          "Verificar autorização efetiva na requisição",
          "Testar a impressão do relatório",
          "Conferir somente a imagem da tela"
        ],
        "correct": 0,
        "explanation": "O servidor deve negar acesso indevido independentemente da interface.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "A conta legítima deve continuar acessando seu registro. Qual tipo de teste é esse?",
        "options": [
          "Negativo de autorização",
          "Verificação de escopo inicial",
          "Positivo de funcionamento autorizado"
        ],
        "correct": 2,
        "explanation": "A correção deve preservar o uso legítimo.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "O ambiente está indisponível no reteste. Qual conclusão?",
        "options": [
          "Não foi possível verificar a correção",
          "A falha foi agravada por definição",
          "A falha está resolvida porque não reproduziu"
        ],
        "correct": 0,
        "explanation": "Indisponibilidade não comprova resultado de segurança.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Uma condição foi corrigida em leitura, mas persiste na edição. Qual status?",
        "options": [
          "Encerrado sem condições",
          "Fora de escopo automaticamente",
          "Correção parcial com risco ainda pendente"
        ],
        "correct": 2,
        "explanation": "A avaliação deve considerar operações relevantes autorizadas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Qual dado não deve ser publicado sem necessidade?",
        "options": [
          "Resumo do impacto",
          "Segredos e informações pessoais presentes em evidências",
          "Critério de aceitação"
        ],
        "correct": 1,
        "explanation": "A comunicação deve proteger material sensível.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      },
      {
        "prompt": "Qual resultado encerra a verificação de um achado?",
        "options": [
          "A recomendação foi encaminhada por e-mail",
          "O problema deixou de aparecer no menu",
          "Teste autorizado satisfaz critérios e resultado é documentado"
        ],
        "correct": 2,
        "explanation": "Encerramento depende de evidência de tratamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Relatórios, recomendações e retestes",
        "studyReference": {
          "unit": "ofensiva-text-m2-revisao",
          "label": "Relatórios, recomendações e retestes"
        }
      }
    ]
  },
  "defensiva-video": {
    "title": "Introdução à segurança defensiva"
  },
  "defensiva-text": {
    "title": "Fundamentos do monitoramento e da defesa",
    "sections": [
      {
        "title": "Introdução à segurança defensiva",
        "text": "A segurança defensiva reúne atividades de prevenção, monitoramento e resposta. Uma equipe de defesa acompanha sinais dos sistemas para decidir quando investigar e quando tomar medidas de proteção.\n\nÀs 8h12, a central recebe um alerta de acesso fora do padrão. A titular da conta está viajando. A viagem pode explicar a localização, mas ainda é preciso conferir o dispositivo usado e as ações realizadas durante a sessão.\n\nPara organizar o raciocínio, separe o sinal inicial das explicações possíveis. A localização mudou: esse é o sinal. Viagem, conexão por uma rede corporativa e uso indevido são hipóteses que podem ser comparadas com outras informações."
      },
      {
        "title": "Eventos, alertas e incidentes de segurança",
        "text": "Um evento registra uma ocorrência, como uma tentativa de entrada. Um alerta destaca um evento ou conjunto de eventos que merece análise. Um incidente envolve uma situação que compromete ou ameaça a segurança e exige resposta conforme os critérios da organização. Nem todo alerta se torna um incidente.\n\nUma regra pode gerar vários alertas relacionados a um único incidente. Agrupar as ocorrências que compartilham contexto ajuda a evitar contagem duplicada e permite acompanhar a evolução do problema."
      },
      {
        "title": "Classificação e priorização de alertas",
        "text": "Na triagem, a equipe avalia o que aconteceu, se a operação teve sucesso e quais recursos foram atingidos. Uma alteração inesperada em uma conta administrativa pode exigir atenção antes de várias tentativas recusadas em uma conta comum, pois o efeito possível é mais amplo.\n\nA urgência também depende do tempo disponível para agir. Uma mudança indevida que continua produzindo efeitos pode exigir resposta mais rápida que outra, de impacto semelhante, já interrompida e documentada."
      },
      {
        "title": "Análise contextual de eventos",
        "text": "Um acesso às três da manhã parece incomum até a equipe consultar a escala de plantão. O horário passa a ter uma explicação, mas ainda faltam o dispositivo, o serviço consultado e o resultado da operação. O contexto ajuda a avaliar os fatos sem descartar sinais importantes.\n\nPergunte o que ainda ficaria sem explicação se a hipótese principal estivesse correta. A escala justifica o horário de trabalho, mas talvez não justifique o acesso a um serviço de outro setor."
      },
      {
        "title": "Triagem e registro na troca de turno",
        "text": "Na troca de turno, um bom registro informa o que foi confirmado, qual hipótese permanece aberta e quem dará o próximo passo. “Aguardando o gestor confirmar a viagem até as 10h” permite continuar o trabalho com mais precisão que “caso em análise”.\n\nUm registro de passagem de turno também inclui a condição para retomar a investigação. Se a confirmação não chegar até o horário combinado, a próxima pessoa precisa saber a quem encaminhar a pendência."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um alerta mostra login incomum. Qual próximo passo ajuda na triagem?",
      "options": [
        "Apagar o alerta",
        "Assumir que todo alerta é uma invasão",
        "Correlacionar origem, horário, dispositivo e ações da conta"
      ],
      "correct": 2,
      "explanation": "A correlação fornece contexto para confirmar, descartar ou escalar a suspeita."
    }
  },
  "defensiva-quiz": {
    "title": "Teste seus conhecimentos sobre Blue Team"
  },
  "defensiva-video-m1-demonstracao": {
    "title": "Como funciona um centro de operações de segurança"
  },
  "defensiva-text-m1-criterios": {
    "title": "Logs, eventos, alertas e indicadores",
    "sections": [
      {
        "title": "Geração de alertas a partir de eventos",
        "text": "Uma regra de detecção transforma uma condição observável em aviso. Por exemplo, várias entradas recusadas seguidas de uma entrada bem-sucedida na mesma conta podem gerar um alerta. A regra chama atenção para a sequência; a equipe investiga se houve apenas uma senha esquecida ou uma situação indevida.\n\nO intervalo entre eventos muda a interpretação. Três recusas seguidas em poucos segundos representam um padrão diferente de três recusas ao longo de um mês. A janela de observação precisa acompanhar o comportamento que se deseja reconhecer."
      },
      {
        "title": "Campos essenciais dos registros de segurança",
        "text": "Um registro útil informa quando ocorreu a ação, qual conta participou, qual recurso foi solicitado e qual foi o resultado. O identificador de sessão ajuda a relacionar ações. Sem o campo de resultado, por exemplo, uma tentativa de alteração pode ser confundida com uma mudança concluída.\n\nUm único campo chamado “usuário” pode gerar ambiguidade em operações administrativas. Registrar separadamente quem executou a alteração e qual conta sofreu a mudança evita confundir o autor da ação com a pessoa afetada."
      },
      {
        "title": "Triagem de falhas de login e elevação de privilégios",
        "text": "Às 9h ocorreram três falhas de login. Às 9h02 houve uma entrada bem-sucedida e às 9h04 uma elevação de privilégios. A prioridade é verificar se os registros pertencem à mesma conta e sessão e se a mudança tinha aprovação. A proximidade dos horários, sozinha, não fecha o caso.\n\nSe a elevação foi realizada por outro administrador durante uma mudança aprovada, a sequência pode ter duas explicações legítimas. Se ocorreu na mesma sessão e não existe autorização correspondente, a equipe tem motivo para aprofundar a investigação."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual é a diferença entre evento e alerta?",
      "options": [
        "Evento e alerta são sempre incidentes confirmados",
        "Alerta é qualquer arquivo de log",
        "Evento é ocorrência registrada; alerta destaca condição para análise"
      ],
      "correct": 2,
      "explanation": "A regra transforma padrões observados em sinais para triagem."
    }
  },
  "defensiva-quiz-m1-criterios": {
    "title": "Identifique sinais de atividade suspeita",
    "questions": [
      {
        "prompt": "Qual é a diferença entre evento e alerta?",
        "options": [
          "Evento e alerta são sempre incidentes confirmados",
          "Alerta é qualquer arquivo de log",
          "Evento é ocorrência registrada; alerta destaca condição para análise"
        ],
        "correct": 2,
        "explanation": "A regra transforma padrões observados em sinais para triagem.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Logs, eventos, alertas e indicadores",
        "studyReference": {
          "unit": "defensiva-text-m1-criterios",
          "label": "Logs, eventos, alertas e indicadores"
        }
      },
      {
        "prompt": "Qual campo ajuda a correlacionar ações da mesma conexão autenticada?",
        "options": [
          "Apenas nome da organização",
          "Quantidade de arquivos do dia",
          "Identificador de sessão"
        ],
        "correct": 2,
        "explanation": "A sessão permite associar ações a um contexto comum.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Logs, eventos, alertas e indicadores",
        "studyReference": {
          "unit": "defensiva-text-m1-criterios",
          "label": "Logs, eventos, alertas e indicadores"
        }
      },
      {
        "prompt": "Dois registros usam fusos distintos. O que fazer?",
        "options": [
          "Ordenar somente pelo texto da hora",
          "Descartar o registro mais antigo",
          "Normalizar horários preservando a referência original"
        ],
        "correct": 2,
        "explanation": "A correlação depende de tempo comparável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Logs, eventos, alertas e indicadores",
        "studyReference": {
          "unit": "defensiva-text-m1-criterios",
          "label": "Logs, eventos, alertas e indicadores"
        }
      },
      {
        "prompt": "Falhas seguidas de acesso e elevação de privilégio indicam o quê?",
        "options": [
          "Rotina legítima por existir login bem-sucedido",
          "Invasão comprovada automaticamente",
          "Uma sequência suspeita que merece investigação"
        ],
        "correct": 2,
        "explanation": "O conjunto de sinais sustenta hipótese a validar.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Logs, eventos, alertas e indicadores",
        "studyReference": {
          "unit": "defensiva-text-m1-criterios",
          "label": "Logs, eventos, alertas e indicadores"
        }
      },
      {
        "prompt": "Qual dado complementa os registros de login?",
        "options": [
          "Apenas a quantidade de usuários cadastrados",
          "Somente cor do painel",
          "Origem, dispositivo e titular da conta"
        ],
        "correct": 2,
        "explanation": "Contexto ajuda a distinguir ações autorizadas de uso indevido.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Logs, eventos, alertas e indicadores",
        "studyReference": {
          "unit": "defensiva-text-m1-criterios",
          "label": "Logs, eventos, alertas e indicadores"
        }
      }
    ]
  },
  "defensiva-video-m1-revisao": {
    "title": "Entendendo o monitoramento com SIEM"
  },
  "defensiva-text-m1-revisao": {
    "title": "Correlação de eventos e priorização de alertas",
    "sections": [
      {
        "title": "Centralização de registros no SIEM",
        "text": "Um sistema de gestão de eventos e informações de segurança (SIEM) reúne registros de diferentes fontes e ajuda a relacioná-los. Uma entrada registrada pelo serviço de identidade pode ser comparada a uma operação no sistema financeiro. O resultado depende dos campos e da qualidade dos dados recebidos.\n\nUma fonte pode registrar a conta pelo e-mail e outra por um código interno. Para relacionar os eventos com confiança, a organização precisa saber quando esses identificadores correspondem à mesma pessoa e se o vínculo estava vigente na data."
      },
      {
        "title": "Critérios de prioridade e falsos positivos",
        "text": "Um falso positivo ocorre quando uma regra sinaliza como suspeita uma atividade que, após análise, se mostra legítima. Uma manutenção agendada pode explicar o alerta. Antes de encerrá-lo, confirme se a conta, os equipamentos e o horário correspondem ao que foi autorizado.\n\nNem toda atividade legítima indica erro da regra. Se a regra foi desenhada para informar qualquer mudança administrativa, ela pode ter funcionado exatamente como previsto. O ajuste pode ser necessário na classificação de prioridade."
      },
      {
        "title": "Encaminhamento de alertas para investigação",
        "text": "Escalonar um alerta significa encaminhá-lo a quem tem os recursos ou a autoridade necessários para continuar a análise. Informe o impacto possível, as evidências disponíveis, as medidas já adotadas e a decisão pendente. Isso evita que a próxima equipe precise recomeçar a triagem.\n\nUma boa passagem de caso poderia dizer: “A conta recebeu nova função às 9h04. O gestor não reconhece a mudança. Precisamos confirmar a origem da autorização”. O texto identifica o fato, a divergência e a próxima decisão."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual função é típica de um SIEM?",
      "options": [
        "Centralizar e correlacionar registros conforme configuração",
        "Autorizar cada acesso ao aplicativo",
        "Criptografar todo disco automaticamente"
      ],
      "correct": 0,
      "explanation": "SIEM apoia observabilidade e análise."
    }
  },
  "defensiva-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de segurança defensiva",
    "questions": [
      {
        "prompt": "Qual função é típica de um SIEM?",
        "options": [
          "Centralizar e correlacionar registros conforme configuração",
          "Autorizar cada acesso ao aplicativo",
          "Criptografar todo disco automaticamente"
        ],
        "correct": 0,
        "explanation": "SIEM apoia observabilidade e análise.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Correlação de eventos e priorização de alertas",
        "studyReference": {
          "unit": "defensiva-text-m1-revisao",
          "label": "Correlação de eventos e priorização de alertas"
        }
      },
      {
        "prompt": "Dois alertas competem por atenção. Qual critério considerar?",
        "options": [
          "Somente o nome do usuário",
          "Sempre o primeiro da fila",
          "Impacto potencial, criticidade e evidência"
        ],
        "correct": 2,
        "explanation": "A triagem deve priorizar risco.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Correlação de eventos e priorização de alertas",
        "studyReference": {
          "unit": "defensiva-text-m1-revisao",
          "label": "Correlação de eventos e priorização de alertas"
        }
      },
      {
        "prompt": "Uma manutenção explica somente parte dos registros. Qual conduta?",
        "options": [
          "Declarar todos os eventos maliciosos",
          "Investigar os demais fatos separadamente",
          "Encerrar todos os alertas"
        ],
        "correct": 1,
        "explanation": "O contexto precisa explicar cada sinal relevante.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Correlação de eventos e priorização de alertas",
        "studyReference": {
          "unit": "defensiva-text-m1-revisao",
          "label": "Correlação de eventos e priorização de alertas"
        }
      },
      {
        "prompt": "Qual cuidado deve acompanhar ajuste de uma regra ruidosa?",
        "options": [
          "Testar a detecção dos cenários que ainda devem alertar",
          "Desativar a regra sem análise",
          "Remover registros históricos"
        ],
        "correct": 0,
        "explanation": "O ajuste deve preservar cobertura necessária.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Correlação de eventos e priorização de alertas",
        "studyReference": {
          "unit": "defensiva-text-m1-revisao",
          "label": "Correlação de eventos e priorização de alertas"
        }
      },
      {
        "prompt": "Qual conteúdo ajuda o próximo analista?",
        "options": [
          "Somente a conclusão final",
          "Fatos, fontes, hipótese, prioridade e ações",
          "Apenas a hora do último alerta"
        ],
        "correct": 1,
        "explanation": "O encaminhamento precisa permitir continuidade.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Correlação de eventos e priorização de alertas",
        "studyReference": {
          "unit": "defensiva-text-m1-revisao",
          "label": "Correlação de eventos e priorização de alertas"
        }
      }
    ]
  },
  "defensiva-video-pratica": {
    "title": "Investigando alertas em um SOC"
  },
  "defensiva-text-aprofundamento": {
    "title": "Fontes de telemetria e ferramentas de defesa",
    "sections": [
      {
        "title": "Fontes de telemetria e ferramentas de defesa",
        "text": "O serviço de identidade registra o login; o computador informa quais programas foram executados; a aplicação registra ações sobre os dados. Reunir essas fontes permite acompanhar diferentes partes da mesma ocorrência. Se uma delas faltar, explicite qual pergunta ficou sem resposta.\n\nO objetivo da investigação indica a fonte adequada. Para saber se uma pessoa abriu um documento, um registro de entrada no sistema pode ser insuficiente. Procure a fonte responsável por registrar a consulta ao documento."
      },
      {
        "title": "Correlação por sessão, conta e dispositivo",
        "text": "Para relacionar registros, compare primeiro os horários na mesma referência de tempo. Depois procure identificadores comuns de sessão, conta e equipamento. Dois eventos no mesmo minuto podem pertencer a pessoas diferentes, especialmente quando várias estações compartilham uma saída de internet.\n\nQuando o identificador de sessão não está disponível, a equipe pode trabalhar com associações menos conclusivas. Descreva quais campos coincidem e quais estão ausentes, para que o leitor entenda a força da ligação entre os eventos."
      },
      {
        "title": "Limites da geolocalização de acessos",
        "text": "A localização estimada a partir do endereço IP pode apontar para a saída de uma VPN ou para a infraestrutura do provedor. Ela não identifica com precisão a posição da pessoa. Use esse dado como pista e compare-o com outros sinais, como um dispositivo já conhecido.\n\nUma pessoa também pode alternar entre rede móvel e Wi-Fi durante a mesma viagem. Se o endereço mudar, compare os demais sinais antes de interpretar essa alteração como troca de usuário."
      }
    ],
    "reviewQuestion": {
      "prompt": "Falhas de login são seguidas por acesso e nova permissão administrativa. Qual investigação é adequada?",
      "options": [
        "Correlacionar ações, mudanças aprovadas e relato do titular",
        "Descartar porque o último login teve sucesso",
        "Confirmar invasão só pelo número de falhas"
      ],
      "correct": 0,
      "explanation": "O caso exige analisar a sequência e distinguir eventos explicados de ações ainda suspeitas."
    }
  },
  "defensiva-text-exemplos": {
    "title": "Triagem e investigação de eventos",
    "sections": [
      {
        "title": "Reconstrução de uma sequência de acessos",
        "text": "Uma recusa às 9h, uma entrada às 9h02 e uma consulta às 9h05 formam uma sequência temporal. Para saber se fazem parte do mesmo episódio, verifique o identificador da sessão que realizou a consulta. Se ele for diferente, mantenha as duas linhas de investigação separadas.\n\nRegistre também o resultado de cada evento. Uma tentativa de consulta recusada às 9h05 e uma consulta concluída no mesmo horário representam impactos diferentes, ainda que os dois registros mencionem o mesmo documento."
      },
      {
        "title": "Viagem confirmada e consulta financeira sem explicação",
        "text": "Uma analista confirma que viajou, mas nega ter consultado o sistema financeiro. A viagem explica a localização incomum; a operação financeira continua sem explicação. A equipe preserva os registros da consulta e encaminha a divergência conforme o procedimento de resposta.\n\nA equipe precisa saber se a consulta foi efetivamente concluída e quais informações estavam envolvidas. Essa distinção orienta as medidas seguintes e evita comunicar uma exposição ainda não demonstrada."
      },
      {
        "title": "Ajuste de alertas para rotinas programadas",
        "text": "Uma rotina noturna gera alertas repetidos. A equipe documenta a conta autorizada, o destino e a janela prevista. Depois compara exemplos da rotina com eventos fora dessas condições. O objetivo é reduzir avisos desnecessários sem ocultar atividades diferentes da rotina conhecida.\n\nDepois do ajuste, confira uma atividade no horário esperado com uma conta diferente. Esse exemplo ajuda a perceber se o filtro ficou amplo demais e passou a ignorar qualquer operação realizada de madrugada."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma regra causa ruído recorrente. Como ajustar com responsabilidade?",
      "options": [
        "Excluir todos os eventos dessa categoria",
        "Desativar permanentemente a fonte de logs",
        "Testar exceção específica, justificada e revisável"
      ],
      "correct": 2,
      "explanation": "Redução de ruído precisa preservar a cobertura e ter condições claras de revisão."
    }
  },
  "defensiva-quiz-aplicacao": {
    "title": "Análise de cenários de segurança defensiva"
  },
  "defensiva-video-m2-demonstracao": {
    "title": "Investigando um acesso administrativo suspeito"
  },
  "defensiva-text-m2-criterios": {
    "title": "Planejamento de detecção e resposta",
    "sections": [
      {
        "title": "Definição do comportamento a detectar",
        "text": "Uma boa detecção começa por uma ação observável. Em vez de procurar “atividade estranha”, descreva uma mudança de privilégio administrativo sem aprovação correspondente. Agora é possível identificar quais registros são necessários e quais explicações legítimas precisam ser consideradas.\n\nExplicite também as exceções conhecidas. Se determinada equipe realiza mudanças programadas, a detecção precisa de uma forma confiável de reconhecer a autorização, em vez de presumir que todas as ações daquele setor são legítimas."
      },
      {
        "title": "Seleção de fontes e campos de telemetria",
        "text": "Para analisar uma mudança de função, a equipe precisa saber quem realizou a alteração, qual conta foi afetada, qual função foi concedida e quando. Se o sistema registrar apenas o nome da conta afetada, será possível detectar a mudança, mas não identificar quem a realizou.\n\nVerifique a qualidade antes de depender de um campo. Se a identificação da conta estiver vazia em metade dos registros, uma regra baseada nela terá uma lacuna que precisa ser conhecida pela equipe."
      },
      {
        "title": "Responsáveis e critérios de escalonamento",
        "text": "A central deve saber quando encaminhar uma ocorrência ao responsável pelo serviço, à equipe de identidade ou à resposta a incidentes. Uma alteração administrativa confirmada e sem justificativa, por exemplo, pode exigir alguém com autorização para restringir acessos e avaliar o impacto.\n\nUm encaminhamento urgente deve ter alguém responsável pelo recebimento. Se o primeiro contato não responder no prazo previsto, o procedimento precisa indicar uma alternativa e manter a equipe original informada."
      },
      {
        "title": "Validação de regras com eventos simulados",
        "text": "Em uma simulação autorizada, compare um evento que deveria gerar alerta com uma rotina legítima que não deveria gerá-lo. Se nenhum deles aparecer, confira primeiro a chegada dos registros. Alterar a regra sem verificar a fonte pode esconder o verdadeiro problema.\n\nInclua um caso em que uma fonte deixa de transmitir. O objetivo é verificar se a equipe consegue diferenciar a ausência do comportamento monitorado da ausência de dados para avaliá-lo."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual é a base de um caso de detecção?",
      "options": [
        "Comportamento esperado, fontes e condições",
        "Somente nome de ferramenta",
        "Somente cor do painel"
      ],
      "correct": 0,
      "explanation": "A detecção traduz comportamento em critérios observáveis."
    }
  },
  "defensiva-quiz-m2-criterios": {
    "title": "Decisões de triagem e escalonamento",
    "questions": [
      {
        "prompt": "Qual é a base de um caso de detecção?",
        "options": [
          "Comportamento esperado, fontes e condições",
          "Somente nome de ferramenta",
          "Somente cor do painel"
        ],
        "correct": 0,
        "explanation": "A detecção traduz comportamento em critérios observáveis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual fonte é relevante para criação de privilégio?",
        "options": [
          "Apenas inventário de monitores",
          "Registros de identidade e auditoria",
          "Somente volume de backup"
        ],
        "correct": 1,
        "explanation": "Alterações de privilégios aparecem em fontes pertinentes.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Um evento de teste deveria gerar alerta, mas não aparece. Qual ação?",
        "options": [
          "Verificar ingestão, condição e configuração da regra",
          "Concluir que o risco acabou",
          "Apagar o evento de teste"
        ],
        "correct": 0,
        "explanation": "Falha de detecção precisa de investigação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Por que acompanhar fontes críticas?",
        "options": [
          "Para eliminar análise humana",
          "Para impedir qualquer erro de login",
          "Para reconhecer lacunas de visibilidade"
        ],
        "correct": 2,
        "explanation": "Cobertura fornece contexto para confiança na detecção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual alerta merece prioridade no caso fictício?",
        "options": [
          "Mudança de testes já explicada, sem divergências",
          "Conta administrativa e exportação não prevista",
          "Ambos com prioridade baixa por padrão"
        ],
        "correct": 1,
        "explanation": "O caso B reúne sinais críticos e impacto potencial.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual medida ajuda a sustentar o escalonamento?",
        "options": [
          "Preservar registros e documentar a hipótese",
          "Compartilhar credenciais do titular",
          "Publicar dados exportados"
        ],
        "correct": 0,
        "explanation": "Evidência e contexto apoiam o tratamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Uma manutenção tem exceção aprovada. Como configurá-la?",
        "options": [
          "Permitir que qualquer usuário seja excluído dos alertas",
          "Definir escopo e prazo ao comportamento realmente esperado",
          "Desativar toda detecção naquele dia"
        ],
        "correct": 1,
        "explanation": "Exceções amplas removem cobertura.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual cenário negativo testa a qualidade de uma regra?",
        "options": [
          "Nova fonte deveria estar no inventário",
          "Rotina conhecida não deveria gerar alerta indevido",
          "Ataque simulado deveria gerar alerta"
        ],
        "correct": 1,
        "explanation": "O teste negativo mede distinção da rotina.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual indicador verifica confiabilidade da ingestão?",
        "options": [
          "Quantidade de painéis criados",
          "Envio recente e volume esperado de fontes críticas",
          "Número de alertas fechados"
        ],
        "correct": 1,
        "explanation": "Ingestão precisa estar ativa e coerente.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      },
      {
        "prompt": "Qual informação deve acompanhar mudanças na detecção?",
        "options": [
          "Somente a data de mudança",
          "Motivo, versão, teste e responsável",
          "Apenas a quantidade de alertas anterior"
        ],
        "correct": 1,
        "explanation": "Rastreabilidade permite validar e reverter ajustes.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de detecção e resposta",
        "studyReference": {
          "unit": "defensiva-text-m2-criterios",
          "label": "Planejamento de detecção e resposta"
        }
      }
    ]
  },
  "defensiva-video-m2-revisao": {
    "title": "Validando regras de detecção"
  },
  "defensiva-text-m2-revisao": {
    "title": "Ajuste de alertas e melhoria da visibilidade",
    "sections": [
      {
        "title": "Indicadores de qualidade da detecção",
        "text": "Para avaliar uma regra, observe quantos alertas levaram a investigações úteis, quantos foram descartados e quais incidentes conhecidos passaram despercebidos. Uma queda na quantidade de alertas só representa melhoria se a equipe continuar percebendo os eventos importantes.\n\nSe 20 de 100 alertas representam ocorrências relevantes, a proporção observada é de 20%. Esse valor não informa quantos incidentes deixaram de gerar alerta. Para avaliar essa outra dimensão, é preciso comparar com ocorrências conhecidas por fontes independentes."
      },
      {
        "title": "Cobertura e preservação dos registros",
        "text": "Cobertura indica quais sistemas e eventos a equipe consegue observar. Preservação indica por quanto tempo os registros permanecem disponíveis e confiáveis. Uma fonte pode funcionar hoje e ainda assim não permitir investigar o mês anterior se o prazo de retenção for curto.\n\nMapeie o que cada fonte permite reconstruir. A central pode guardar noventa dias de autenticações e apenas sete dias de consultas a arquivos. Uma investigação do mês anterior terá limites diferentes para cada pergunta."
      },
      {
        "title": "Central de operações: exportação volumosa ou backup?",
        "text": "Uma exportação volumosa às 2h coincide com o horário de backup. A central compara a identidade usada, o destino e o volume com a rotina aprovada. Um destino diferente exige investigação, ainda que o horário esteja correto. O calendário explica apenas uma parte do evento.\n\nCompare também o término da operação com o histórico. Um backup que começa no horário habitual e se prolonga por várias horas pode indicar crescimento do volume, mudança de configuração ou falha de processamento."
      },
      {
        "title": "Revisão de detecções após a resposta",
        "text": "Depois de uma ocorrência, identifique o primeiro sinal disponível e quando a equipe o percebeu. Se faltou informação, reveja a coleta. Se a informação chegou e ninguém soube como agir, ajuste o procedimento de triagem. A melhoria precisa corresponder à causa do atraso.\n\nA melhoria deve ser acompanhada por uma nova verificação. Se o problema era um encaminhamento sem responsável, repita o cenário em um exercício de mesa e observe se a mensagem chega à pessoa certa no tempo esperado."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual resultado mostra redução de ruído responsável?",
      "options": [
        "Menos alertas da rotina e manutenção dos alertas relevantes",
        "Nenhum alerta em qualquer situação",
        "Maior quantidade de alertas sem análise"
      ],
      "correct": 0,
      "explanation": "A qualidade exige preservar detecção."
    }
  },
  "defensiva-quiz-m2-revisao": {
    "title": "Avaliação prática de segurança defensiva",
    "questions": [
      {
        "prompt": "Qual resultado mostra redução de ruído responsável?",
        "options": [
          "Menos alertas da rotina e manutenção dos alertas relevantes",
          "Nenhum alerta em qualquer situação",
          "Maior quantidade de alertas sem análise"
        ],
        "correct": 0,
        "explanation": "A qualidade exige preservar detecção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Uma regra ignora todas as exportações entre 02h e 03h. Qual risco?",
        "options": [
          "Pode ocultar uma exportação não autorizada na mesma janela",
          "Criptografa os dados de saída",
          "Impede todo backup de funcionar"
        ],
        "correct": 0,
        "explanation": "A exceção temporal é ampla demais.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Que combinação distingue melhor o backup esperado?",
        "options": [
          "Somente volume do arquivo",
          "Horário, identidade, destino e mudança aprovada",
          "Apenas horário"
        ],
        "correct": 1,
        "explanation": "A correlação contextual reduz interpretações inadequadas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "A exportação veio de conta humana para destino novo. Qual conduta?",
        "options": [
          "Encerrar porque a hora coincide",
          "Investigar mesmo dentro da janela de backup",
          "Desativar o registro de exportações"
        ],
        "correct": 1,
        "explanation": "Características divergem do padrão autorizado.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Qual problema é causado por horários inconsistentes?",
        "options": [
          "Correlação incorreta da sequência de eventos",
          "Aumento automático da permissão de rede",
          "Impossibilidade de criar backups"
        ],
        "correct": 0,
        "explanation": "Horários precisam ser comparáveis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Qual tipo de informação não deve ser coletado sem necessidade?",
        "options": [
          "Senhas e tokens em texto aberto",
          "Identificadores de eventos",
          "Horários de autenticação"
        ],
        "correct": 0,
        "explanation": "Segredos em logs criam exposição adicional.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Um analista sem função de investigação quer os logs completos. O que avaliar?",
        "options": [
          "Apenas seu tempo na empresa",
          "Permissão e finalidade do acesso",
          "Somente número de alertas do turno"
        ],
        "correct": 1,
        "explanation": "Registros podem conter dados sensíveis e exigem controle.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Qual métrica demonstra visibilidade?",
        "options": [
          "Número de regras sem responsável",
          "Total de dispositivos comprados",
          "Cobertura e disponibilidade das fontes esperadas"
        ],
        "correct": 2,
        "explanation": "Cobertura precisa refletir telemetria real.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Qual etapa vem após alterar uma regra?",
        "options": [
          "Validar cenários positivos e negativos",
          "Apagar eventos anteriores",
          "Considerar a melhoria concluída pelo salvamento"
        ],
        "correct": 0,
        "explanation": "Testes comprovam o comportamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      },
      {
        "prompt": "Um incidente revelou ausência de logs de privilégio. Qual melhoria?",
        "options": [
          "Desativar a auditoria de identidades",
          "Incluir fonte pertinente e validar ingestão e detecção",
          "Aumentar alertas em fonte irrelevante"
        ],
        "correct": 1,
        "explanation": "Uma lacuna precisa de cobertura direcionada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Ajuste de alertas e melhoria da visibilidade",
        "studyReference": {
          "unit": "defensiva-text-m2-revisao",
          "label": "Ajuste de alertas e melhoria da visibilidade"
        }
      }
    ]
  },
  "incidentes-video": {
    "title": "Introdução à resposta a incidentes"
  },
  "incidentes-text": {
    "title": "Fundamentos da investigação digital",
    "sections": [
      {
        "title": "Introdução à resposta a incidentes",
        "text": "A resposta a incidentes organiza as decisões necessárias para limitar danos, compreender uma ocorrência e recuperar os serviços afetados. Ela começa antes da emergência, com responsáveis, contatos e alternativas de atendimento definidos.\n\nSe o portal de matrículas sair do ar no último dia de inscrição, a secretaria precisa orientar os estudantes enquanto a equipe técnica investiga a falha. Um plano prévio indica quem pode ativar o atendimento alternativo e quando divulgar a próxima atualização.\n\nO primeiro comunicado pode ser útil antes de se conhecer a causa. Informe o que está indisponível, qual alternativa foi autorizada e quando haverá uma nova atualização. Evite divulgar uma causa ainda não confirmada."
      },
      {
        "title": "Objetivos de contenção, investigação e recuperação",
        "text": "Conter significa limitar o dano em andamento. Investigar é descobrir o que ocorreu e qual foi o alcance. Recuperar é devolver o serviço em condições aceitáveis. Essas atividades podem ocorrer em paralelo, desde que cada equipe registre as mudanças que possam alterar o ambiente observado.\n\nA comunicação entre essas frentes evita interpretações erradas. Uma conta que aparece bloqueada nos registros pode ter sido restringida pela própria equipe durante a resposta. Anotar o horário da intervenção permite distingui-la dos eventos anteriores."
      },
      {
        "title": "Distinção entre fatos e hipóteses",
        "text": "“A secretaria não acessa o portal desde as 8h” é uma observação. “Alguém invadiu o portal” é uma hipótese. Uma atualização ou uma falha de conexão também poderia explicar o relato. Para distinguir essas possibilidades, compare registros do serviço, mudanças recentes e relatos de outros setores.\n\nUma forma de organizar hipóteses é indicar, ao lado de cada uma, qual informação poderia contrariá-la. Se outros setores usam o mesmo portal normalmente, uma falha geral do serviço se torna menos provável."
      },
      {
        "title": "Preservação de evidências e continuidade do serviço",
        "text": "Reiniciar um servidor pode ajudar a restabelecer o atendimento, mas também pode apagar informações temporárias úteis à investigação. A equipe autorizada avalia a urgência, o risco de prolongar a falha e o que consegue preservar com segurança. A decisão e sua justificativa entram no registro do incidente.\n\nA justificativa precisa registrar as opções disponíveis naquele momento. Se a equipe deu prioridade à continuidade por haver um serviço essencial em risco, indique quais evidências foram preservadas e quais limitações restaram."
      },
      {
        "title": "Reconciliação de dados após a recuperação",
        "text": "Quando o portal volta a abrir, a secretaria compara os pedidos recebidos durante a interrupção com as matrículas confirmadas. Esse processo de reconciliação identifica solicitações ausentes ou duplicadas. A recuperação só atende ao objetivo quando os estudantes conseguem consultar o resultado correto.\n\nSe a secretaria recebeu 40 formulários e o portal já confirma 37 identificadores distintos da mesma lista, faltam três para conferir. A equipe deve localizar os pedidos específicos, em vez de incluir novamente os quarenta."
      }
    ],
    "reviewQuestion": {
      "prompt": "Como tratar um arquivo coletado para investigação?",
      "options": [
        "Preservar o original e registrar coleta e acesso à cópia",
        "Editar o original para facilitar a análise",
        "Enviar a qualquer grupo de mensagens"
      ],
      "correct": 0,
      "explanation": "Integridade e rastreabilidade permitem explicar como a evidência foi obtida e tratada."
    }
  },
  "incidentes-quiz": {
    "title": "Teste seus conhecimentos sobre incidentes"
  },
  "incidentes-video-m1-demonstracao": {
    "title": "Entendendo o ciclo de resposta"
  },
  "incidentes-text-m1-criterios": {
    "title": "Identificação, contenção e recuperação",
    "sections": [
      {
        "title": "Preparação da equipe e análise inicial",
        "text": "A preparação define contatos, responsabilidades e fontes de informação. Na análise inicial, a equipe registra o primeiro relato, os serviços afetados e o horário conhecido. Se apenas uma unidade perdeu acesso, esse detalhe muda a investigação em relação a uma interrupção geral.\n\nDocumente a hora da primeira reclamação separadamente da hora em que o serviço começou a falhar. Um problema percebido às 8h pode ter começado antes da abertura da secretaria."
      },
      {
        "title": "Contenção do dano e tratamento da causa",
        "text": "Restringir temporariamente uma conta indevida pode interromper o dano imediato. Tratar a causa exige entender como a conta recebeu permissão e corrigir a condição que permitiu o problema. Sem essa segunda decisão, a exposição pode voltar mesmo depois de a conta ser desativada.\n\nUma equipe pode bloquear hoje uma conta criada sem aprovação e descobrir que o formulário permite repetir a mesma concessão amanhã. O segundo problema pertence ao processo de autorização e requer uma medida própria."
      },
      {
        "title": "Retomada do serviço e lições aprendidas",
        "text": "A retomada deve incluir testes técnicos e uma tarefa realista de uso. Depois de recuperar o portal, a secretaria confirma uma inscrição fictícia e verifica o comprovante. Na revisão posterior, a equipe registra onde perdeu tempo e define uma melhoria com responsável e prazo.\n\nUm acompanhamento bem definido inclui uma data para repetir a verificação. Se o atraso estava na comunicação entre setores, o próximo exercício deve medir quanto tempo a secretaria leva para receber a orientação inicial."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual atividade pertence à preparação?",
      "options": [
        "Apagar dados após um alerta",
        "Definir responsáveis e procedimento de escalonamento",
        "Declarar incidente sem evidência"
      ],
      "correct": 1,
      "explanation": "Preparação organiza capacidade antes da ocorrência."
    }
  },
  "incidentes-quiz-m1-criterios": {
    "title": "Reconheça as etapas de um incidente",
    "questions": [
      {
        "prompt": "Qual atividade pertence à preparação?",
        "options": [
          "Apagar dados após um alerta",
          "Definir responsáveis e procedimento de escalonamento",
          "Declarar incidente sem evidência"
        ],
        "correct": 1,
        "explanation": "Preparação organiza capacidade antes da ocorrência.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identificação, contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m1-criterios",
          "label": "Identificação, contenção e recuperação"
        }
      },
      {
        "prompt": "Um alerta ainda não foi confirmado. Qual etapa ajuda a determinar alcance?",
        "options": [
          "Encerramento do caso",
          "Recuperação automática de todo sistema",
          "Análise e correlação de informações"
        ],
        "correct": 2,
        "explanation": "A análise verifica hipótese, contexto e impacto.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identificação, contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m1-criterios",
          "label": "Identificação, contenção e recuperação"
        }
      },
      {
        "prompt": "Isolar um dispositivo comprometido é exemplo de quê?",
        "options": [
          "Contenção",
          "Classificação de dados de rotina",
          "Recertificação de acessos"
        ],
        "correct": 0,
        "explanation": "Isolamento pode limitar a propagação ou comunicação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identificação, contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m1-criterios",
          "label": "Identificação, contenção e recuperação"
        }
      },
      {
        "prompt": "Qual ação representa tratamento da causa?",
        "options": [
          "Corrigir a falha que manteve o comprometimento",
          "Restaurar arquivos sem análise da condição",
          "Somente silenciar alertas"
        ],
        "correct": 0,
        "explanation": "Erradicação busca tratar a origem e a persistência.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identificação, contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m1-criterios",
          "label": "Identificação, contenção e recuperação"
        }
      },
      {
        "prompt": "Qual critério deve anteceder a recuperação completa?",
        "options": [
          "Apenas término da janela de manutenção",
          "Apenas ausência de reclamações",
          "Condição confiável, testes e acompanhamento"
        ],
        "correct": 2,
        "explanation": "Retorno seguro exige validação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Identificação, contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m1-criterios",
          "label": "Identificação, contenção e recuperação"
        }
      }
    ]
  },
  "incidentes-video-m1-revisao": {
    "title": "Como preservar evidências digitais"
  },
  "incidentes-text-m1-revisao": {
    "title": "Integridade, registros e cadeia de custódia",
    "sections": [
      {
        "title": "Origem e identificação de evidências digitais",
        "text": "Uma evidência digital ganha significado quando se conhece sua origem. Ao receber um arquivo de registros, documente o sistema que o produziu, o período abrangido, o horário da coleta e a pessoa responsável. Sem isso, é fácil atribuir o arquivo ao ambiente ou ao momento errado.\n\nA origem também esclarece o significado dos campos. Um horário registrado pelo computador do usuário pode ser diferente do horário em que a central recebeu a mensagem. O relatório deve informar qual deles foi usado."
      },
      {
        "title": "Integridade e cadeia de custódia",
        "text": "A integridade diz respeito à preservação do conteúdo. A cadeia de custódia documenta quem recebeu, armazenou ou transferiu o material, quando e com qual finalidade. Uma verificação de integridade ajuda a comparar cópias; ela não substitui o histórico de movimentação da evidência.\n\nImagine que uma cópia mude de responsável duas vezes. Para reconstruir o percurso, cada transferência precisa indicar quem entregou, quem recebeu e qual material foi transferido. Uma lacuna documental continua relevante mesmo que o conteúdo pareça intacto."
      },
      {
        "title": "Proteção dos registros e limites de interpretação",
        "text": "Registros de investigação podem conter dados pessoais e informações internas. Limite o acesso a quem participa do trabalho e preserve os originais conforme o procedimento. Ao interpretar os dados, diferencie o que a fonte registra diretamente daquilo que depende de confirmação externa.\n\nUma equipe pode preparar uma cópia de trabalho com dados pessoais ocultos para discutir o caso. Registre que houve essa transformação, para que ninguém confunda a versão reduzida com o material original."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual conjunto documenta a coleta de evidência?",
      "options": [
        "Somente a conclusão do investigador",
        "Somente o nome do arquivo",
        "Origem, método, horário e responsável"
      ],
      "correct": 2,
      "explanation": "Contexto permite rastrear a evidência."
    }
  },
  "incidentes-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de investigação",
    "questions": [
      {
        "prompt": "Qual conjunto documenta a coleta de evidência?",
        "options": [
          "Somente a conclusão do investigador",
          "Somente o nome do arquivo",
          "Origem, método, horário e responsável"
        ],
        "correct": 2,
        "explanation": "Contexto permite rastrear a evidência.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Integridade, registros e cadeia de custódia",
        "studyReference": {
          "unit": "incidentes-text-m1-revisao",
          "label": "Integridade, registros e cadeia de custódia"
        }
      },
      {
        "prompt": "O hash do arquivo coincide com o de referência. O que demonstra?",
        "options": [
          "Evidência de integridade do conteúdo comparado",
          "Que o conteúdo relatado é verdadeiro",
          "Autoria comprovada da ocorrência"
        ],
        "correct": 0,
        "explanation": "Hash verifica igualdade de conteúdo, não autoria.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Integridade, registros e cadeia de custódia",
        "studyReference": {
          "unit": "incidentes-text-m1-revisao",
          "label": "Integridade, registros e cadeia de custódia"
        }
      },
      {
        "prompt": "Qual registro descreve transferências e manipulação da evidência?",
        "options": [
          "Inventário de aplicações",
          "Cadeia de custódia",
          "Política de firewall"
        ],
        "correct": 1,
        "explanation": "Custódia documenta quem teve a evidência e quando.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Integridade, registros e cadeia de custódia",
        "studyReference": {
          "unit": "incidentes-text-m1-revisao",
          "label": "Integridade, registros e cadeia de custódia"
        }
      },
      {
        "prompt": "Por que trabalhar sobre cópia quando adequado?",
        "options": [
          "Para dispensar registros de coleta",
          "Para remover a necessidade de autorização",
          "Para limitar alterações ao material original"
        ],
        "correct": 2,
        "explanation": "Cópias preservam a referência para verificação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Integridade, registros e cadeia de custódia",
        "studyReference": {
          "unit": "incidentes-text-m1-revisao",
          "label": "Integridade, registros e cadeia de custódia"
        }
      },
      {
        "prompt": "Dois registros têm fusos diferentes. Qual prática?",
        "options": [
          "Normalizar a análise e conservar valores originais",
          "Substituir os registros originais por horários arredondados",
          "Ignorar eventos de outra fonte"
        ],
        "correct": 0,
        "explanation": "A comparação temporal deve ser rastreável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Integridade, registros e cadeia de custódia",
        "studyReference": {
          "unit": "incidentes-text-m1-revisao",
          "label": "Integridade, registros e cadeia de custódia"
        }
      }
    ]
  },
  "incidentes-video-pratica": {
    "title": "Conduzindo uma resposta a incidentes"
  },
  "incidentes-text-aprofundamento": {
    "title": "Métodos de investigação e preservação",
    "sections": [
      {
        "title": "Coordenação entre atendimento e investigação",
        "text": "Durante uma falha, o atendimento pode receber pedidos por um canal alternativo enquanto a equipe técnica restaura o serviço. As duas frentes precisam combinar como identificar cada solicitação e quem autoriza a volta ao fluxo normal. Sem esse acordo, há risco de perder ou duplicar pedidos.\n\nUm protocolo provisório pode acompanhar cada pedido desde o canal de emergência até a confirmação no portal. Quando o serviço retorna, esse vínculo permite informar ao estudante o resultado sem exigir que ele envie os dados outra vez."
      },
      {
        "title": "Horário do evento e horário da coleta",
        "text": "Um arquivo exportado às 11h pode conter uma tentativa de login das 8h. O primeiro horário indica a coleta; o segundo indica o evento. Registre ambos, com seus fusos, para evitar que a ordem em que os arquivos chegaram seja confundida com a sequência dos acontecimentos.\n\nHá ainda um terceiro momento possível: a chegada do registro à central de monitoramento. Em períodos de instabilidade, essa entrega pode atrasar. Ordenar as ocorrências apenas pela chegada pode inverter a sequência real."
      },
      {
        "title": "Retenção de registros e limites da investigação",
        "text": "Se o serviço conserva sete dias de histórico, uma consulta feita hoje não permite descartar um evento de duas semanas atrás. A conclusão correta é que a fonte não cobre o período investigado. O relatório deve indicar essa lacuna e identificar outras fontes disponíveis.\n\nUma boa revisão após o incidente pergunta quanto tempo a equipe levou para perceber o problema e se os registros disponíveis cobriram esse intervalo. O resultado ajuda a avaliar prazos de retenção e necessidades de privacidade."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um arquivo coletado será analisado. Qual prática preserva o material?",
      "options": [
        "Editar diretamente o original",
        "Trabalhar em cópia controlada e preservar o original",
        "Distribuir o arquivo em grupos públicos"
      ],
      "correct": 1,
      "explanation": "Cópias de trabalho reduzem alterações acidentais e ajudam a preservar evidências."
    }
  },
  "incidentes-text-exemplos": {
    "title": "Reconstrução de eventos e linhas do tempo",
    "sections": [
      {
        "title": "Normalização de fusos na linha do tempo",
        "text": "A aplicação registra 12h05 em UTC. A equipe local anota 9h06 no fuso UTC−3. Ao converter o primeiro horário, encontramos 9h05 no horário local. Os fatos estão separados por um minuto. Preserve os valores originais e indique a referência usada na comparação.\n\nA data também pode mudar durante a conversão. Um evento registrado à 1h de terça-feira em UTC corresponde às 22h de segunda-feira no fuso UTC−3. Ignorar essa mudança pode deslocar uma ocorrência para o dia errado."
      },
      {
        "title": "Recuperação de pedidos sem duplicidade",
        "text": "Durante a interrupção, alguns pedidos ficaram em uma fila e outros já receberam confirmação. Reenviar todos poderia duplicar matrículas. A equipe compara os identificadores dos pedidos com os comprovantes registrados e encaminha para processamento apenas os que permanecem pendentes.\n\nSe dois pedidos tiverem nomes iguais, use o identificador de cada solicitação como referência. A mesma pessoa pode realizar duas inscrições legítimas, e pessoas diferentes podem ter o mesmo nome."
      },
      {
        "title": "Monitoramento de erros após a retomada",
        "text": "Nas primeiras horas após a retomada, acompanhe erros, tempo de resposta e quantidade de solicitações pendentes. Se a página abre normalmente, mas a fila continua crescendo, o serviço ainda não recuperou sua capacidade de processamento. Defina quem avaliará esse desvio.\n\nAcompanhe a entrada e a saída da fila. Se chegam 30 pedidos por minuto e o sistema processa 20, a fila cresce em dez por minuto. A página pode parecer disponível enquanto o atraso continua aumentando."
      }
    ],
    "reviewQuestion": {
      "prompt": "Dois logs usam fusos diferentes. O que fazer na linha do tempo?",
      "options": [
        "Ordenar os números sem considerar o fuso",
        "Excluir o registro com horário diferente",
        "Registrar os fusos e interpretar os horários no contexto"
      ],
      "correct": 2,
      "explanation": "A linha do tempo depende da origem e do significado temporal de cada registro."
    }
  },
  "incidentes-quiz-aplicacao": {
    "title": "Análise de cenários de resposta a incidentes"
  },
  "incidentes-video-m2-demonstracao": {
    "title": "Investigando evidências de um comprometimento"
  },
  "incidentes-text-m2-criterios": {
    "title": "Planejamento de contenção e recuperação",
    "sections": [
      {
        "title": "Determinação do alcance e da criticidade",
        "text": "Alcance descreve quantas contas, equipamentos ou serviços foram afetados. Criticidade indica a importância de cada um para a operação. Uma única conta com poderes administrativos pode exigir atenção mais urgente que várias estações com um problema de baixo impacto.\n\nSeparar casos confirmados de casos em análise evita inflar o alcance. Um relatório pode informar duas contas afetadas e cinco ainda sob verificação, deixando claro o que é conhecido e o que pode mudar."
      },
      {
        "title": "Critérios para escolher uma medida de contenção",
        "text": "A contenção deve reduzir o dano sem interromper mais serviços do que o necessário. Quando o problema está limitado a uma conta, restringi-la pode ser suficiente. Se houver sinais em outros sistemas, a equipe reavalia o alcance e ajusta a resposta.\n\nConsidere também o custo de reverter a medida. Uma restrição temporária com responsável e prazo definidos permite reavaliar a decisão conforme chegam novas evidências, sem abandonar a proteção do serviço."
      },
      {
        "title": "Remoção da causa e recuperação segura",
        "text": "Antes da recuperação, a equipe identifica a causa conhecida, corrige a condição que permitiu o incidente e verifica a origem dos dados que pretende restaurar. Depois testa as funções essenciais e acompanha sinais de recorrência. Restaurar uma versão antiga pode reintroduzir a condição que causou o problema.\n\nEscolha a referência de recuperação com base no período investigado. A cópia mais recente pode incluir alterações indesejadas. Já uma cópia muito antiga pode deixar uma quantidade maior de trabalho legítimo para reconciliar."
      },
      {
        "title": "Conta administrativa indevida e exportação inesperada",
        "text": "Em um servidor, aparecem uma conta administrativa não autorizada e uma exportação inesperada. A equipe restringe os acessos envolvidos, preserva os registros e compara horários e sessões. A proximidade entre as ocorrências justifica investigá-las em conjunto, mas ainda não prova que a conta executou a exportação.\n\nMesmo depois de confirmar que uma exportação foi iniciada, verifique se terminou e a qual destino foi entregue. Cada etapa representa uma afirmação diferente sobre o possível impacto nos dados."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação ajuda a delimitar alcance?",
      "options": [
        "Apenas nome do servidor inicial",
        "Ativos, contas, sessões e dados relacionados",
        "Somente cor do alerta"
      ],
      "correct": 1,
      "explanation": "O incidente pode se espalhar por dependências e identidades."
    }
  },
  "incidentes-quiz-m2-criterios": {
    "title": "Decisões durante um incidente",
    "questions": [
      {
        "prompt": "Qual informação ajuda a delimitar alcance?",
        "options": [
          "Apenas nome do servidor inicial",
          "Ativos, contas, sessões e dados relacionados",
          "Somente cor do alerta"
        ],
        "correct": 1,
        "explanation": "O incidente pode se espalhar por dependências e identidades.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Qual prioridade deve orientar uma contenção?",
        "options": [
          "Limitar dano considerando criticidade e operação",
          "Manter qualquer acesso suspeito para observar indefinidamente",
          "Sempre formatar os equipamentos"
        ],
        "correct": 0,
        "explanation": "Contenção proporcional limita dano e preserva necessidades.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Uma hipótese de exfiltração ainda não foi confirmada. Como relatar?",
        "options": [
          "Como perda comprovada de todos os dados",
          "Como evento irrelevante automaticamente",
          "Como hipótese com evidências e lacunas"
        ],
        "correct": 2,
        "explanation": "O relato precisa refletir grau de evidência.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Qual medida pode limitar uma sessão administrativa suspeita?",
        "options": [
          "Exclusão dos registros",
          "Revogação de sessão conforme procedimento",
          "Aumento permanente de privilégio"
        ],
        "correct": 1,
        "explanation": "Contenção de identidade pode interromper uso indevido.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Por que coordenar coleta e contenção?",
        "options": [
          "A contenção nunca altera o ambiente",
          "A ação pode alterar ou eliminar informações",
          "Coleta substitui todas as ações de proteção"
        ],
        "correct": 1,
        "explanation": "Decisões devem preservar evidência quando possível e limitar dano.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Um serviço essencial pode parar. O que avaliar?",
        "options": [
          "Quantidade de computadores disponíveis sem contexto",
          "Alternativa de continuidade e autorização de intervenção",
          "Somente horário do analista"
        ],
        "correct": 1,
        "explanation": "Contenção precisa considerar impacto operacional.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Qual ação trata uma causa de comprometimento conhecida?",
        "options": [
          "Silenciar a regra de detecção",
          "Corrigir a condição e revisar identidades afetadas",
          "Somente reiniciar o serviço"
        ],
        "correct": 1,
        "explanation": "A causa deve ser tratada antes de considerar recuperação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Qual é uma fonte adequada para restaurar?",
        "options": [
          "Arquivo recebido sem origem verificada",
          "Cópia ou artefato conhecido e validado",
          "Qualquer versão disponível"
        ],
        "correct": 1,
        "explanation": "Recuperação requer confiança na origem.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Após restaurar, quais testes fazer?",
        "options": [
          "Somente existência dos arquivos",
          "Função legítima e controles de segurança",
          "Somente abertura da página inicial"
        ],
        "correct": 1,
        "explanation": "O serviço precisa recuperar operação e proteção.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      },
      {
        "prompt": "Qual situação exige reavaliar a recuperação?",
        "options": [
          "Reaparecimento de sinais do incidente",
          "Documentação do responsável",
          "Conclusão de um teste aprovado"
        ],
        "correct": 0,
        "explanation": "Recorrência pode indicar alcance ou causa não tratados.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de contenção e recuperação",
        "studyReference": {
          "unit": "incidentes-text-m2-criterios",
          "label": "Planejamento de contenção e recuperação"
        }
      }
    ]
  },
  "incidentes-video-m2-revisao": {
    "title": "Validando a recuperação de sistemas"
  },
  "incidentes-text-m2-revisao": {
    "title": "Documentação forense e lições aprendidas",
    "sections": [
      {
        "title": "Ordenação cronológica das evidências",
        "text": "Uma linha do tempo reúne horário, fonte, evento e grau de confirmação. Quando dois registros parecem contraditórios, confira fusos e diferenças entre relógios antes de mudar a ordem. Se a dúvida continuar, mantenha o intervalo de incerteza visível no relatório.\n\nUma boa linha do tempo inclui também as decisões da equipe. A hora de uma restrição de conta pode explicar a série de acessos recusados observada logo depois, evitando atribuir todos os eventos à mesma causa."
      },
      {
        "title": "Estrutura do relatório de investigação",
        "text": "O relatório deve permitir que outra pessoa entenda o ocorrido e as decisões tomadas. Apresente o impacto confirmado, a sequência dos fatos e as ações executadas. Separe as hipóteses que ainda dependem de investigação e indique quais evidências sustentam cada conclusão.\n\nUse uma linguagem que diferencie graus de certeza. “O sistema registrou a operação” identifica a fonte. “A operação pode estar relacionada à mudança anterior” deixa clara uma interpretação que ainda depende de verificação."
      },
      {
        "title": "Análise das decisões tomadas durante o incidente",
        "text": "Uma retrospectiva examina o que a equipe sabia no momento de cada decisão. Se a contenção demorou porque ninguém sabia quem podia autorizá-la, atualizar os contatos e ensaiar a aprovação pode ser mais útil que adquirir outra ferramenta de monitoramento.\n\nTransforme a conclusão em uma mudança que possa ser testada. Se houve demora por falta de um contato substituto, estabeleça a escala e simule uma ausência no próximo exercício."
      },
      {
        "title": "Integridade do registro e atribuição de autoria",
        "text": "Um resumo digital, chamado hash, permite comparar o arquivo preservado com uma cópia de referência. A correspondência sustenta a conclusão de que o conteúdo coincide com a referência. Ela não revela quem usou uma sessão para criar uma conta. A autoria exige outras evidências.\n\nTambém importa quando a referência foi produzida. Uma comparação feita depois da coleta pode apoiar a preservação daquele ponto em diante. Ela não explica, sozinha, todas as alterações que o documento sofreu antes de ser coletado."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação ajuda a rastrear um evento na linha do tempo?",
      "options": [
        "Somente a conclusão final",
        "Apenas ordem em que o analista o leu",
        "Fonte, horário e identificador da evidência"
      ],
      "correct": 2,
      "explanation": "A linha do tempo precisa de referência verificável."
    }
  },
  "incidentes-quiz-m2-revisao": {
    "title": "Avaliação prática de resposta e investigação",
    "questions": [
      {
        "prompt": "Qual informação ajuda a rastrear um evento na linha do tempo?",
        "options": [
          "Somente a conclusão final",
          "Apenas ordem em que o analista o leu",
          "Fonte, horário e identificador da evidência"
        ],
        "correct": 2,
        "explanation": "A linha do tempo precisa de referência verificável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Um evento tem horário duvidoso. Como tratá-lo?",
        "options": [
          "Ajustar o horário sem documentação",
          "Registrar incerteza e comparar outras fontes",
          "Excluir da análise sem motivo"
        ],
        "correct": 1,
        "explanation": "A incerteza deve permanecer visível.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "O hash corresponde ao valor original. O que não se pode concluir sozinho?",
        "options": [
          "Que o valor foi calculado",
          "Que o conteúdo comparado permanece igual com alta confiança",
          "Quem praticou as ações registradas"
        ],
        "correct": 2,
        "explanation": "Integridade não comprova autoria humana.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Uma evidência contém informações pessoais. Como compartilhar?",
        "options": [
          "Com todos os funcionários",
          "Em relatório público completo",
          "Somente com autorizados e no escopo necessário"
        ],
        "correct": 2,
        "explanation": "A investigação exige proteção da informação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Qual seção do relatório explica o que não pôde ser verificado?",
        "options": [
          "Lista de ferramentas sem contexto",
          "Limitações",
          "Apenas capa"
        ],
        "correct": 1,
        "explanation": "Limitações delimitam validade das conclusões.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Qual prática melhora a retrospectiva?",
        "options": [
          "Encerrar sem ações porque o serviço voltou",
          "Analisar causas técnicas e de processo",
          "Buscar culpado antes de entender fatos"
        ],
        "correct": 1,
        "explanation": "A aprendizagem precisa orientar melhoria.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Qual característica torna ação corretiva acompanhável?",
        "options": [
          "Apenas descrição ampla do problema",
          "Responsável, prazo e teste de aceite",
          "Somente promessa de revisar"
        ],
        "correct": 1,
        "explanation": "Critérios permitem acompanhar execução.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Uma conta privilegiada indevida foi revogada. O que conferir?",
        "options": [
          "Somente nome de exibição da conta",
          "Sessões, privilégios relacionados e alcance em outros ativos",
          "Apenas horário do desligamento"
        ],
        "correct": 1,
        "explanation": "Outros acessos podem persistir.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Que evidência sustenta recuperação?",
        "options": [
          "Testes aprovados e observação de controles ativos",
          "Somente encerramento do chamado",
          "Apenas mensagem de que houve restauração"
        ],
        "correct": 0,
        "explanation": "A recuperação precisa de verificação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      },
      {
        "prompt": "Qual prática conclui o ciclo de aprendizagem?",
        "options": [
          "Remover registros históricos para evitar revisão",
          "Acompanhar ações de melhoria e reavaliar resultados",
          "Arquivar o caso sem responsáveis"
        ],
        "correct": 1,
        "explanation": "Melhoria contínua exige verificar implementação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Documentação forense e lições aprendidas",
        "studyReference": {
          "unit": "incidentes-text-m2-revisao",
          "label": "Documentação forense e lições aprendidas"
        }
      }
    ]
  },
  "grc-video": {
    "title": "Introdução à governança de segurança"
  },
  "grc-text": {
    "title": "Fundamentos de governança, risco e conformidade",
    "sections": [
      {
        "title": "Introdução à governança de segurança",
        "text": "Governança de segurança define quem toma decisões sobre a proteção das informações e quais objetivos orientam essas escolhas. A gestão de riscos ajuda a comparar possíveis perdas. A conformidade verifica se a organização atende aos requisitos aplicáveis.\n\nUma escola precisa escolher entre trocar um computador e testar a recuperação das matrículas. Para decidir, a direção compara os serviços afetados, o tempo de interrupção possível e as alternativas disponíveis.\n\nUma decisão de governança deve revelar a troca envolvida. Priorizar a recuperação pode reduzir o risco de perder inscrições, mas deixar a troca do equipamento para depois. Registre quem acompanha o risco que permanece e quando o assunto volta à pauta."
      },
      {
        "title": "Distribuição de responsabilidades e decisões",
        "text": "A direção estabelece quanto tempo de interrupção considera aceitável. A equipe técnica avalia os recursos necessários e a secretaria confirma se consegue trabalhar com os dados recuperados. Distribuir essas responsabilidades evita que uma decisão sobre o atendimento seja tomada apenas com base no funcionamento do servidor.\n\nO responsável por executar uma medida pode ser diferente de quem aceita o risco restante. A equipe técnica apresenta os resultados, enquanto a pessoa com autoridade sobre o processo decide se eles atendem às necessidades do serviço."
      },
      {
        "title": "Descrição de cenários de risco",
        "text": "Um cenário de risco liga uma condição a um evento e a uma consequência. “Perder dados” é vago. “Se o único computador com a lista de matrículas falhar, a secretaria poderá perder as inscrições do dia” permite discutir frequência das cópias, recuperação e responsabilidades.\n\nPara melhorar a descrição, acrescente a condição que torna a perda possível: os registros só existem naquela máquina. Esse detalhe mostra por que trocar o equipamento, sem mudar a estratégia de cópias, não elimina a dependência."
      },
      {
        "title": "Impacto do risco nos objetivos do negócio",
        "text": "A mesma hora de indisponibilidade pode ter pouco efeito em um domingo e impedir centenas de inscrições no encerramento do prazo. Para estimar o impacto, considere o calendário, a quantidade de pessoas afetadas e as alternativas de atendimento. O valor do equipamento é apenas uma parte dessa avaliação.\n\nCompare uma escola que recebe inscrições apenas pelo portal com outra que dispõe de atendimento presencial autorizado. A falha técnica pode ser idêntica, mas a segunda tem uma alternativa que reduz o impacto imediato."
      },
      {
        "title": "Verificação da eficácia dos controles",
        "text": "Um controle é uma medida adotada para reduzir um risco. Para saber se funciona, compare o resultado com o objetivo. Se a escola precisa retomar o atendimento em duas horas, o teste termina quando a secretaria volta a trabalhar, e não quando a cópia dos arquivos acaba.\n\nUse o mesmo ponto de partida em exercícios diferentes. Uma medição iniciada na primeira reclamação não pode ser comparada diretamente com outra que começa apenas quando a equipe técnica recebe autorização para agir."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um serviço essencial depende de uma única cópia dos dados. O que registrar?",
      "options": [
        "Apenas comprar uma ferramenta",
        "Impacto da perda, responsável e ação de recuperação a testar",
        "Só pedir mais atenção à equipe"
      ],
      "correct": 1,
      "explanation": "Um risco tratável relaciona consequência concreta, ação verificável e responsável."
    }
  },
  "grc-quiz": {
    "title": "Teste seus conhecimentos sobre GRC"
  },
  "grc-video-m1-demonstracao": {
    "title": "Como funciona a gestão de riscos"
  },
  "grc-text-m1-criterios": {
    "title": "Ameaças, vulnerabilidades e impacto",
    "sections": [
      {
        "title": "Ativos, ameaças e vulnerabilidades",
        "text": "O ativo é aquilo que precisa de proteção. A ameaça é uma possível causa de dano. A vulnerabilidade é uma condição que facilita esse dano. Em uma pasta de matrículas, os documentos são o ativo, a divulgação indevida é o evento temido e o link público sem necessidade é uma vulnerabilidade.\n\nA ameaça pode ser um engano de compartilhamento ou o uso indevido de um acesso. A consequência pode incluir exposição de documentos e perda de confiança das famílias. Nomear cada elemento facilita escolher a medida adequada."
      },
      {
        "title": "Estimativa de probabilidade e impacto",
        "text": "Probabilidade expressa a chance de o evento ocorrer; impacto descreve suas consequências. Uma pasta acessível a muitas pessoas tem exposição diferente de outra restrita à secretaria. Para comparar riscos, defina o que significa baixo, médio ou alto em cada dimensão e registre as razões da classificação.\n\nUma matriz qualitativa ajuda a ordenar os cenários, mas não transforma opiniões em probabilidades exatas. Registre quais informações embasaram a avaliação e o que poderia mudar a classificação."
      },
      {
        "title": "Registro de riscos e responsáveis",
        "text": "Um registro de risco deve deixar claro o cenário, a classificação, os controles atuais e quem acompanha a decisão. Se uma pasta está pública, a equipe pode restringir o compartilhamento e revisar os acessos anteriores. O responsável documenta o resultado e informa quais dúvidas permanecem.\n\nUma entrada útil também inclui a próxima data de revisão. Se o projeto passar a tratar informações mais sensíveis antes dessa data, a mudança de contexto pode justificar uma revisão antecipada."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual é a vulnerabilidade no caso dos arquivos de matrícula?",
      "options": [
        "Compartilhamento público indevido",
        "O prejuízo à privacidade",
        "A possibilidade de exposição"
      ],
      "correct": 0,
      "explanation": "A vulnerabilidade é a configuração que torna possível o acesso indevido."
    }
  },
  "grc-quiz-m1-criterios": {
    "title": "Identifique e classifique riscos",
    "questions": [
      {
        "prompt": "Qual é a vulnerabilidade no caso dos arquivos de matrícula?",
        "options": [
          "Compartilhamento público indevido",
          "O prejuízo à privacidade",
          "A possibilidade de exposição"
        ],
        "correct": 0,
        "explanation": "A vulnerabilidade é a configuração que torna possível o acesso indevido.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ameaças, vulnerabilidades e impacto",
        "studyReference": {
          "unit": "grc-text-m1-criterios",
          "label": "Ameaças, vulnerabilidades e impacto"
        }
      },
      {
        "prompt": "Qual elemento representa a consequência do evento?",
        "options": [
          "Configuração de compartilhamento",
          "A existência de usuários externos",
          "Exposição de dados pessoais"
        ],
        "correct": 2,
        "explanation": "A exposição é o efeito sobre os dados, enquanto a configuração é uma causa.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ameaças, vulnerabilidades e impacto",
        "studyReference": {
          "unit": "grc-text-m1-criterios",
          "label": "Ameaças, vulnerabilidades e impacto"
        }
      },
      {
        "prompt": "O que ajuda a estimar a probabilidade?",
        "options": [
          "Somente o nome do responsável",
          "Exposição e controles existentes",
          "Somente o custo do computador"
        ],
        "correct": 1,
        "explanation": "A probabilidade depende do contexto do evento e das defesas atuais.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ameaças, vulnerabilidades e impacto",
        "studyReference": {
          "unit": "grc-text-m1-criterios",
          "label": "Ameaças, vulnerabilidades e impacto"
        }
      },
      {
        "prompt": "Qual informação permite acompanhar a mitigação?",
        "options": [
          "A cor da planilha",
          "A quantidade de páginas do relatório",
          "Responsável e ação prevista"
        ],
        "correct": 2,
        "explanation": "O responsável e a ação tornam o risco rastreável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ameaças, vulnerabilidades e impacto",
        "studyReference": {
          "unit": "grc-text-m1-criterios",
          "label": "Ameaças, vulnerabilidades e impacto"
        }
      },
      {
        "prompt": "Por que padronizar os critérios da matriz?",
        "options": [
          "Para avaliar riscos de maneira comparável",
          "Para substituir a análise de consequências",
          "Para eliminar toda incerteza"
        ],
        "correct": 0,
        "explanation": "Critérios consistentes ajudam a comparar cenários, sem tornar estimativas infalíveis.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ameaças, vulnerabilidades e impacto",
        "studyReference": {
          "unit": "grc-text-m1-criterios",
          "label": "Ameaças, vulnerabilidades e impacto"
        }
      }
    ]
  },
  "grc-video-m1-revisao": {
    "title": "Entendendo políticas e requisitos de segurança"
  },
  "grc-text-m1-revisao": {
    "title": "LGPD, ISO 27001 e responsabilidades",
    "sections": [
      {
        "title": "Dados pessoais e finalidade do tratamento na LGPD",
        "text": "A Lei Geral de Proteção de Dados Pessoais (LGPD) trata do uso de informações relacionadas a pessoas identificadas ou identificáveis. No cadastro escolar, nome e e-mail são exemplos. Para cada campo, identifique a finalidade da coleta, sua necessidade e a hipótese legal aplicável ao tratamento.\n\nPergunte o que aconteceria se um campo fosse retirado. Se o curso puder funcionar sem ele, a equipe deve examinar se existe outra finalidade legítima e específica para mantê-lo. A conveniência de guardar informações para um uso indefinido não explica a necessidade atual."
      },
      {
        "title": "Controlador, operador e princípios de proteção de dados",
        "text": "O controlador toma as decisões sobre o tratamento dos dados. O operador realiza o tratamento em nome do controlador. Para identificar esses papéis, observe quem decide a finalidade e quem executa as instruções. A organização também precisa comunicar os objetivos da coleta e limitar os dados ao necessário.\n\nAo contratar uma plataforma, descreva as decisões reais de cada parte. Uma empresa pode seguir instruções da escola em determinada operação e tomar decisões próprias em outra. Avalie o papel em relação à operação considerada."
      },
      {
        "title": "Sistema de gestão de segurança da informação e ISO/IEC 27001",
        "text": "Um sistema de gestão de segurança da informação (SGSI) organiza objetivos, responsabilidades, análise de riscos e revisão de resultados. A ISO/IEC 27001 estabelece requisitos para esse sistema. Na prática, a equipe precisa mostrar como escolhe medidas de proteção, acompanha seu uso e corrige falhas.\n\nPense no processo de revisão de acessos. O sistema de gestão relaciona o risco que motivou a revisão, a pessoa responsável, a frequência, as evidências e a decisão tomada quando aparece uma permissão indevida."
      },
      {
        "title": "Cadastro em cursos: necessidade do endereço residencial",
        "text": "Uma plataforma pede o endereço residencial para liberar uma leitura on-line. Se o acesso só exige identificar a conta, qual tarefa depende do endereço? Sem uma finalidade que justifique essa coleta, retirar o campo reduz a quantidade de dados expostos e simplifica o cadastro.\n\nSe a mesma plataforma oferecer a entrega opcional de um livro, o endereço pode ser necessário para aquele envio. O contexto muda: pedir o dado no momento da entrega evita condicionar a leitura digital a uma informação que ela não exige."
      }
    ],
    "reviewQuestion": {
      "prompt": "Que princípio é especialmente relevante ao remover campos desnecessários?",
      "options": [
        "Certificação de software",
        "Necessidade",
        "Disponibilidade de rede"
      ],
      "correct": 1,
      "explanation": "A necessidade limita a coleta ao que se justifica para o propósito."
    }
  },
  "grc-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de GRC",
    "questions": [
      {
        "prompt": "Que princípio é especialmente relevante ao remover campos desnecessários?",
        "options": [
          "Certificação de software",
          "Necessidade",
          "Disponibilidade de rede"
        ],
        "correct": 1,
        "explanation": "A necessidade limita a coleta ao que se justifica para o propósito.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "LGPD, ISO 27001 e responsabilidades",
        "studyReference": {
          "unit": "grc-text-m1-revisao",
          "label": "LGPD, ISO 27001 e responsabilidades"
        }
      },
      {
        "prompt": "Quem decide sobre o tratamento de dados?",
        "options": [
          "Todo visitante do site",
          "O controlador",
          "O fornecedor de internet em qualquer situação"
        ],
        "correct": 1,
        "explanation": "O controlador define as decisões do tratamento dentro do contexto aplicável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "LGPD, ISO 27001 e responsabilidades",
        "studyReference": {
          "unit": "grc-text-m1-revisao",
          "label": "LGPD, ISO 27001 e responsabilidades"
        }
      },
      {
        "prompt": "Qual é a finalidade central do SGSI?",
        "options": [
          "Impedir qualquer falha por decreto",
          "Gerenciar a segurança da informação de forma organizada",
          "Substituir todos os sistemas de informação"
        ],
        "correct": 1,
        "explanation": "O SGSI conecta riscos, controles, responsabilidades e melhoria.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "LGPD, ISO 27001 e responsabilidades",
        "studyReference": {
          "unit": "grc-text-m1-revisao",
          "label": "LGPD, ISO 27001 e responsabilidades"
        }
      },
      {
        "prompt": "Qual é uma evidência de que uma política é aplicada?",
        "options": [
          "Um anúncio genérico sobre segurança",
          "Registro de revisão de acessos realizado",
          "Uma política sem data e sem execução"
        ],
        "correct": 1,
        "explanation": "O registro documenta uma ação verificável.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "LGPD, ISO 27001 e responsabilidades",
        "studyReference": {
          "unit": "grc-text-m1-revisao",
          "label": "LGPD, ISO 27001 e responsabilidades"
        }
      },
      {
        "prompt": "Qual atitude melhor atende ao caso da plataforma?",
        "options": [
          "Reavaliar a finalidade do endereço e eliminar a coleta se não necessária",
          "Tornar todos os dados visíveis aos administradores",
          "Coletar mais dados para justificar o endereço"
        ],
        "correct": 0,
        "explanation": "A análise de necessidade evita coleta excessiva.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "LGPD, ISO 27001 e responsabilidades",
        "studyReference": {
          "unit": "grc-text-m1-revisao",
          "label": "LGPD, ISO 27001 e responsabilidades"
        }
      }
    ]
  },
  "grc-video-pratica": {
    "title": "Aplicando a gestão de riscos em uma organização"
  },
  "grc-text-aprofundamento": {
    "title": "Tratamento de riscos e evidências de controles",
    "sections": [
      {
        "title": "Estratégias de tratamento de riscos",
        "text": "A escolha do tratamento depende da causa e do efeito do risco. A escola pode deixar de coletar um documento desnecessário, restringir o acesso a uma pasta ou repartir parte das perdas financeiras por contrato. Cada alternativa modifica uma parte diferente do cenário.\n\nTambém é possível combinar estratégias. A escola pode deixar de receber documentos sem finalidade, restringir os arquivos que ainda precisa manter e estabelecer um procedimento de recuperação para perdas acidentais."
      },
      {
        "title": "Evidências de execução e de eficácia",
        "text": "Uma política de cópias diárias mostra a regra. O histórico de execuções mostra se a tarefa aconteceu. Um exercício de restauração demonstra se os arquivos podem ser usados novamente. A evidência adequada depende de a pergunta ser sobre a regra, sua execução ou seu resultado.\n\nSe a tarefa de cópia registrou sucesso, mas a equipe não consegue abrir os documentos recuperados, existem duas conclusões diferentes: a execução foi registrada e a recuperação falhou. A ação corretiva deve investigar essa diferença."
      },
      {
        "title": "Risco residual entre cópias de segurança",
        "text": "Risco residual é a exposição que permanece depois das medidas de proteção. Se a única cópia é feita à meia-noite e o sistema falha às 8h, até oito horas de alterações podem ficar de fora. A direção precisa decidir se essa perda é aceitável ou se as cópias devem ser mais frequentes.\n\nO intervalo máximo não significa que houve oito horas de trabalho perdido. Se não ocorreram mudanças durante a madrugada, a perda real pode ser pequena. Diferencie a exposição potencial dos registros efetivamente ausentes."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um risco diz apenas “problema no sistema”. Como torná-lo tratável?",
      "options": [
        "Descrever recurso, evento, condições e consequência",
        "Adicionar nomes de ferramentas sem contexto",
        "Substituir por uma promessa de segurança total"
      ],
      "correct": 0,
      "explanation": "Um registro concreto permite avaliar impacto e escolher uma ação adequada."
    }
  },
  "grc-text-exemplos": {
    "title": "Continuidade de negócios e acompanhamento de riscos",
    "sections": [
      {
        "title": "Metas de recuperação e perda aceitável de dados",
        "text": "A secretaria aceita perder até uma hora de registros e precisa retomar o trabalho em até quatro horas. O primeiro limite orienta o ponto de recuperação dos dados (RPO). O segundo orienta o tempo de recuperação do serviço (RTO). Cumprir uma meta não garante a outra.\n\nEm uma falha às 15h, a meta de perda de uma hora exige recuperar um estado de pelo menos 14h. A meta de retomada de quatro horas indica retorno até as 19h. Uma cópia das 13h restaurada às 16h atenderia apenas à segunda meta."
      },
      {
        "title": "Dependência de um único equipamento para as cópias",
        "text": "Uma cópia no mesmo computador pode ajudar a desfazer uma edição acidental. Se o equipamento inteiro falhar, o original e a cópia podem desaparecer juntos. Um destino independente reduz essa dependência, desde que a equipe consiga acessá-lo durante a falha.\n\nA independência também envolve os meios de acesso. Uma cópia armazenada em outro lugar pode estar fora de alcance se a única forma de autorizá-la depender do computador que falhou."
      },
      {
        "title": "Atrasos de autorização na recuperação do serviço",
        "text": "O exercício levou seis horas para uma meta de quatro. A equipe passou quase três horas esperando autorização. O maior atraso ocorreu antes da restauração técnica. Definir substitutos para os responsáveis e repetir o exercício permite verificar se o novo processo resolve o problema.\n\nSe o exercício seguinte durar quatro horas e meia, houve melhora de uma hora e meia. Ainda assim, a meta ficou meia hora distante. Registrar o avanço e o desvio restante orienta a próxima decisão."
      }
    ],
    "reviewQuestion": {
      "prompt": "Há política de backup, mas nenhum teste de restauração. O que falta?",
      "options": [
        "Uma nova capa para a política",
        "Evidência de que o processo funciona na recuperação",
        "Somente a nota fiscal do armazenamento"
      ],
      "correct": 1,
      "explanation": "Documento e execução são coisas diferentes. O teste permite verificar efetividade."
    }
  },
  "grc-quiz-aplicacao": {
    "title": "Análise de cenários de governança"
  },
  "grc-video-m2-demonstracao": {
    "title": "Investigando falhas de conformidade"
  },
  "grc-text-m2-criterios": {
    "title": "Planejamento de controles e mitigação de riscos",
    "sections": [
      {
        "title": "Prevenção, redução, compartilhamento e aceitação de riscos",
        "text": "Evitar um risco envolve retirar a atividade que o origina. Reduzir significa diminuir a probabilidade ou o impacto. Compartilhar distribui parte das consequências com outra parte. Aceitar é decidir, com a autoridade apropriada, conviver com a exposição restante e acompanhá-la.\n\nAceitar uma exposição não significa esquecê-la. Registre o motivo, quem tomou a decisão e quais mudanças exigem reavaliação. Um aumento no número de pessoas afetadas pode tornar inadequada uma aceitação anterior."
      },
      {
        "title": "Controles preventivos, detectivos e corretivos",
        "text": "Um controle preventivo busca impedir o evento, como uma restrição de edição. Um controle detectivo chama atenção para o ocorrido, como um alerta de alteração. Um controle corretivo ajuda a reparar o efeito, como recuperar a versão anterior de um arquivo.\n\nAlgumas medidas cumprem mais de uma função. Uma revisão periódica identifica acessos indevidos e pode levar à retirada deles. Para avaliá-la, separe quantos desvios foram encontrados de quantos foram efetivamente corrigidos."
      },
      {
        "title": "Testes de restauração e indicadores de continuidade",
        "text": "Um teste de restauração deve medir o intervalo até a retomada, a idade dos dados recuperados e a capacidade de executar a tarefa principal. Se três de quatro testes atingiram a meta, a taxa de sucesso foi de 75%. O resultado que falhou merece análise própria.\n\nA média pode esconder um resultado crítico. Três recuperações rápidas não compensam automaticamente uma falha justamente no serviço de maior impacto. Apresente os resultados por serviço e destaque os desvios relevantes."
      },
      {
        "title": "Tratamento da indisponibilidade do sistema de pedidos",
        "text": "Uma empresa depende do sistema de pedidos para registrar vendas. A equipe combina monitoramento, recuperação testada e um fluxo temporário para receber solicitações. Depois mede quantos pedidos ficaram pendentes e quanto tempo levou para normalizar o atendimento. Esses dados orientam a decisão sobre o risco restante.\n\nUma alternativa manual resolve apenas parte da interrupção. Se os pedidos anotados em papel não forem associados ao registro eletrônico depois, a organização pode perder vendas ou realizar entregas duplicadas."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual opção corresponde a evitar um risco?",
      "options": [
        "Registrar o risco sem tomar decisão",
        "Encerrar a atividade que origina o risco",
        "Comprar um seguro mantendo a atividade"
      ],
      "correct": 1,
      "explanation": "Evitar altera ou elimina a atividade causadora."
    }
  },
  "grc-quiz-m2-criterios": {
    "title": "Decisões de tratamento de riscos",
    "questions": [
      {
        "prompt": "Qual opção corresponde a evitar um risco?",
        "options": [
          "Registrar o risco sem tomar decisão",
          "Encerrar a atividade que origina o risco",
          "Comprar um seguro mantendo a atividade"
        ],
        "correct": 1,
        "explanation": "Evitar altera ou elimina a atividade causadora.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "O que significa risco residual?",
        "options": [
          "Custo total de todos os controles",
          "Risco que nunca foi identificado",
          "Risco remanescente após o tratamento"
        ],
        "correct": 2,
        "explanation": "Os controles podem reduzir riscos sem eliminá-los.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Qual controle é principalmente detectivo?",
        "options": [
          "Alerta de falha de acesso",
          "Restauração de cópia após perda",
          "Revogação preventiva de permissão"
        ],
        "correct": 0,
        "explanation": "O alerta identifica um evento para análise.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Qual controle ajuda na recuperação após perda de arquivos?",
        "options": [
          "Restauração testada",
          "Matriz sem revisão",
          "Bloqueio de acesso sem cópia"
        ],
        "correct": 0,
        "explanation": "A recuperação depende de cópias restauráveis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Qual é a melhor evidência de recuperação?",
        "options": [
          "Resultado documentado de teste de restauração",
          "Quantidade de arquivos anunciada",
          "Compra de armazenamento sem teste"
        ],
        "correct": 0,
        "explanation": "O teste demonstra se a recuperação funciona.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Ao aceitar um risco residual, o gestor deve fazer o quê?",
        "options": [
          "Concluir que o risco desapareceu",
          "Eliminar o registro do risco",
          "Documentar a decisão conforme os critérios definidos"
        ],
        "correct": 2,
        "explanation": "A aceitação exige decisão consciente e acompanhável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Qual informação torna um plano de tratamento executável?",
        "options": [
          "Apenas o nome da ferramenta",
          "Apenas a classificação de risco",
          "Responsável, prazo e verificação"
        ],
        "correct": 2,
        "explanation": "O plano precisa dizer quem executa, quando e como comprovar.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Qual indicador mede a execução da revisão de acessos?",
        "options": [
          "Percentual de acessos revisados",
          "Quantidade de reuniões sem ata",
          "Tamanho da rede em metros"
        ],
        "correct": 0,
        "explanation": "O indicador acompanha o controle diretamente.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Por que combinar prevenção, detecção e recuperação?",
        "options": [
          "Porque o risco nunca precisa ser reavaliado",
          "Porque um controle deixa o outro inútil",
          "Porque cada tipo atua em uma parte do cenário"
        ],
        "correct": 2,
        "explanation": "As camadas abordam diferentes momentos e consequências.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      },
      {
        "prompt": "Um teste de recuperação falhou. Qual é a decisão apropriada?",
        "options": [
          "Corrigir a causa e testar novamente",
          "Aumentar a nota de conformidade sem evidência",
          "Declarar o plano concluído"
        ],
        "correct": 0,
        "explanation": "O resultado deve motivar correção e nova verificação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de controles e mitigação de riscos",
        "studyReference": {
          "unit": "grc-text-m2-criterios",
          "label": "Planejamento de controles e mitigação de riscos"
        }
      }
    ]
  },
  "grc-video-m2-revisao": {
    "title": "Verificando a eficácia dos controles"
  },
  "grc-text-m2-revisao": {
    "title": "Auditoria e melhoria contínua",
    "sections": [
      {
        "title": "Escopo, critérios e amostragem de auditoria",
        "text": "O escopo delimita o que será auditado. O critério define o resultado esperado. A amostra seleciona os registros que serão examinados. Para revisar desligamentos de um trimestre, por exemplo, compare as datas de saída com as datas de revogação exigidas pela política.\n\nSe o processo variar conforme o vínculo, inclua funcionários e prestadores na seleção. Uma amostra composta somente por funcionários pode não revelar atrasos no encerramento de contratos externos."
      },
      {
        "title": "Documentação de achados e não conformidades",
        "text": "Uma não conformidade é o descumprimento de um requisito. Se a política exige revogação no dia da saída e uma conta permaneceu ativa por mais dois dias, o achado deve citar a regra, o registro observado e a diferença. Evite atribuir culpa sem evidências.\n\nHá diferença entre ausência de evidência e evidência de descumprimento. Um documento ausente pode impedir a confirmação da data. Já um registro confiável de revogação tardia demonstra o atraso em relação à regra."
      },
      {
        "title": "Correção imediata e tratamento da causa",
        "text": "Desativar uma conta antiga corrige o problema imediato. Uma ação corretiva busca impedir a repetição. Se a equipe de TI não recebeu a informação de desligamento, revisar o fluxo de comunicação entre setores pode resolver a causa que manteve a conta ativa.\n\nUma investigação da causa deve examinar a sequência inteira: quando o desligamento foi decidido, quando foi comunicado e quando o acesso foi retirado. A diferença entre esses horários localiza o atraso."
      },
      {
        "title": "Verificação de eficácia no ciclo de auditoria",
        "text": "Após alterar o processo, examine desligamentos posteriores usando o mesmo critério. Se as contas passaram a ser desativadas no prazo, há evidência de melhora na amostra. Se persistirem atrasos, identifique em qual etapa ocorrem e atribua uma nova ação ao responsável.\n\nA equipe pode acompanhar a proporção de contas encerradas no prazo e o maior atraso observado. Um indicador mostra o desempenho geral; o outro destaca a exposição mais longa, que pode exigir uma medida específica."
      }
    ],
    "reviewQuestion": {
      "prompt": "O que deve ser definido antes de coletar evidências?",
      "options": [
        "Apenas o formato do relatório",
        "Escopo e critérios",
        "Conclusão obrigatória da auditoria"
      ],
      "correct": 1,
      "explanation": "Escopo e critérios orientam uma avaliação verificável."
    }
  },
  "grc-quiz-m2-revisao": {
    "title": "Avaliação prática de GRC",
    "questions": [
      {
        "prompt": "O que deve ser definido antes de coletar evidências?",
        "options": [
          "Apenas o formato do relatório",
          "Escopo e critérios",
          "Conclusão obrigatória da auditoria"
        ],
        "correct": 1,
        "explanation": "Escopo e critérios orientam uma avaliação verificável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Qual registro é mais útil para confirmar a revogação?",
        "options": [
          "Declaração genérica de que tudo foi feito",
          "Imagem decorativa do procedimento",
          "Horário e estado efetivo da conta"
        ],
        "correct": 2,
        "explanation": "O registro verifica a execução do controle.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Se um requisito não foi cumprido, como registrar o achado?",
        "options": [
          "Critério, evidência e diferença observada",
          "Opinião sobre a personalidade do responsável",
          "Somente uma nota sem contexto"
        ],
        "correct": 0,
        "explanation": "Um achado precisa ser sustentado por fatos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "O que é uma correção imediata de uma conta indevida?",
        "options": [
          "Ignorar até a próxima auditoria",
          "Reescrever toda a política antes de agir",
          "Revogar sua permissão"
        ],
        "correct": 2,
        "explanation": "A revogação remove o acesso indevido atual.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "O que é ação corretiva para impedir repetição?",
        "options": [
          "Revogar apenas a conta e encerrar a análise",
          "Investigar e ajustar a falha de comunicação entre setores",
          "Excluir o registro do problema"
        ],
        "correct": 1,
        "explanation": "A ação trata a causa da repetição.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Por que testar a eficácia após corrigir?",
        "options": [
          "Para verificar se a causa foi controlada",
          "Para evitar qualquer acompanhamento futuro",
          "Para aumentar o volume do relatório"
        ],
        "correct": 0,
        "explanation": "A eficácia precisa ser demonstrada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "O que uma amostra limitada permite afirmar?",
        "options": [
          "Que toda a empresa está certamente sem problemas",
          "Que registros futuros serão sempre corretos",
          "Resultados relativos ao escopo analisado"
        ],
        "correct": 2,
        "explanation": "A conclusão deve respeitar os limites da evidência.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Qual prática preserva a comparabilidade de indicadores?",
        "options": [
          "Manter critérios equivalentes entre ciclos",
          "Excluir os resultados negativos",
          "Alterar a escala sempre que há falhas"
        ],
        "correct": 0,
        "explanation": "Critérios estáveis ajudam a interpretar mudanças.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Que atitude conecta auditoria à gestão de riscos?",
        "options": [
          "Revisar prioridades e controles com base nos achados",
          "Arquivar achados sem responsável",
          "Avaliar apenas a aparência dos documentos"
        ],
        "correct": 0,
        "explanation": "Os achados orientam decisões de tratamento.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      },
      {
        "prompt": "Quando uma ação deve ser considerada efetivamente concluída?",
        "options": [
          "Quando é mencionada numa reunião",
          "Após execução e verificação do resultado",
          "Quando é adicionada a uma planilha"
        ],
        "correct": 1,
        "explanation": "A conclusão requer evidências de execução e eficácia.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria e melhoria contínua",
        "studyReference": {
          "unit": "grc-text-m2-revisao",
          "label": "Auditoria e melhoria contínua"
        }
      }
    ]
  },
  "iam-video": {
    "title": "Introdução à gestão de identidades"
  },
  "iam-text": {
    "title": "Fundamentos de autenticação e autorização",
    "sections": [
      {
        "title": "Introdução à gestão de identidades e acessos",
        "text": "A gestão de identidades e acessos (IAM) organiza quem pode usar um sistema, quais recursos cada pessoa pode consultar e por quanto tempo essas permissões continuam válidas.\n\nEm um portal escolar, uma estudante e uma professora entram com contas válidas. A estudante consulta suas notas. A professora lança resultados apenas nas turmas que acompanha. A diferença está nas permissões vinculadas a cada identidade.\n\nA identidade acompanha a pessoa, mas os direitos podem mudar. Se a estudante passar a atuar como monitora, a escola pode conceder tarefas adicionais em uma turma específica sem transformá-la em professora de todas as disciplinas."
      },
      {
        "title": "Autenticação e autorização de usuários",
        "text": "Autenticar é verificar a identidade apresentada. Autorizar é decidir se essa identidade pode realizar determinada operação. Uma professora pode comprovar sua identidade corretamente e ainda receber uma recusa ao tentar lançar notas de uma turma que não lhe foi atribuída.\n\nUma recusa depois do login não indica necessariamente uma senha incorreta. Ao atender o chamado, a equipe deve perguntar se a pessoa conseguiu entrar e em qual operação apareceu a mensagem. Isso ajuda a distinguir um problema de identidade de um problema de permissão."
      },
      {
        "title": "Menor privilégio por ação, recurso e prazo",
        "text": "O menor privilégio limita o acesso à tarefa necessária. Para uma professora substituta, a escola pode autorizar o lançamento de notas da turma B até sexta-feira. A regra delimita a ação, o recurso e o prazo sem copiar todas as permissões de outra pessoa.\n\nObserve que limitar apenas o prazo não basta. Se a substituta receber todas as turmas da escola durante a semana, o excesso de acesso continuará existindo até sexta-feira. Ação, recurso e duração devem ser avaliados em conjunto."
      },
      {
        "title": "Rastreabilidade das ações em contas individuais",
        "text": "Se cinco pessoas usam uma única conta, o histórico pode mostrar qual login alterou uma nota, mas não qual pessoa o utilizou. Contas individuais e registros protegidos melhoram a rastreabilidade e permitem retirar o acesso de uma pessoa sem interromper o trabalho das outras.\n\nA conta individual melhora a investigação, mas o registro do nome da conta não garante sozinho quem estava diante da tela. Sessões abandonadas ou credenciais compartilhadas enfraquecem essa relação. Por isso, os hábitos de uso também importam."
      },
      {
        "title": "Gestão de acessos na entrada, mudança e saída",
        "text": "Na entrada, a organização confirma a função e concede os acessos aprovados. Na mudança de setor, compara as novas tarefas com as antigas. Na saída, confirma que os acessos terminaram. A mudança merece atenção especial porque a conta continua ativa e pode acumular permissões.\n\nUma forma de revisar a mudança é escrever duas listas: tarefas que começam no novo setor e tarefas que deixam de existir. A equipe usa a segunda lista para identificar permissões a retirar, inclusive as concedidas por exceção."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma analista mudou de setor. Como atualizar os acessos?",
      "options": [
        "Manter todos os antigos para sempre",
        "Compartilhar a conta do gestor",
        "Remover acessos antigos desnecessários e conceder os aprovados"
      ],
      "correct": 2,
      "explanation": "A revisão evita o acúmulo de privilégios que já não correspondem à função."
    }
  },
  "iam-quiz": {
    "title": "Teste seus conhecimentos sobre IAM"
  },
  "iam-video-m1-demonstracao": {
    "title": "Como funciona o controle de acesso"
  },
  "iam-text-m1-criterios": {
    "title": "Credenciais, funções e autenticação multifator",
    "sections": [
      {
        "title": "Credenciais e fatores de autenticação",
        "text": "A autenticação multifator combina categorias diferentes de prova: algo que a pessoa sabe, possui ou é. Uma senha e uma chave física combinam conhecimento e posse. Uma senha e um PIN continuam sendo duas informações que a pessoa conhece, portanto não constituem dois fatores distintos.\n\nUma confirmação inesperada no celular merece atenção. Se a pessoa não iniciou o acesso, deve recusar a solicitação e usar o canal conhecido para avisar o suporte. Aprovar por hábito enfraquece justamente a verificação adicional."
      },
      {
        "title": "Permissões por função e identidade de serviço",
        "text": "Uma função agrupa permissões necessárias para um trabalho. Uma identidade de serviço representa uma aplicação ou rotina automática. O atendente consulta pedidos; o serviço de faturamento registra cobranças. Cada identidade precisa apenas das operações necessárias à sua finalidade.\n\nA identidade de serviço também precisa de uma pessoa ou equipe responsável. Quando a rotina de faturamento for substituída, alguém deverá confirmar se a conta antiga ainda é usada e coordenar sua retirada."
      },
      {
        "title": "Atlas: privilégios administrativos no atendimento",
        "text": "Na empresa Atlas, um atendente recebeu acesso administrativo para resolver uma tarefa de consulta. A equipe identifica quais relatórios ele realmente precisa abrir e ajusta a função. A correção funciona quando o atendente consegue consultar os pedidos sem poder administrar contas.\n\nPara avaliar a mudança, escolha duas tarefas de exemplo. O atendente deve localizar um pedido pelo número e consultar seu andamento. Já a alteração de privilégios de outra conta deve permanecer indisponível. Os dois resultados são necessários."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual combinação representa fatores distintos?",
      "options": [
        "Senha e chave física",
        "Senha e PIN",
        "Duas senhas diferentes"
      ],
      "correct": 0,
      "explanation": "Senha é conhecimento e chave física é posse."
    }
  },
  "iam-quiz-m1-criterios": {
    "title": "Identifique permissões inadequadas",
    "questions": [
      {
        "prompt": "Qual combinação representa fatores distintos?",
        "options": [
          "Senha e chave física",
          "Senha e PIN",
          "Duas senhas diferentes"
        ],
        "correct": 0,
        "explanation": "Senha é conhecimento e chave física é posse.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, funções e autenticação multifator",
        "studyReference": {
          "unit": "iam-text-m1-criterios",
          "label": "Credenciais, funções e autenticação multifator"
        }
      },
      {
        "prompt": "Qual decisão pertence à autorização?",
        "options": [
          "Cadastrar um nome de usuário",
          "Permitir a consulta de pedidos",
          "Verificar a prova de identidade"
        ],
        "correct": 1,
        "explanation": "A autorização define o que pode ser feito.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, funções e autenticação multifator",
        "studyReference": {
          "unit": "iam-text-m1-criterios",
          "label": "Credenciais, funções e autenticação multifator"
        }
      },
      {
        "prompt": "Qual acesso é apropriado a um atendente?",
        "options": [
          "Alterar qualquer configuração do servidor",
          "Administrar todas as contas",
          "Consultar pedidos necessários ao trabalho"
        ],
        "correct": 2,
        "explanation": "A permissão deve acompanhar a função.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, funções e autenticação multifator",
        "studyReference": {
          "unit": "iam-text-m1-criterios",
          "label": "Credenciais, funções e autenticação multifator"
        }
      },
      {
        "prompt": "Como tratar uma identidade de aplicação?",
        "options": [
          "Dispensar toda autenticação",
          "Limitar seus privilégios às operações necessárias",
          "Usar sempre uma conta administrativa compartilhada"
        ],
        "correct": 1,
        "explanation": "Identidades de serviço também exigem proteção e controle.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, funções e autenticação multifator",
        "studyReference": {
          "unit": "iam-text-m1-criterios",
          "label": "Credenciais, funções e autenticação multifator"
        }
      },
      {
        "prompt": "Como confirmar a correção do excesso de privilégios?",
        "options": [
          "Verificar apenas se o usuário entra",
          "Restaurar o acesso amplo para evitar problemas",
          "Testar as tarefas necessárias e as ações que devem ser negadas"
        ],
        "correct": 2,
        "explanation": "Os testes positivos e negativos verificam a autorização.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Credenciais, funções e autenticação multifator",
        "studyReference": {
          "unit": "iam-text-m1-criterios",
          "label": "Credenciais, funções e autenticação multifator"
        }
      }
    ]
  },
  "iam-video-m1-revisao": {
    "title": "Entendendo o princípio do menor privilégio"
  },
  "iam-text-m1-revisao": {
    "title": "Ciclo de vida das identidades e acessos",
    "sections": [
      {
        "title": "Concessão, alteração e revogação de acessos",
        "text": "A concessão cria um acesso aprovado, a alteração adapta uma permissão existente e a revogação a encerra. Uma mudança de cargo pode exigir as três ações. Registre o motivo e a aprovação de cada uma para que a revisão posterior possa reconstruir a decisão.\n\nA aprovação deve identificar o recurso e a ação, em vez de autorizar genericamente “acesso ao sistema”. Essa precisão ajuda a distinguir a permissão solicitada da permissão efetivamente entregue."
      },
      {
        "title": "Validade de permissões, sessões e tokens",
        "text": "Uma sessão representa uma interação já autenticada. Um token pode permitir que um serviço reconheça uma autorização durante certo período. Dependendo do sistema, retirar uma permissão não encerra imediatamente todas as sessões. Confirme o comportamento e trate os acessos ativos conforme o procedimento.\n\nConsidere um prestador contratado por sete dias. O cadastro registra a data de término, mas uma sessão ainda pode estar aberta nesse momento. A equipe deve conhecer o comportamento do serviço e confirmar que a autorização terminou no prazo previsto."
      },
      {
        "title": "Transição de compras para o financeiro",
        "text": "Uma funcionária sai de compras e entra no financeiro. Além de liberar os lançamentos necessários, a equipe remove a aprovação de pedidos de compra. Para conferir a mudança, verifica uma tarefa nova que deve funcionar e uma antiga que deve ser recusada.\n\nDurante uma transição, pode haver necessidade de concluir uma tarefa antiga. Nesse caso, defina qual operação continua necessária e por quanto tempo. Preservar todas as permissões anteriores seria uma solução mais ampla do que o trabalho exige."
      }
    ],
    "reviewQuestion": {
      "prompt": "Ao mudar de função, o que avaliar?",
      "options": [
        "Permissões novas e antigas",
        "Apenas a nova senha",
        "Somente a foto do perfil"
      ],
      "correct": 0,
      "explanation": "O ciclo de mudança deve tratar privilégios acumulados."
    }
  },
  "iam-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de IAM",
    "questions": [
      {
        "prompt": "Ao mudar de função, o que avaliar?",
        "options": [
          "Permissões novas e antigas",
          "Apenas a nova senha",
          "Somente a foto do perfil"
        ],
        "correct": 0,
        "explanation": "O ciclo de mudança deve tratar privilégios acumulados.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ciclo de vida das identidades e acessos",
        "studyReference": {
          "unit": "iam-text-m1-revisao",
          "label": "Ciclo de vida das identidades e acessos"
        }
      },
      {
        "prompt": "O que caracteriza uma concessão temporária bem gerida?",
        "options": [
          "Finalidade, prazo e responsável",
          "Compartilhamento de conta",
          "Prazo indefinido"
        ],
        "correct": 0,
        "explanation": "A validade e a finalidade precisam ser controladas.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ciclo de vida das identidades e acessos",
        "studyReference": {
          "unit": "iam-text-m1-revisao",
          "label": "Ciclo de vida das identidades e acessos"
        }
      },
      {
        "prompt": "Por que verificar sessões após desativar uma conta?",
        "options": [
          "Alguns sistemas mantêm sessões ou tokens válidos",
          "Toda sessão necessariamente termina no mesmo instante",
          "Sessões não têm relação com o acesso"
        ],
        "correct": 0,
        "explanation": "O comportamento depende do sistema e requer verificação.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ciclo de vida das identidades e acessos",
        "studyReference": {
          "unit": "iam-text-m1-revisao",
          "label": "Ciclo de vida das identidades e acessos"
        }
      },
      {
        "prompt": "Qual resultado demonstra a mudança correta no caso?",
        "options": [
          "Lançamentos permitidos e compras negadas",
          "Acesso total aos dois setores",
          "Bloqueio de todas as funções"
        ],
        "correct": 0,
        "explanation": "O novo acesso deve corresponder ao novo papel.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ciclo de vida das identidades e acessos",
        "studyReference": {
          "unit": "iam-text-m1-revisao",
          "label": "Ciclo de vida das identidades e acessos"
        }
      },
      {
        "prompt": "Qual é o objetivo da revisão periódica?",
        "options": [
          "Confirmar se privilégios ainda são adequados",
          "Aumentar acessos por padrão",
          "Apagar registros de concessão"
        ],
        "correct": 0,
        "explanation": "A revisão compara necessidades e permissões reais.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Ciclo de vida das identidades e acessos",
        "studyReference": {
          "unit": "iam-text-m1-revisao",
          "label": "Ciclo de vida das identidades e acessos"
        }
      }
    ]
  },
  "iam-video-pratica": {
    "title": "Gerenciando acessos em uma organização"
  },
  "iam-text-aprofundamento": {
    "title": "Modelos de controle de acesso e privilégios",
    "sections": [
      {
        "title": "Controle de acesso por função e por atributo",
        "text": "No controle por função, o papel de professor reúne permissões comuns. No controle por atributos, a decisão também pode considerar a turma atribuída à pessoa e a turma vinculada ao registro. A combinação permite lançar notas sem abrir acesso a todas as turmas da escola.\n\nUma regra por atributo depende da qualidade dos dados utilizados. Se a turma atribuída à professora estiver desatualizada, a decisão poderá ser incorreta mesmo que o sistema aplique a regra exatamente como foi escrita."
      },
      {
        "title": "Autenticação multifator e separação de responsabilidades",
        "text": "Uma pessoa pode entrar com dois fatores e ainda ter autorização indevida para aprovar o próprio pagamento. O primeiro controle reforça a identificação. A separação de responsabilidades exige que outra pessoa aprove a operação. São proteções diferentes para riscos diferentes.\n\nPense em um pagamento que exige dois aprovadores. Duas confirmações feitas pela mesma pessoa não criam uma revisão independente. A política precisa identificar as pessoas envolvidas e impedir que uma acumule as duas decisões."
      },
      {
        "title": "Acúmulo de permissões diretas e herdadas",
        "text": "Uma permissão direta é concedida à conta. Uma permissão herdada vem de um grupo ou função. Se a pessoa sair de um grupo e continuar consultando um relatório, procure outros vínculos e confira como o sistema combina permissões e restrições antes de concluir que a revogação falhou.\n\nO inverso também ocorre. Uma pessoa pode ter recebido uma permissão direta e continuar impedida por outra restrição vigente. O resultado final depende das regras de precedência do sistema e precisa ser conferido no recurso."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma conta usa MFA e tem privilégios excessivos. O que ainda precisa ser corrigido?",
      "options": [
        "Somente a senha do Wi-Fi",
        "Nada porque MFA substitui autorização",
        "As permissões autorizadas para sua função"
      ],
      "correct": 2,
      "explanation": "Autenticação reforçada não define o conjunto de recursos e ações permitidos."
    }
  },
  "iam-text-exemplos": {
    "title": "Concessão, revisão e revogação de permissões",
    "sections": [
      {
        "title": "Matriz de permissões por tarefa",
        "text": "A matriz de permissões cruza funções com tarefas. Em uma biblioteca, o leitor consulta o catálogo, o bibliotecário registra empréstimos e o auditor consulta o histórico. Explicitar quem pode editar e quem pode apenas ler ajuda a localizar acessos que excedem as atribuições.\n\nUma tabela com três funções e quatro tarefas contém doze combinações para discutir. Comece pelas operações que alteram ou excluem dados. Para cada permissão, peça ao responsável um exemplo de tarefa que a justifique."
      },
      {
        "title": "Conflito entre cadastro de fornecedores e aprovação de pagamentos",
        "text": "Uma analista mantém a permissão de cadastrar fornecedores depois de receber a função de aprovar pagamentos. Cada permissão pode fazer sentido isoladamente, mas a combinação permite controlar duas partes incompatíveis do processo. A revisão deve analisar o conjunto de poderes da pessoa.\n\nO conflito é mais fácil de perceber quando se acompanha uma transação inteira. A mesma pessoa poderia registrar um novo favorecido e aprovar o envio de dinheiro para ele. Uma aprovação independente cria uma oportunidade de verificar o cadastro."
      },
      {
        "title": "Validação de acessos em sessões novas e existentes",
        "text": "Depois de retirar uma autorização, confira uma sessão que já estava aberta e um novo acesso. Se apenas a sessão antiga conservar a permissão, investigue a atualização das sessões. Se ambas a mantiverem, reveja também os grupos e as concessões diretas.\n\nO encerramento de uma sessão resolve apenas aquele vínculo. Se a permissão ainda vier de um grupo antigo, ela poderá reaparecer no próximo login. Verifique a origem do direito antes de considerar a situação encerrada."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma pessoa mudou de setor. Qual revisão é adequada?",
      "options": [
        "Somar os novos acessos e manter todos os anteriores",
        "Comparar permissões atuais com a nova necessidade",
        "Compartilhar a conta de um colega"
      ],
      "correct": 1,
      "explanation": "A mudança de função não deve acumular permissões sem finalidade."
    }
  },
  "iam-quiz-aplicacao": {
    "title": "Análise de cenários de identidade e acesso"
  },
  "iam-video-m2-demonstracao": {
    "title": "Investigando acessos indevidos"
  },
  "iam-text-m2-criterios": {
    "title": "Planejamento de funções e permissões",
    "sections": [
      {
        "title": "Modelos de autorização: RBAC, ABAC, DAC e MAC",
        "text": "O RBAC associa permissões a funções. O ABAC avalia atributos da pessoa, do recurso e do contexto. No DAC, o proprietário autorizado pode decidir sobre o compartilhamento dentro das regras do sistema. No MAC, uma política obrigatória central impõe restrições, como as baseadas em classificações de informação.\n\nCompare uma pasta que o proprietário pode compartilhar com colegas a um arquivo cuja classificação institucional impede o compartilhamento externo. No primeiro caso, existe escolha dentro da política. No segundo, a restrição obrigatória prevalece sobre a vontade do proprietário."
      },
      {
        "title": "Menor privilégio e segregação de funções",
        "text": "O menor privilégio limita as ações disponíveis a cada pessoa. A segregação de funções impede combinações que criam conflitos de interesse. Em um fluxo de despesas, o solicitante precisa criar o pedido, mas a aprovação final pode exigir uma segunda pessoa.\n\nA separação também precisa funcionar durante ausências. Um substituto autorizado pode manter a rotina de aprovação sem entregar ao solicitante o direito de validar a própria despesa. Planeje essa situação antes do período de férias."
      },
      {
        "title": "Elevação temporária de privilégios na manutenção",
        "text": "Uma manutenção pode exigir privilégios acima dos usados na rotina. A autorização temporária deve indicar o técnico, o equipamento, o período e a tarefa. Ao terminar, confirme que a elevação expirou e que o técnico conserva apenas os direitos normais da função.\n\nSe a intervenção se prolongar, não transforme automaticamente a elevação em acesso permanente. Registre a nova necessidade e encaminhe a extensão pelo processo previsto. A duração efetiva deve permanecer visível no histórico."
      },
      {
        "title": "Biblioteca: permissões de leitores, bibliotecários e auditores",
        "text": "Na biblioteca, um auditor precisa conferir empréstimos sem alterar registros. A equipe concede consulta ao histórico, mas mantém a edição com os responsáveis pela operação. Se a consulta também depender da unidade de lotação, o sistema precisa verificar esse atributo antes de mostrar os dados.\n\nImagine um bibliotecário que trabalha em duas unidades. A função permite registrar empréstimos, mas o vínculo com as unidades define em quais acervos ele pode atuar. Uma terceira unidade permanece fora da autorização."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual modelo agrupa permissões por papel?",
      "options": [
        "MAC exclusivamente",
        "RBAC",
        "ABAC exclusivamente"
      ],
      "correct": 1,
      "explanation": "RBAC representa permissões atribuídas a funções."
    }
  },
  "iam-quiz-m2-criterios": {
    "title": "Decisões de autorização e revogação",
    "questions": [
      {
        "prompt": "Qual modelo agrupa permissões por papel?",
        "options": [
          "MAC exclusivamente",
          "RBAC",
          "ABAC exclusivamente"
        ],
        "correct": 1,
        "explanation": "RBAC representa permissões atribuídas a funções.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual modelo usa departamento e contexto na decisão?",
        "options": [
          "RBAC sem atributos",
          "ABAC",
          "DAC exclusivamente"
        ],
        "correct": 1,
        "explanation": "ABAC avalia atributos da identidade, recurso e contexto.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Em DAC, quem pode administrar acesso conforme as regras?",
        "options": [
          "Somente a ferramenta de backup",
          "Qualquer visitante anônimo",
          "O proprietário autorizado do recurso"
        ],
        "correct": 2,
        "explanation": "DAC permite decisão discricionária dentro das regras do sistema.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual característica descreve MAC?",
        "options": [
          "Política obrigatória central com critérios de acesso",
          "Ausência de política",
          "Alteração livre pelo usuário final"
        ],
        "correct": 0,
        "explanation": "No MAC, a política central determina os acessos, sem depender da escolha do usuário.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual situação demonstra separação de funções?",
        "options": [
          "Todos compartilham a mesma identidade",
          "Solicitante não aprova sozinho o próprio pagamento",
          "Uma pessoa executa e aprova tudo"
        ],
        "correct": 1,
        "explanation": "A separação reduz conflito e abuso.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual acesso é adequado ao auditor da biblioteca?",
        "options": [
          "Consultar registros sem alterá-los",
          "Excluir históricos de empréstimos",
          "Administrar contas de todos os leitores"
        ],
        "correct": 0,
        "explanation": "A função de auditoria pede acesso de consulta.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual limitação é apropriada à elevação de manutenção?",
        "options": [
          "Somente uma descrição informal",
          "Todos os sistemas por prazo indeterminado",
          "Servidor específico e prazo determinado"
        ],
        "correct": 2,
        "explanation": "Limitar recurso e tempo reduz exposição.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "O que deve acontecer ao acabar a manutenção?",
        "options": [
          "Transformar a exceção em acesso permanente",
          "Revogar e verificar a elevação",
          "Excluir seu registro"
        ],
        "correct": 1,
        "explanation": "A exceção tem término e deve ser comprovada.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Qual teste verifica menor privilégio?",
        "options": [
          "Apenas aparência do menu",
          "Apenas login bem-sucedido",
          "Operação autorizada funciona e operação excedente é negada"
        ],
        "correct": 2,
        "explanation": "A autorização precisa ser testada no serviço.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      },
      {
        "prompt": "Uma regra exige lotação na unidade do recurso. O que verificar?",
        "options": [
          "Validade do atributo e aplicação real da política",
          "A quantidade de senhas do usuário",
          "Somente o nome da unidade exibido na tela"
        ],
        "correct": 0,
        "explanation": "A decisão baseada em atributos precisa de dados confiáveis.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de funções e permissões",
        "studyReference": {
          "unit": "iam-text-m2-criterios",
          "label": "Planejamento de funções e permissões"
        }
      }
    ]
  },
  "iam-video-m2-revisao": {
    "title": "Validando políticas de acesso"
  },
  "iam-text-m2-revisao": {
    "title": "Auditoria de identidades e sessões",
    "sections": [
      {
        "title": "Registros de autenticação e autorização",
        "text": "O registro de autenticação informa como terminou uma tentativa de entrada. O de autorização mostra se determinada operação foi aceita ou recusada. Relacionar horário, conta, sessão e recurso ajuda a distinguir uma dificuldade de login de uma recusa legítima de acesso.\n\nEm uma investigação, compare o horário da entrada com a hora em que a permissão foi usada. Um login bem-sucedido de manhã não explica, sozinho, uma alteração realizada à noite por outra sessão."
      },
      {
        "title": "Recertificação de acessos e identificação de contas órfãs",
        "text": "A recertificação pede que os responsáveis justifiquem os acessos existentes. Uma conta órfã não tem vínculo ou responsável válido identificado. Antes de desativar uma identidade desconhecida, verifique se ela sustenta um serviço legítimo e encaminhe a decisão conforme a criticidade.\n\nUma conta de integração que gera um relatório anual pode passar meses sem uso. Para avaliar sua necessidade, consulte o calendário do processo e o responsável pelo relatório. A frequência esperada importa tanto quanto a data do último acesso."
      },
      {
        "title": "Rotação de credenciais e revogação de sessões",
        "text": "Rotacionar uma credencial significa substituí-la e retirar a validade da anterior. Para uma aplicação, é preciso coordenar a mudança com os serviços dependentes. Confirme que a nova credencial funciona, que a antiga foi rejeitada e que as sessões pertinentes foram tratadas.\n\nSe uma integração parar depois da troca, procure a dependência que ainda usa a referência antiga. Documentar os consumidores da credencial facilita coordenar a atualização sem distribuir o segredo em mensagens ou planilhas."
      },
      {
        "title": "Uso de conta administrativa após o fim do contrato",
        "text": "Uma conta administrativa de um prestador continua ativa após o fim do contrato e registra uso recente. A equipe confirma a data de saída, restringe o acesso conforme o plano de resposta e verifica as ações realizadas. O uso da conta, sozinho, não prova quem estava por trás da sessão.\n\nA análise deve incluir os recursos alcançados durante o intervalo entre o fim do contrato e a revogação. Depois, compare outros encerramentos semelhantes para descobrir se houve uma falha isolada ou uma lacuna no processo de desligamento."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual informação ajuda a atribuir uma ação?",
      "options": [
        "Identidade, horário e recurso",
        "A marca do monitor",
        "A cor do ícone do aplicativo"
      ],
      "correct": 0,
      "explanation": "Esses campos estabelecem contexto e rastreabilidade."
    }
  },
  "iam-quiz-m2-revisao": {
    "title": "Avaliação prática de IAM",
    "questions": [
      {
        "prompt": "Qual informação ajuda a atribuir uma ação?",
        "options": [
          "Identidade, horário e recurso",
          "A marca do monitor",
          "A cor do ícone do aplicativo"
        ],
        "correct": 0,
        "explanation": "Esses campos estabelecem contexto e rastreabilidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Uma falha de login isolada prova invasão?",
        "options": [
          "Não, é necessário analisar contexto",
          "Sim, sempre",
          "Sim, se ocorreu de manhã"
        ],
        "correct": 0,
        "explanation": "Um evento isolado pode ter explicação legítima.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "O que é recertificação de acessos?",
        "options": [
          "Revisar e justificar permissões vigentes",
          "Atribuir mais privilégios a todos",
          "Redefinir todas as senhas diariamente"
        ],
        "correct": 0,
        "explanation": "A revisão confirma a necessidade atual.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Qual é um sinal de conta órfã?",
        "options": [
          "Ausência de vínculo ou responsável identificado",
          "Nome de usuário curto",
          "Utilização de MFA"
        ],
        "correct": 0,
        "explanation": "Contas sem responsável exigem investigação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Por que investigar antes de desativar uma conta de serviço?",
        "options": [
          "Pode existir uma dependência operacional legítima",
          "Contas de serviço são sempre inofensivas",
          "Não é permitido revisar serviços"
        ],
        "correct": 0,
        "explanation": "A avaliação ajuda a evitar interrupções desnecessárias.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Qual informação deve existir para uma identidade de serviço?",
        "options": [
          "Proprietário e escopo de acesso",
          "Apenas apelido",
          "Senha publicada em um documento aberto"
        ],
        "correct": 0,
        "explanation": "Responsabilidade e escopo permitem controle.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "O que fazer com sessões suspeitas conforme o processo?",
        "options": [
          "Avaliar e revogar as pertinentes",
          "Presumir que mudar a senha sempre encerra tudo",
          "Não registrar a ação"
        ],
        "correct": 0,
        "explanation": "Sessões podem permanecer válidas e devem ser tratadas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Qual é evidência de uma rotação eficaz?",
        "options": [
          "Somente anotação de que a rotação ocorreu",
          "Credenciais novas funcionam e antigas são rejeitadas",
          "Novo nome para a conta"
        ],
        "correct": 1,
        "explanation": "Testar a rejeição confirma a revogação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Após identificar conta de ex-terceirizado ativa, qual ação complementa a contenção?",
        "options": [
          "Apagar os logs",
          "Conceder acesso aos demais ex-terceirizados",
          "Investigar uso e revisar contas similares"
        ],
        "correct": 2,
        "explanation": "A análise permite avaliar impacto e evitar repetição.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      },
      {
        "prompt": "Por que proteger os logs?",
        "options": [
          "Para preservar a confiabilidade da investigação e limitar exposição",
          "Para substituir todas as aprovações",
          "Para impedir qualquer investigação"
        ],
        "correct": 0,
        "explanation": "Logs protegidos ajudam em auditorias e investigação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Auditoria de identidades e sessões",
        "studyReference": {
          "unit": "iam-text-m2-revisao",
          "label": "Auditoria de identidades e sessões"
        }
      }
    ]
  },
  "humano-video": {
    "title": "Introdução ao fator humano na segurança"
  },
  "humano-text": {
    "title": "Fundamentos da conscientização digital",
    "sections": [
      {
        "title": "Introdução à engenharia social no cotidiano",
        "text": "Engenharia social é o uso de estratégias de persuasão para induzir uma pessoa a revelar informações ou realizar uma ação. O pedido pode parecer comum porque aproveita uma situação verdadeira.\n\nPouco antes de uma reunião, chega uma mensagem: “Manda a lista para meu e-mail pessoal agora”. O nome é conhecido e a reunião existe. A mudança de destino é o detalhe que exige confirmação antes do envio.\n\nO contexto verdadeiro torna a situação convincente. Uma reunião pode estar de fato marcada e a lista pode ser necessária. O cuidado está em separar o fato conhecido da instrução nova, que ainda precisa de confirmação."
      },
      {
        "title": "Identidade do solicitante e legitimidade do pedido",
        "text": "Confirmar quem enviou a mensagem resolve apenas parte da dúvida. Mesmo um colega conhecido pode solicitar um documento por um canal inadequado. Confira a finalidade, a permissão do destinatário e a forma prevista para compartilhar aquele tipo de informação.\n\nImagine que o colega confirme o pedido por telefone. A lista ainda pode conter informações de pessoas que ele não precisa consultar. Uma versão reduzida, entregue pelo canal aprovado, pode atender à necessidade sem expor a turma inteira."
      },
      {
        "title": "Hábitos de verificação em situações de pressão",
        "text": "Sob pressão, uma instrução concreta é mais útil que “tenha cuidado”. Quando o destino de um documento mudar, pause o envio e confirme com o responsável pelo contato habitual. Assim, a decisão depende de uma verificação conhecida, e não da velocidade exigida pela mensagem.\n\nVale praticar a resposta antes de enfrentar uma situação real. Se um pedido chegar perto do fim do expediente, a equipe já deve saber quem pode confirmar a exceção e o que fazer quando essa pessoa estiver indisponível."
      },
      {
        "title": "Confiança e comunicação de erros",
        "text": "Uma pessoa percebe que enviou um arquivo para a turma errada. Se puder avisar rapidamente, a equipe terá mais tempo para restringir o link e avaliar quem recebeu o documento. Acolher o relato e registrar os fatos facilita a resposta sem abandonar a responsabilidade pelo ocorrido.\n\nUma resposta inicial útil seria: “Obrigado por avisar. Qual arquivo saiu, para onde foi e em que horário?”. Essas perguntas ajudam a decidir se ainda é possível restringir um link e se outros responsáveis precisam ser envolvidos."
      },
      {
        "title": "Pausa, confirmação e encaminhamento de dúvidas",
        "text": "Uma frase simples pode criar tempo para decidir: “Vou confirmar pelo canal da equipe e já retorno”. Se o pedido não puder ser confirmado, encaminhe a dúvida ao responsável. A ausência de resposta não equivale a uma autorização para abrir uma exceção.\n\nHá uma diferença entre comunicar a dúvida e encaminhar o conteúdo inteiro. Ao buscar orientação, descreva o pedido pelo canal adequado e compartilhe apenas os dados necessários para que a equipe consiga avaliá-lo."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma pessoa relata que clicou em um link suspeito. Como responder?",
      "options": [
        "Agradecer, orientar o procedimento e acionar a equipe responsável",
        "Expor a pessoa publicamente",
        "Pedir que esconda o caso"
      ],
      "correct": 0,
      "explanation": "O apoio ao relato rápido permite agir e fortalece a confiança no canal de ajuda."
    }
  },
  "humano-quiz": {
    "title": "Teste seus conhecimentos sobre segurança humana"
  },
  "humano-video-m1-demonstracao": {
    "title": "Como funciona a engenharia social"
  },
  "humano-text-m1-criterios": {
    "title": "Manipulação, urgência e confiança",
    "sections": [
      {
        "title": "Técnicas de persuasão: urgência, autoridade e escassez",
        "text": "A urgência pressiona pelo tempo, a autoridade explora a confiança em um cargo e a escassez cria receio de perder uma oportunidade. Um único pedido pode reunir os três recursos. Reconhecer essa pressão ajuda a recuperar o tempo necessário para verificar a solicitação.\n\nUma promoção com prazo curto pode ser legítima. O sinal que merece atenção é a combinação entre a pressa e uma mudança no procedimento, como a exigência de compartilhar uma credencial para não perder a oferta."
      },
      {
        "title": "Sinais de fraude por e-mail, SMS e telefone",
        "text": "Mensagens fraudulentas podem chegar por e-mail, por SMS (smishing) ou por ligação (vishing). Em qualquer canal, desconfie de mudanças inesperadas no procedimento, solicitações de segredo ou pedidos de códigos. Uma boa aparência não comprova quem está do outro lado.\n\nO nome exibido no remetente de um e-mail ou na tela do telefone é uma pista, não uma confirmação independente. Quando o pedido envolve dados sensíveis, procure o contato oficial fora da conversa recebida."
      },
      {
        "title": "Falso suporte: pedido de código de acesso",
        "text": "“Sou do suporte. Sua conta será bloqueada em dez minutos. Envie o código recebido.” A mensagem combina autoridade alegada, prazo curto e pedido de uma informação de autenticação. Interrompa a conversa, não informe o código e procure o suporte pelo canal oficial que você já conhece.\n\nO código costuma confirmar uma ação iniciada em outro serviço. Antes de qualquer decisão, leia a finalidade indicada na mensagem. Se você não iniciou aquela operação, o recebimento do código já é uma razão para procurar orientação."
      }
    ],
    "reviewQuestion": {
      "prompt": "Que recurso persuasivo existe em “bloqueada em dez minutos”?",
      "options": [
        "Segmentação de rede",
        "Criptografia",
        "Urgência"
      ],
      "correct": 2,
      "explanation": "O prazo curto tenta reduzir o tempo de reflexão."
    }
  },
  "humano-quiz-m1-criterios": {
    "title": "Identifique tentativas de manipulação",
    "questions": [
      {
        "prompt": "Que recurso persuasivo existe em “bloqueada em dez minutos”?",
        "options": [
          "Segmentação de rede",
          "Criptografia",
          "Urgência"
        ],
        "correct": 2,
        "explanation": "O prazo curto tenta reduzir o tempo de reflexão.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Manipulação, urgência e confiança",
        "studyReference": {
          "unit": "humano-text-m1-criterios",
          "label": "Manipulação, urgência e confiança"
        }
      },
      {
        "prompt": "Qual recurso aparece na alegação “sou do suporte”?",
        "options": [
          "Disponibilidade de dados",
          "Autoridade",
          "Autorização comprovada"
        ],
        "correct": 1,
        "explanation": "A mensagem usa o cargo alegado para gerar confiança.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Manipulação, urgência e confiança",
        "studyReference": {
          "unit": "humano-text-m1-criterios",
          "label": "Manipulação, urgência e confiança"
        }
      },
      {
        "prompt": "Como se chama uma abordagem fraudulenta por chamada?",
        "options": [
          "Smishing",
          "Backup",
          "Vishing"
        ],
        "correct": 2,
        "explanation": "Vishing ocorre pelo canal de voz.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Manipulação, urgência e confiança",
        "studyReference": {
          "unit": "humano-text-m1-criterios",
          "label": "Manipulação, urgência e confiança"
        }
      },
      {
        "prompt": "Como proceder diante do pedido de código de acesso?",
        "options": [
          "Confiar apenas no logo",
          "Interromper e confirmar no canal oficial conhecido",
          "Enviar o código por mensagem privada"
        ],
        "correct": 1,
        "explanation": "O código é sensível e a verificação deve ser independente.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Manipulação, urgência e confiança",
        "studyReference": {
          "unit": "humano-text-m1-criterios",
          "label": "Manipulação, urgência e confiança"
        }
      },
      {
        "prompt": "Uma mensagem visualmente profissional demonstra legitimidade?",
        "options": [
          "Sim, se usar linguagem formal",
          "Sim, se tiver logotipo",
          "Não, é preciso verificar origem e contexto"
        ],
        "correct": 2,
        "explanation": "Logotipos e assinaturas podem ser imitados. Confirme a origem por outro canal.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Manipulação, urgência e confiança",
        "studyReference": {
          "unit": "humano-text-m1-criterios",
          "label": "Manipulação, urgência e confiança"
        }
      }
    ]
  },
  "humano-video-m1-revisao": {
    "title": "Reconhecendo mensagens suspeitas"
  },
  "humano-text-m1-revisao": {
    "title": "Verificação de informações e hábitos seguros",
    "sections": [
      {
        "title": "Confirmação por um canal independente",
        "text": "Um canal independente é obtido fora da mensagem que despertou a dúvida. Se um e-mail informa um novo telefone para confirmar uma troca bancária, ligar para esse número pode levar à mesma pessoa que enviou o pedido. Use o contato registrado anteriormente ou o aplicativo oficial.\n\nUm contato salvo anteriormente também deve estar atualizado. A organização pode manter um diretório oficial de fornecedores e responsáveis. Isso reduz a dependência da memória de quem recebe o pedido urgente."
      },
      {
        "title": "Proteção de credenciais e compartilhamento de documentos",
        "text": "Senhas únicas limitam o efeito do vazamento de uma credencial. Um gerenciador de senhas ajuda a mantê-las diferentes e a autenticação multifator adiciona outra verificação. Ao compartilhar documentos, confira também o destinatário e envie apenas os dados necessários à tarefa.\n\nAntes de enviar uma planilha, confira se há abas adicionais com informações desnecessárias. Ocultar uma coluna não equivale a retirar o dado do arquivo. Quando for adequado, compartilhe uma versão que contenha apenas os campos necessários."
      },
      {
        "title": "Relato seguro de mensagens suspeitas",
        "text": "Um relato útil descreve quando a mensagem chegou, o canal usado e o que a pessoa fez. Se abriu um arquivo ou informou uma credencial, diga isso sem repetir a senha. Para preservar a mensagem, siga a orientação da equipe em vez de distribuir anexos suspeitos a colegas.\n\nA equipe pode orientar a pessoa a usar o botão de denúncia ou o sistema de chamados. Conhecer esse caminho antes da ocorrência evita que a primeira reação seja repassar o conteúdo suspeito em um grupo inteiro."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual é a melhor forma de confirmar uma troca bancária solicitada por e-mail?",
      "options": [
        "Responder ao próprio e-mail suspeito como única verificação",
        "Contato por número já conhecido e processo de validação",
        "Aceitar se tiver assinatura visual"
      ],
      "correct": 1,
      "explanation": "Um canal independente reduz a chance de confirmar com o atacante."
    }
  },
  "humano-quiz-m1-revisao": {
    "title": "Avaliação dos fundamentos de conscientização",
    "questions": [
      {
        "prompt": "Qual é a melhor forma de confirmar uma troca bancária solicitada por e-mail?",
        "options": [
          "Responder ao próprio e-mail suspeito como única verificação",
          "Contato por número já conhecido e processo de validação",
          "Aceitar se tiver assinatura visual"
        ],
        "correct": 1,
        "explanation": "Um canal independente reduz a chance de confirmar com o atacante.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Verificação de informações e hábitos seguros",
        "studyReference": {
          "unit": "humano-text-m1-revisao",
          "label": "Verificação de informações e hábitos seguros"
        }
      },
      {
        "prompt": "Qual hábito reduz o impacto do vazamento de uma senha?",
        "options": [
          "Repetir a mesma senha em todos os serviços",
          "Compartilhar credenciais",
          "Usar senhas únicas entre contas"
        ],
        "correct": 2,
        "explanation": "Senhas únicas limitam o reaproveitamento de credenciais.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Verificação de informações e hábitos seguros",
        "studyReference": {
          "unit": "humano-text-m1-revisao",
          "label": "Verificação de informações e hábitos seguros"
        }
      },
      {
        "prompt": "Antes de enviar um documento, o que verificar?",
        "options": [
          "Destinatário, motivo e canal",
          "Somente tamanho do arquivo",
          "Apenas velocidade da internet"
        ],
        "correct": 0,
        "explanation": "A validação reduz exposição indevida.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Verificação de informações e hábitos seguros",
        "studyReference": {
          "unit": "humano-text-m1-revisao",
          "label": "Verificação de informações e hábitos seguros"
        }
      },
      {
        "prompt": "O que fazer depois de clicar em mensagem suspeita?",
        "options": [
          "Esperar outra pessoa relatar",
          "Ocultar o incidente",
          "Relatar rapidamente e informar o que aconteceu"
        ],
        "correct": 2,
        "explanation": "A informação ajuda a contenção o quanto antes.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Verificação de informações e hábitos seguros",
        "studyReference": {
          "unit": "humano-text-m1-revisao",
          "label": "Verificação de informações e hábitos seguros"
        }
      },
      {
        "prompt": "Qual informação é útil no relato?",
        "options": [
          "A senha completa do usuário",
          "Somente um emoji",
          "Horário, canal e ação realizada"
        ],
        "correct": 2,
        "explanation": "Esses detalhes dão contexto sem expor segredos.",
        "format": "choice",
        "difficulty": "Média",
        "competency": "Verificação de informações e hábitos seguros",
        "studyReference": {
          "unit": "humano-text-m1-revisao",
          "label": "Verificação de informações e hábitos seguros"
        }
      }
    ]
  },
  "humano-video-pratica": {
    "title": "Aplicando a conscientização no trabalho"
  },
  "humano-text-aprofundamento": {
    "title": "Métodos de treinamento e prevenção",
    "sections": [
      {
        "title": "Avisos, conversas orientadas e simulações",
        "text": "Um aviso curto ajuda a lembrar uma regra durante a tarefa. Uma conversa orientada permite discutir situações ambíguas. Uma simulação oferece espaço para decidir e receber uma explicação. Escolha o formato de acordo com a habilidade que a pessoa precisa demonstrar.\n\nUma campanha pode combinar os formatos. Primeiro, uma conversa discute o motivo da regra. Depois, uma situação simulada permite praticá-la. Um lembrete curto no ponto de decisão ajuda a recuperar o aprendizado no trabalho cotidiano."
      },
      {
        "title": "Comunicação de segurança por função",
        "text": "Para o financeiro, a ação pode ser confirmar o favorecido pelo telefone cadastrado. Para a secretaria, pode ser conferir a turma antes de enviar uma lista. O princípio é o mesmo: verificar o destinatário. O exemplo muda para que cada equipe reconheça o momento de agir.\n\nPara testar a clareza da orientação, peça a uma pessoa do setor que explique o que faria na próxima solicitação. Se ela repetir o slogan sem conseguir indicar o contato ou a ação, falta uma instrução prática."
      },
      {
        "title": "Barreiras ao relato de incidentes pelo celular",
        "text": "Uma equipe sabe reconhecer mensagens suspeitas, mas o canal de relato só funciona nos computadores do escritório. Quem usa o celular acaba adiando o aviso. A organização precisa disponibilizar um caminho aprovado e acessível nesse dispositivo e testar se a equipe consegue utilizá-lo.\n\nAvalie também se o canal funciona em diferentes condições de uso. Uma orientação que depende apenas da cor de um ícone pode ser difícil de seguir. Nomear o botão e descrever sua localização torna o procedimento mais acessível."
      }
    ],
    "reviewQuestion": {
      "prompt": "Um treinamento usa termos que o público não entende. O que adaptar?",
      "options": [
        "Apenas aumentar a quantidade de siglas",
        "Exigir que todos memorizem nomes de ferramentas",
        "Linguagem, exemplos e ações às tarefas das pessoas"
      ],
      "correct": 2,
      "explanation": "A aprendizagem precisa ser acessível e aplicável à rotina do público."
    }
  },
  "humano-text-exemplos": {
    "title": "Comunicação segura e relato de incidentes",
    "sections": [
      {
        "title": "Validação de mudanças em dados bancários",
        "text": "Um pedido urgente para alterar a conta de pagamento muda o destino do dinheiro. A equipe interrompe a alteração, consulta o cadastro anterior e confirma o pedido com o responsável conhecido. Mesmo que a solicitação seja legítima, a aprovação segue o procedimento habitual.\n\nUm contato com o fornecedor pode confirmar que ele realmente pediu a alteração. Mesmo assim, a organização ainda precisa validar quem está autorizado a aprovar o novo cadastro. Confirmar a origem e aprovar o pagamento são etapas distintas."
      },
      {
        "title": "Informações essenciais após um clique suspeito",
        "text": "“Cliquei às 10h e digitei minha senha” dá à equipe informações diferentes de “recebi uma mensagem suspeita”. No primeiro caso, pode ser necessário proteger a conta e revisar sessões. Informe o serviço envolvido e a ação realizada, sem incluir a própria senha no relato.\n\nSe a pessoa não tiver certeza de qual ação concluiu, pode relatar essa dúvida. “Abri a página, mas não lembro se confirmei o envio” comunica um limite real da informação e permite que a equipe escolha como verificar o ocorrido."
      },
      {
        "title": "Interpretação do aumento de relatos",
        "text": "Mais relatos podem indicar aumento das abordagens ou maior disposição para avisar. Compare períodos semelhantes e considere quantas mensagens foram recebidas, quanto tempo levou o aviso e quais informações vieram nele. Um único número não permite escolher entre as duas explicações.\n\nConsidere dois exercícios. No primeiro, houve dez relatos em cem mensagens. No segundo, quinze em trezentas. A quantidade aumentou, mas a proporção caiu de 10% para 5%. O número total de oportunidades muda a interpretação."
      }
    ],
    "reviewQuestion": {
      "prompt": "Uma funcionária enviou um documento ao destinatário errado. Qual resposta ajuda?",
      "options": [
        "Expor a pessoa publicamente",
        "Acolher o relato, avaliar os dados e seguir o procedimento",
        "Esperar que o destinatário resolva sozinho"
      ],
      "correct": 1,
      "explanation": "O relato rápido permite avaliar impacto e orientar medidas sem desencorajar a comunicação."
    }
  },
  "humano-quiz-aplicacao": {
    "title": "Análise de cenários de engenharia social"
  },
  "humano-video-m2-demonstracao": {
    "title": "Investigando uma tentativa de phishing"
  },
  "humano-text-m2-criterios": {
    "title": "Planejamento de campanhas educativas",
    "sections": [
      {
        "title": "Objetivos de aprendizagem por perfil de risco",
        "text": "Um objetivo de aprendizagem descreve uma ação observável. Para o financeiro, o objetivo pode ser confirmar uma mudança bancária por canal independente antes de alterar o cadastro. Para avaliar a aprendizagem, observe a decisão em um exemplo de trabalho, além da presença no treinamento.\n\nUm bom critério explicita o que conta como sucesso. Na situação de pagamento, a pessoa precisa reconhecer a mudança, buscar uma fonte independente e seguir a aprovação prevista. Cada passo pode receber uma orientação diferente."
      },
      {
        "title": "Simulações educativas com proteção dos participantes",
        "text": "Uma simulação educativa deve ter autorização, público definido e regras de proteção dos participantes. Use dados fictícios e evite coletar senhas reais. Ao final, explique quais sinais mereciam atenção e como a pessoa poderia ter confirmado o pedido.\n\nDefina antecipadamente quais informações serão usadas para avaliar o exercício e quem poderá consultá-las. Uma equipe pode melhorar o treinamento a partir de resultados agrupados, sem divulgar listas de participantes que erraram."
      },
      {
        "title": "Indicadores de aprendizagem além da taxa de cliques",
        "text": "A taxa de cliques mostra apenas uma ação. Para saber se a equipe aprendeu a responder, acompanhe também quantas pessoas relataram a mensagem, a rapidez do aviso e a qualidade das informações. Compare exercícios de dificuldade equivalente para interpretar a evolução.\n\nEntre cinquenta participantes, vinte relataram a mensagem e dez desses relatos incluíram todas as informações necessárias. A taxa de relato foi de 40%. Entre os relatos recebidos, metade estava completa. Os dois números indicam habilidades diferentes."
      },
      {
        "title": "Campanha contra pedidos falsos de alteração bancária",
        "text": "Uma campanha sobre alteração bancária pode apresentar um pedido fictício e pedir à equipe que escolha como confirmá-lo. A resposta esperada envolve consultar o contato já cadastrado e registrar a aprovação. O retorno explica por que responder à própria mensagem não oferece confirmação independente.\n\nO exercício pode terminar com uma decisão menos óbvia: o fornecedor confirma a solicitação, mas ainda falta aprovação interna. A resposta adequada é continuar o fluxo de autorização, em vez de tratar a confirmação telefônica como aprovação final."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual objetivo é mais observável para o financeiro?",
      "options": [
        "Confirmar alterações bancárias por canal independente",
        "Assistir a um vídeo sem aplicar o procedimento",
        "Decorar todas as siglas de segurança"
      ],
      "correct": 0,
      "explanation": "O objetivo descreve uma ação verificável."
    }
  },
  "humano-quiz-m2-criterios": {
    "title": "Decisões diante de abordagens suspeitas",
    "questions": [
      {
        "prompt": "Qual objetivo é mais observável para o financeiro?",
        "options": [
          "Confirmar alterações bancárias por canal independente",
          "Assistir a um vídeo sem aplicar o procedimento",
          "Decorar todas as siglas de segurança"
        ],
        "correct": 0,
        "explanation": "O objetivo descreve uma ação verificável.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Qual tema é mais pertinente ao suporte?",
        "options": [
          "Escolha de cores para relatórios",
          "Validação de solicitações de redefinição de senha",
          "Configuração de todas as câmeras da empresa"
        ],
        "correct": 1,
        "explanation": "O tema acompanha riscos e tarefas do público.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "O que deve anteceder uma simulação?",
        "options": [
          "Autorização, escopo e regras de tratamento dos dados",
          "Coleta de senhas reais",
          "Envio a qualquer endereço disponível"
        ],
        "correct": 0,
        "explanation": "A atividade deve respeitar limites definidos.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Qual dado deve ser evitado em uma simulação educativa?",
        "options": [
          "Registro mínimo do relato autorizado",
          "Identificador fictício de exercício",
          "Senha real do participante"
        ],
        "correct": 2,
        "explanation": "Senhas reais criam risco desnecessário.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Qual indicador avalia a capacidade de alertar a equipe?",
        "options": [
          "Quantidade de cores utilizadas",
          "Número de slides",
          "Taxa ou tempo de relato"
        ],
        "correct": 2,
        "explanation": "Relatos demonstram uma habilidade relevante.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Por que não usar apenas taxa de cliques?",
        "options": [
          "Ela sempre é impossível de medir",
          "Ela não mede toda a resposta nem o contexto",
          "Ela demonstra domínio de todos os temas"
        ],
        "correct": 1,
        "explanation": "A avaliação deve considerar diversas habilidades.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Uma mensagem solicita mudança bancária inesperada. Qual ação praticar?",
        "options": [
          "Confirmar pelo processo conhecido antes de alterar",
          "Alterar imediatamente",
          "Pedir que o remetente confirme usando o mesmo canal"
        ],
        "correct": 0,
        "explanation": "Verificação independente reduz manipulação.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Como usar o resultado de uma dificuldade comum?",
        "options": [
          "Remover toda conscientização",
          "Ajustar o material e oferecer prática adicional",
          "Expor nomes dos participantes"
        ],
        "correct": 1,
        "explanation": "O resultado orienta melhoria pedagógica.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Por que comparar exercícios de dificuldade semelhante?",
        "options": [
          "Para interpretar evolução de forma mais justa",
          "Para garantir que todos terão exatamente a mesma nota",
          "Para dispensar análise"
        ],
        "correct": 0,
        "explanation": "Diferenças de dificuldade influenciam métricas.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      },
      {
        "prompt": "Qual feedback ajuda mais após uma simulação?",
        "options": [
          "Mostrar apenas que a resposta foi errada",
          "Explicar os sinais e o procedimento correto",
          "Punir sem orientar"
        ],
        "correct": 1,
        "explanation": "Explicação transforma o erro em oportunidade de aprender.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Planejamento de campanhas educativas",
        "studyReference": {
          "unit": "humano-text-m2-criterios",
          "label": "Planejamento de campanhas educativas"
        }
      }
    ]
  },
  "humano-video-m2-revisao": {
    "title": "Avaliando o resultado de um treinamento"
  },
  "humano-text-m2-revisao": {
    "title": "Cultura de segurança e melhoria contínua",
    "sections": [
      {
        "title": "Cultura de segurança e canais de confiança",
        "text": "Uma cultura de segurança aparece nas pequenas decisões da rotina. Quando a liderança respeita a pausa para confirmação e responde aos relatos sem constranger ninguém, a equipe entende que verificar faz parte do trabalho, mesmo diante de um prazo curto.\n\nA liderança pode demonstrar o comportamento esperado quando alguém questiona uma solicitação urgente feita por ela mesma. Aceitar a verificação mostra que o procedimento também se aplica a quem ocupa posições de autoridade."
      },
      {
        "title": "Fluxo de atendimento após um relato",
        "text": "O relato inicia um processo. A equipe confirma o recebimento, avalia o que aconteceu e orienta a pessoa sobre a próxima ação. Se houve envio de credenciais, o caso pode exigir proteção da conta. Se a mensagem não foi aberta, o foco pode ser identificar outros destinatários.\n\nUma confirmação curta de recebimento reduz a dúvida sobre se alguém viu o aviso. Depois, quando possível, devolva uma orientação que ajude a pessoa a reconhecer situações semelhantes sem revelar detalhes privados da investigação."
      },
      {
        "title": "Indicadores de comportamento e revisão do treinamento",
        "text": "Acompanhe o tempo de relato, a presença das informações necessárias e os erros que se repetem. Se as pessoas reconhecem o golpe, mas não sabem onde avisar, revisar o canal pode trazer mais resultado que repetir a explicação sobre sinais de fraude.\n\nUse uma pergunta específica para avaliar cada melhoria. Se o canal mudou de lugar, acompanhe quantas pessoas conseguem encontrá-lo sem ajuda. Se a orientação passou a explicar quais dados enviar, compare a quantidade de relatos completos."
      },
      {
        "title": "Escola: reconhecimento de golpes e acesso à denúncia",
        "text": "Em uma escola, estudantes identificam mensagens falsas, mas poucos sabem denunciá-las. A coordenação torna o canal de relato visível e orienta a turma a informar horário, canal e ação realizada. Em um exercício semelhante, compara a rapidez e a qualidade dos avisos para avaliar se a mudança ajudou.\n\nA escola pode pedir que os estudantes localizem o canal e descrevam uma mensagem fictícia sem encaminhar dados reais. Se encontrarem o botão rapidamente, mas omitirem a ação realizada, a próxima orientação deve se concentrar nesse detalhe."
      }
    ],
    "reviewQuestion": {
      "prompt": "Qual característica ajuda uma cultura de segurança?",
      "options": [
        "Canal conhecido e resposta respeitosa",
        "Punição automática de quem relata",
        "Obrigação de resolver tudo sozinho"
      ],
      "correct": 0,
      "explanation": "Relatar deve ser simples e acolhido."
    }
  },
  "humano-quiz-m2-revisao": {
    "title": "Avaliação prática de conscientização",
    "questions": [
      {
        "prompt": "Qual característica ajuda uma cultura de segurança?",
        "options": [
          "Canal conhecido e resposta respeitosa",
          "Punição automática de quem relata",
          "Obrigação de resolver tudo sozinho"
        ],
        "correct": 0,
        "explanation": "Relatar deve ser simples e acolhido.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Por que punir relatos de boa-fé pode prejudicar a defesa?",
        "options": [
          "Pode desencorajar avisos futuros",
          "Garante que nunca haverá incidentes",
          "Aumenta automaticamente a qualidade dos registros"
        ],
        "correct": 0,
        "explanation": "A confiança estimula relatos precoces.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Qual é o papel da equipe que recebe um relato?",
        "options": [
          "Divulgar a senha para confirmar a suspeita",
          "Ignorar relatos sem certeza absoluta",
          "Avaliar, orientar e decidir medidas de resposta"
        ],
        "correct": 2,
        "explanation": "Relatos são insumos de triagem e resposta.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Se alguém compartilhou uma credencial, o que considerar?",
        "options": [
          "Proteção da conta e revisão das sessões",
          "Somente excluir a mensagem",
          "Aguardar confirmação pública do ataque"
        ],
        "correct": 0,
        "explanation": "A exposição pode exigir ação sobre a identidade.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Qual indicador está ligado à rapidez da comunicação?",
        "options": [
          "Quantidade de computadores",
          "Tempo entre suspeita e relato",
          "Número de páginas do manual"
        ],
        "correct": 1,
        "explanation": "O intervalo mede a rapidez do aviso.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Qual abordagem protege a privacidade dos participantes?",
        "options": [
          "Analisar resultados necessários e evitar exposição nominal indevida",
          "Compartilhar mensagens pessoais sem critério",
          "Publicar nomes de quem errou"
        ],
        "correct": 0,
        "explanation": "A avaliação deve limitar os dados utilizados.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "No caso da escola, qual era o obstáculo principal?",
        "options": [
          "Ausência de qualquer capacidade de reconhecer golpes",
          "Falta de conhecimento do canal de denúncia",
          "Falta de computadores"
        ],
        "correct": 1,
        "explanation": "Os alunos reconheciam a suspeita mas não sabiam como avisar.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Como verificar se o novo canal ajudou?",
        "options": [
          "Contar somente o número de cartazes",
          "Presumir que todos aprenderam",
          "Comparar tempo e qualidade dos relatos em exercícios equivalentes"
        ],
        "correct": 2,
        "explanation": "Indicadores relacionados ao objetivo demonstram melhoria.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Quando revisar materiais de conscientização?",
        "options": [
          "Nunca após a primeira campanha",
          "Somente quando muda o logotipo",
          "Ao surgirem novas ameaças ou dificuldades recorrentes"
        ],
        "correct": 2,
        "explanation": "A atualização acompanha riscos e necessidades.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      },
      {
        "prompt": "Que decisão melhor combina pessoas e processos?",
        "options": [
          "Ensinar a reconhecer riscos sem permitir comunicação",
          "Ensinar o relato e garantir que a equipe responda ao canal",
          "Criar canal sem orientar seu uso"
        ],
        "correct": 1,
        "explanation": "A habilidade individual precisa de um processo funcional.",
        "format": "choice",
        "difficulty": "Difícil",
        "competency": "Cultura de segurança e melhoria contínua",
        "studyReference": {
          "unit": "humano-text-m2-revisao",
          "label": "Cultura de segurança e melhoria contínua"
        }
      }
    ]
  }
};
