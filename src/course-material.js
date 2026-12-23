export const material = {
  "rede-video": {
    "title": "Introdução à segurança de redes"
  },
  "rede-text": {
    "title": "Fundamentos da proteção de redes"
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
        "title": "Do nome ao endereço",
        "text": "Uma aplicação depende de vários componentes para se comunicar. O DNS converte nomes em informações de resolução, como endereços IP. O IP encaminha pacotes entre redes, enquanto uma porta de transporte identifica um serviço ou ponto de comunicação em um equipamento. Um mesmo servidor pode hospedar serviços diferentes em portas distintas. Conhecer essa diferença facilita a descrição de regras precisas."
      },
      {
        "title": "TCP, UDP e serviços",
        "text": "TCP estabelece uma comunicação confiável e ordenada entre os pontos; UDP envia datagramas sem oferecer essa mesma garantia no transporte. DNS tradicional utiliza porta 53 em UDP e TCP; HTTP geralmente utiliza TCP 80 e HTTPS, TCP 443, embora HTTP/3 utilize QUIC sobre UDP. A porta habitual ajuda a interpretar o fluxo, mas não comprova o conteúdo nem a identidade do serviço."
      },
      {
        "title": "Mapa de uma requisição",
        "text": "Em um escritório fictício, o navegador resolve portal.example pelo DNS autorizado, estabelece comunicação com o aplicativo e valida o certificado TLS. O HTTPS protege o canal e permite verificar a identidade apresentada pelo servidor, mas não decide se a pessoa pode abrir um documento. Essa decisão pertence à autorização do aplicativo."
      },
      {
        "title": "Aprendendo com um registro",
        "text": "Registro didático: 10.0.1.12 → 10.0.2.8, TCP, destino 443, permitido. Os campos informam a origem, o destino, o protocolo, a porta de destino e a decisão. Uma conexão permitida não indica por si só que a página foi carregada; ainda podem existir falhas de DNS, TLS ou na aplicação. Compare o registro com o fluxo previsto antes de ampliar permissões."
      }
    ]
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
        "title": "Zonas e comunicação necessária",
        "text": "Uma rede plana permite que muitos dispositivos estejam próximos do ponto de vista lógico. Separar visitantes, estações, servidores e administração reduz caminhos desnecessários. VLANs ajudam a separar domínios de camada 2, mas o isolamento entre segmentos depende das políticas de encaminhamento e filtragem. Um mapa de rede precisa mostrar também as conexões entre as zonas."
      },
      {
        "title": "Política de acesso",
        "text": "Defina a necessidade antes da regra: recepção consulta aplicação por HTTPS; aplicação consulta banco em porta definida; visitantes acessam a internet. Uma política de menor privilégio autoriza somente os fluxos justificados e nega os restantes. A comunicação de retorno de conexões autorizadas depende do estado e da configuração do firewall."
      },
      {
        "title": "Acesso remoto",
        "text": "Uma VPN estabelece um canal protegido entre pontos. Ela pode permitir o acesso remoto por uma rede não confiável, mas o túnel não autoriza automaticamente todos os destinos. Combine identidade, autenticação reforçada, regras por serviço e prazo de acesso. Uma conta de manutenção temporária não precisa de privilégios permanentes."
      },
      {
        "title": "Verificação",
        "text": "Em uma rede fictícia da escola Horizonte, a equipe verifica que um professor consegue acessar o portal e que um visitante não consegue chegar ao servidor. Testes positivos e negativos são complementares. Registre resultados e confirme que não existe um caminho alternativo por outra interface ou regra ampla."
      }
    ]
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
    "title": "Firewalls, VPNs e sistemas de detecção"
  },
  "rede-text-exemplos": {
    "title": "Configuração de fluxos de comunicação"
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
        "title": "Matriz de comunicação",
        "text": "A regra começa em uma matriz com origem, destino, protocolo, porta, ação, justificativa e responsável. Para o cenário fictício de uma clínica: visitantes → internet HTTPS; recepção → aplicativo HTTPS; aplicativo → banco TCP 5432; administração → servidores por canal restrito. Cada serviço pode ter dependências adicionais, que precisam ser levantadas e aprovadas."
      },
      {
        "title": "Ordem de avaliação",
        "text": "Considere um firewall didático que decide pela primeira regra correspondente. Se a primeira regra permite visitantes → qualquer destino e a segunda bloqueia visitantes → prontuários, a primeira domina. A correção consiste em remover a permissão excessiva e formular permissões específicas antes da negação padrão. Produtos reais podem usar semânticas diferentes; consulte sua configuração."
      },
      {
        "title": "Mudança controlada",
        "text": "Antes de publicar uma mudança, identifique o impacto, obtenha autorização, registre a configuração anterior e defina uma janela e um critério de reversão. Teste a política em ambiente controlado. Durante a mudança, confirme o serviço legítimo e os bloqueios. Se houver falha crítica, siga o plano de reversão."
      },
      {
        "title": "Diagnóstico de uma falha",
        "text": "A recepção relata que o prontuário ficou indisponível. O firewall registra negação a 10.0.2.8:443. Compare a regra, a origem e o destino com a matriz. Examine dependências como DNS e a saúde do serviço. Se a política precisa de ajuste, conceda apenas o fluxo aprovado."
      },
      {
        "title": "Evidência e manutenção",
        "text": "A configuração deve ter proprietário, motivo, identificação de mudança e revisão. Exceções temporárias devem expirar. Logs e testes de fluxos mostram se as regras funcionam; a existência da regra não prova sua eficácia. Revise as permissões quando houver mudança de fornecedor, aplicativo ou equipe."
      }
    ]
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
        "title": "Telemetria e interpretação",
        "text": "Um registro de firewall permite conhecer a decisão, direção, origem, destino e serviço quando esses campos estão disponíveis. Um monitor de tráfego pode mostrar volume, protocolos e horários. Use filtros para observar um segmento ou janela. A criptografia pode impedir a leitura do conteúdo; metadados não provam o que foi transmitido."
      },
      {
        "title": "Normalidade e anomalia",
        "text": "Uma rotina de backup pode aumentar o tráfego em determinado horário. Um IDS sinaliza padrões suspeitos, mas a equipe correlaciona a ocorrência com o inventário, a agenda de mudanças e fontes independentes. Uma atividade prevista não explica eventos diferentes apenas por coincidir no horário."
      },
      {
        "title": "Cobertura",
        "text": "Ausência de alertas não é prova de segurança. Uma fonte pode estar desligada, sem sincronização de horário ou sem permissão para enviar eventos. Verifique a continuidade dos registros, a cobertura dos dispositivos críticos e a retenção adequada. Proteja o acesso aos logs."
      },
      {
        "title": "Caso: clínica Aurora",
        "text": "A Clínica Aurora observa um aumento às 02h no servidor de backup e um acesso à administração vindo da rede de visitantes às 02h17. Há backup aprovado, mas não manutenção administrativa. Examine cada fluxo separadamente, preserve os registros e verifique a regra de visitantes. A correção deve manter o backup autorizado e impedir a administração indevida."
      },
      {
        "title": "Ciclo contínuo",
        "text": "Uma revisão periódica reúne inventário, regras sem finalidade, exceções expiradas, alertas e testes. Para cada desvio, registre responsável, ação, prazo e resultado esperado. Após o ajuste, confirme o comportamento e acompanhe recorrências. Métricas úteis incluem fontes ativas, exceções pendentes e resultados de testes, não apenas quantidade de alertas."
      }
    ]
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
    "title": "Fundamentos da proteção de serviços em nuvem"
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
        "title": "Identidade na nuvem",
        "text": "Usuários e serviços precisam de uma identidade verificável. Uma função de serviço pode receber credenciais temporárias em vez de uma chave permanente. Políticas determinam quais ações podem ser executadas e em quais recursos. Separar identidades humanas de identidades de aplicações facilita revisão e auditoria."
      },
      {
        "title": "Acesso ao armazenamento",
        "text": "Um repositório pode ser privado, compartilhado com grupos autenticados ou exposto por uma política pública. Uma URL conhecida não é controle de acesso. Para dados internos, conceda leitura ou edição conforme a necessidade e examine também permissões herdadas. Avalie os links de compartilhamento e sua expiração."
      },
      {
        "title": "Segredos e identidades de trabalho",
        "text": "Tokens, chaves e senhas não devem ser gravados em código distribuído ao navegador ou em repositórios. Prefira mecanismos de gestão de segredos com acesso restrito e rotação. Se a credencial for exposta, revogue-a conforme o procedimento e investigue seu uso."
      },
      {
        "title": "Responsabilidade compartilhada",
        "text": "O provedor opera partes da infraestrutura, mas a organização configura os acessos aos recursos que controla. Em um SaaS, o cliente pode não administrar servidores, mas ainda precisa gerenciar usuários e compartilhamentos. Em IaaS, também assume tarefas como configuração e atualização dos sistemas sob sua gestão."
      }
    ]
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
        "title": "Proteção de dados",
        "text": "Criptografia em trânsito protege a comunicação entre pontos; criptografia em repouso protege os dados armazenados conforme o modelo implementado. As duas não substituem autorização. Uma pessoa com acesso legítimo à função de leitura pode receber dados decifrados, portanto é necessário controlar identidades e ações."
      },
      {
        "title": "Chaves e registros",
        "text": "A gestão de chaves inclui geração, proteção, permissões, ciclo de vida e recuperação planejada. Evite concentrar todo poder de acesso a dados e chaves em uma única identidade. Registros de auditoria apoiam a identificação de mudanças, acessos e uso de serviços. Configure a retenção e restrinja alterações nos registros."
      },
      {
        "title": "Backup utilizável",
        "text": "Disponibilidade do provedor não equivale à capacidade de restaurar dados apagados. Backup, versionamento e replicação atendem necessidades diferentes. Defina quanto de perda de dados pode ser tolerado e o tempo desejado de recuperação. Teste a restauração em ambiente controlado; registre o que foi recuperado."
      },
      {
        "title": "Caso fictício",
        "text": "A escola Horizonte possui relatórios internos em um serviço de armazenamento. Um usuário exclui uma pasta. A equipe precisa identificar quando ocorreu, quem tinha acesso e qual versão pode ser restaurada. O backup deve ser protegido contra exclusão pela mesma identidade que opera o ambiente principal."
      }
    ]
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
    "title": "Modelos de serviço e exposição de recursos"
  },
  "nuvem-text-exemplos": {
    "title": "Compartilhamento seguro e recuperação de dados"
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
        "title": "Classificação e inventário",
        "text": "Identifique cada conta, ambiente, aplicação, repositório e responsável. Classifique informações conforme sensibilidade e finalidade. Uma classificação precisa influenciar as ações autorizadas: relatórios internos não seguem a mesma política que um site público. Registre dependências, incluindo identidades de serviço e chaves."
      },
      {
        "title": "Separar produção e desenvolvimento",
        "text": "Ambientes de desenvolvimento, testes e produção podem ficar em contas, projetos ou redes separados. A divisão reduz o alcance de uma falha e permite que alterações sejam avaliadas antes da publicação. Evite cópias de dados pessoais reais em testes quando dados sintéticos atendem à finalidade."
      },
      {
        "title": "Matriz de permissões",
        "text": "Defina papéis em função de tarefas. No projeto fictício Atlas: analistas consultam relatórios, a equipe de dados publica arquivos aprovados, o serviço de backup grava cópias, e uma função de auditoria consulta registros. A matriz diferencia leitura, edição, exclusão e administração. Acesso extraordinário deve ser aprovado e ter prazo."
      },
      {
        "title": "Recuperação e exposição",
        "text": "Confirme se interfaces administrativas e repositórios precisam ser públicos. Mantenha apenas as exposições necessárias. Planeje backup, versões, separação de privilégios e testes de restauração. Para uma exposição acidental, restrinja a permissão, preserve registros e investigue o alcance antes de concluir que não houve acesso."
      },
      {
        "title": "Revisão ao longo do projeto",
        "text": "Após o encerramento do Atlas, revogue funções temporárias, encerre sessões quando aplicável, revise tokens e mantenha os dados e registros conforme regras de retenção. Uma verificação negativa deve confirmar que uma identidade desligada não consegue mais ler o repositório."
      }
    ]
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
        "title": "Evidências de configuração",
        "text": "Uma auditoria técnica compara o estado observado com a política desejada. Colete permissões efetivas, configurações de exposição, inventário e eventos de auditoria. Um relatório deve distinguir configuração fora do padrão, hipótese de uso indevido e evidência de acesso observado."
      },
      {
        "title": "Revisão de identidades",
        "text": "Examine funções sem responsável, acessos temporários vencidos, permissões herdadas e identidades inativas. Uma identidade aparentar não ter acesso direto não exclui acesso por grupos ou papéis assumidos. Valide com testes autorizados e atribua responsáveis pelas correções."
      },
      {
        "title": "Monitoramento de alterações",
        "text": "Mudanças em repositórios e políticas devem ter autoria, horário e justificativa. Acompanhe alertas de exposição e alterações de privilégios. Uma falha de coleta reduz a confiança na investigação. Proteja a retenção e a integridade dos logs sem capturar segredos desnecessariamente."
      },
      {
        "title": "Caso Atlas",
        "text": "O auditor encontra um repositório público, um usuário de projeto encerrado e backups que nunca foram restaurados. Não há evidência suficiente para afirmar exfiltração. Restrinja o acesso indevido, preserve evidências, revogue o usuário e teste restauração em ambiente separado. Documente o impacto e as lacunas."
      },
      {
        "title": "Melhoria contínua",
        "text": "Para cada achado, defina prioridade, proprietário, prazo, solução e teste de aceitação. Reavalie após mudanças de aplicação ou provedor. Exemplos de evidência: acesso anônimo negado, função temporária expirada, restauração concluída e registros de auditoria disponíveis."
      }
    ]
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
    "title": "Fundamentos do desenvolvimento seguro"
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
        "title": "Requisição e confiança",
        "text": "Um cliente envia dados à aplicação por caminhos, parâmetros, cabeçalhos e corpo de uma requisição. Esses dados podem ser modificados pelo usuário. A aplicação deve validar formatos e regras de negócio no servidor. Um campo visualmente bloqueado no navegador não estabelece um limite de segurança."
      },
      {
        "title": "Autenticação e autorização",
        "text": "Autenticação verifica a identidade; autorização decide se a identidade pode realizar uma ação sobre um recurso. Para GET /documentos/42, a aplicação verifica a permissão sobre o documento 42. Um identificador numérico válido não implica autorização. A verificação precisa ocorrer em cada operação relevante."
      },
      {
        "title": "Dados e consultas",
        "text": "Consultas parametrizadas mantêm dados recebidos separados da estrutura SQL. Validar tamanho e formato ajuda a aplicar regras de negócio, mas não substitui a parametrização. Para saída exibida em uma página, use codificação apropriada ao contexto e mecanismos de escape do framework."
      },
      {
        "title": "Exemplo didático",
        "text": "Uma loja recebe quantidade e preço total em um formulário. A quantidade deve estar dentro de limites permitidos; o servidor recupera o preço válido do catálogo e calcula o total. Se a lógica confiar no total enviado pelo cliente, poderá aceitar um valor indevido mesmo que o formato seja numérico."
      }
    ]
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
        "title": "Componentes de terceiros",
        "text": "Uma aplicação incorpora bibliotecas, frameworks e serviços. Mantenha inventário das dependências diretas e transitivas e acompanhe correções. Antes de atualizar, avalie compatibilidade, relevância da vulnerabilidade e testes de regressão. A dependência correta precisa chegar ao ambiente efetivamente implantado."
      },
      {
        "title": "Segredos fora do cliente",
        "text": "Chaves de API, senhas e tokens de serviço concedem acesso a recursos e precisam ser protegidos. Segredos não pertencem a código JavaScript enviado ao navegador nem ao histórico de um repositório. Use configuração restrita ou cofre de segredos e identidades com escopo limitado. Em caso de exposição, revogue e investigue."
      },
      {
        "title": "Configuração por ambiente",
        "text": "Desenvolvimento pode usar mensagens de diagnóstico detalhadas; produção deve evitar expor caminhos internos, consultas ou dados sensíveis ao usuário final. Registre detalhes técnicos necessários em local protegido, com identificadores para investigação. Separe credenciais e dados de desenvolvimento e produção."
      },
      {
        "title": "Revisão do ciclo",
        "text": "Em um fluxo de desenvolvimento seguro, mudanças são revisadas, dependências analisadas, testes de segurança executados e resultados registrados antes de publicar. Após publicar, verifique a versão em execução e monitore novos achados. Uma ferramenta automatizada complementa, mas não substitui, análise de lógica e autorização."
      }
    ]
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
    "title": "Camadas de proteção e vulnerabilidades"
  },
  "appsec-text-exemplos": {
    "title": "Testes de segurança e correção de falhas"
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
        "title": "Triagem de vulnerabilidades",
        "text": "Um achado precisa de descrição, recurso afetado, condições necessárias, impacto observado e evidência. Priorize considerando possibilidade de exploração, valor do recurso e exposição. Diferencie confirmação de uma falha, hipótese ainda não verificada e uma dependência vulnerável sem caminho de uso demonstrado."
      },
      {
        "title": "Correção de uma falha de autorização",
        "text": "Em uma API fictícia de pedidos, o identificador do pedido é aceito sem conferir o titular. A correção deve introduzir uma verificação de permissão no servidor para cada acesso ao pedido. Não basta ocultar o botão, tornar o identificador menos previsível ou bloquear a navegação da interface."
      },
      {
        "title": "Critérios de aceitação",
        "text": "Defina o comportamento esperado antes de corrigir: conta A lê pedido de A; conta B não lê pedido de A; uma função administrativa autorizada segue sua política; uma pessoa sem sessão não acessa informações privadas. Inclua entradas inválidas, erros e outras operações de edição ou exclusão."
      },
      {
        "title": "Correções de componentes",
        "text": "Quando a falha está em dependência, identifique versões afetadas e o componente que será atualizado. Avalie compatibilidade, fixe a versão seguindo a estratégia do projeto e execute testes. Se for necessária mitigação temporária, registre limitações, prazo e plano de substituição."
      },
      {
        "title": "Implantação verificada",
        "text": "Organize a correção em ambiente de teste, revise o código, verifique os cenários de aceitação e publique por processo autorizado. Monitoramento posterior deve confirmar o comportamento e permitir reversão segura. Uma correção precisa tratar a causa, não apenas o sintoma apresentado."
      }
    ]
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
        "title": "Teste por função e recurso",
        "text": "Um teste de regressão reproduz uma condição que não deve voltar após uma alteração. Para autorização, combine perfis, tipos de recurso, operações e estados de sessão. Não limite os testes à conta que possui privilégios totais. Inclua leitura, alteração e exclusão onde essas funções existem."
      },
      {
        "title": "Entradas e saídas",
        "text": "Valide entradas que respeitam e violam regras de negócio. Teste limites de tamanho, campos inesperados e valores incompatíveis. Confirme codificação de saída no contexto correto e consultas parametrizadas. Um erro deve ser tratado com resposta apropriada, sem revelar segredos ou internals."
      },
      {
        "title": "Automação com revisão humana",
        "text": "Integração contínua pode executar testes unitários, integração, análise de dependências e verificações estáticas. Defina critérios de falha e responsáveis pelo tratamento. Nem todo alerta automatizado representa risco confirmado; nem um relatório limpo garante ausência de falhas."
      },
      {
        "title": "Caso de regressão",
        "text": "Na loja fictícia, o preço total foi recalculado no servidor. Um novo recurso de cupom altera a lógica. O teste deve verificar preço do catálogo, limites de desconto e usuário autorizado, além do total recebido do navegador. Uma alteração pode reintroduzir confiança indevida em parâmetros antigos."
      },
      {
        "title": "Prevenção sustentada",
        "text": "Documente padrões seguros, inclua testes negativos na revisão, atualize bibliotecas e monitore alertas com contexto. Se a versão em produção não corresponde à versão testada, valide o processo de entrega. Um registro deve ligar o achado, a correção, o teste e o artefato implantado."
      }
    ]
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
    "title": "Fundamentos da segurança de endpoint"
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
        "title": "Conheça o parque de dispositivos",
        "text": "Inventário relaciona equipamento, responsável, localização lógica, sistema, versão, aplicações e criticidade. Dispositivos sem gerenciamento podem não receber atualizações ou enviar registros. Compare o inventário esperado com os equipamentos efetivamente observados e trate diferenças com responsáveis."
      },
      {
        "title": "Atualizar com critério",
        "text": "A atualização corrige falhas e pode alterar o comportamento de um sistema. Priorize riscos considerando exposição, criticidade e compatibilidade. Teste correções em grupo controlado, organize janela e reversão quando necessário, depois confirme a versão instalada. Baixar um pacote não significa que foi aplicado com sucesso."
      },
      {
        "title": "Contas e configurações",
        "text": "Estações de trabalho devem usar privilégios compatíveis com suas tarefas. Manutenção administrativa pode precisar de elevação controlada, com conta e prazo definidos. Bloqueio de sessão, software aprovado e desativação de serviços sem finalidade limitam exposição. No caso fictício de um notebook escolar, um usuário consulta e-mail sem precisar ser administrador."
      }
    ]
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
        "title": "Defesa no dispositivo",
        "text": "Antimalware analisa ameaças reconhecidas e comportamentos conforme seus mecanismos. EDR reúne telemetria de endpoints e recursos de investigação e resposta; as capacidades variam entre produtos. São camadas complementares. O estado de saúde do agente, a cobertura e a configuração devem ser acompanhados."
      },
      {
        "title": "Proteção dos dados",
        "text": "Criptografia de disco ajuda a proteger dados armazenados quando o equipamento está desligado ou a chave está protegida. Uma sessão já aberta pode acessar arquivos decifrados. Bloqueie a tela, controle contas e proteja a recuperação de chaves. Não reutilize segredos de recuperação em locais acessíveis a todos."
      },
      {
        "title": "Cenário didático",
        "text": "O notebook de uma analista perde contato com o agente EDR. Mesmo sem alertas, a equipe precisa investigar a perda de visibilidade. Verifique comunicação, funcionamento e registros locais. Se houver indícios de comprometimento, preserve as informações e acione o procedimento de resposta antes de eliminar arquivos."
      }
    ]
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
    "title": "Camadas de defesa e configurações seguras"
  },
  "endpoint-text-exemplos": {
    "title": "Investigação de alertas em dispositivos"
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
        "title": "Impacto e escopo",
        "text": "Antes de isolar um dispositivo, identifique sinais, função, dependências, dados e impacto. Um computador de uso individual e um servidor crítico têm consequências diferentes. Siga o plano de resposta e acione os responsáveis. Se a ameaça for ativa, a contenção pode ser urgente, mas deve considerar a operação."
      },
      {
        "title": "Contenção proporcional",
        "text": "Isolamento de rede reduz comunicação e pode preservar o dispositivo para análise. Algumas ferramentas permitem canal restrito de gerenciamento durante isolamento. Bloqueio de uma conta ou sessão pode complementar o controle. Não formate automaticamente o equipamento: evidências e a causa precisam ser avaliadas."
      },
      {
        "title": "Correção e retorno",
        "text": "Registre o estado inicial, preserve registros, determine o alcance e trate a causa: atualização, correção de configuração, revogação de credenciais ou reconstrução a partir de fonte confiável. Antes de retornar, valide o funcionamento, proteção ativa e ausência dos sinais relacionados ao caso. Monitore recorrência."
      },
      {
        "title": "Caso: recepção Horizonte",
        "text": "Uma estação apresenta atividade suspeita e acessa um serviço essencial. Existe estação reserva aprovada. A equipe transfere a tarefa para a reserva, isola a estação afetada conforme procedimento e coleta registros. A decisão preserva funcionamento enquanto permite investigação."
      }
    ]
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
        "title": "Saúde e cobertura",
        "text": "Acompanhe dispositivos inventariados, agentes ativos, versões, falhas de comunicação e proteção configurada. Uma porcentagem de cobertura precisa ter denominador conhecido. Se 18 dos 20 notebooks esperados enviam registros, dois exigem investigação. Um painel verde sem inventário confiável pode omitir equipamentos."
      },
      {
        "title": "Atualizações e configuração",
        "text": "Uma política de atualização precisa de inventário de versões, validação prévia e acompanhamento de instalação. Compare resultados entre grupos. Exceções devem ser justificadas e acompanhadas. Em dispositivos críticos, planeje alternativas e reversão quando a atualização tiver impacto."
      },
      {
        "title": "Recuperação e entrega",
        "text": "Ao recuperar ou transferir um dispositivo, preserve informações necessárias, remova acesso do antigo usuário, aplique configuração aprovada e confirme proteção ativa. Dados sensíveis devem seguir regras de retenção e descarte. Não confunda reinstalar o sistema com eliminar todos os riscos de identidade."
      },
      {
        "title": "Caso: estação de atendimento",
        "text": "Um equipamento não atualizado deixa de enviar telemetria e registra execução incomum. A equipe prioriza a análise, aciona a resposta, preserva registros e trata a causa. Após validação, revisa a cobertura dos demais dispositivos para identificar falhas semelhantes."
      }
    ]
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
    "title": "Fundamentos da proteção de IoT"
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
        "title": "Interfaces e identidade",
        "text": "Câmeras, sensores e gateways podem oferecer interfaces web, aplicativos ou serviços de administração. Inventarie cada interface e quais usuários precisam acessá-la. Alguns equipamentos chegam com credenciais iniciais; troque-as por credenciais únicas conforme orientação do fabricante e desative interfaces sem finalidade."
      },
      {
        "title": "Fluxo esperado",
        "text": "Mapeie o que o dispositivo envia e recebe. Uma câmera pode enviar imagens ao gravador; um sensor pode conversar apenas com um coletor. Defina destinos e serviços necessários e restrinja comunicações que não correspondam à função. Considere dependências autorizadas de atualização e administração."
      },
      {
        "title": "Caso da câmera",
        "text": "Uma câmera fictícia usa senha inicial, está acessível da rede de visitantes e não necessita comunicação com outros servidores. A equipe altera a credencial, restringe administração a responsáveis e permite somente fluxos justificados. Testa que a gravação funciona e que visitantes não acessam a interface."
      }
    ]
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
        "title": "Firmware e suporte",
        "text": "Firmware contém instruções integradas ao equipamento. Atualizações podem corrigir problemas de segurança e funcionamento. Consulte origem e compatibilidade, planeje janela e acompanhe a versão aplicada. O fabricante pode estabelecer período de suporte; a ausência de novos avisos não é garantia de que o equipamento está protegido."
      },
      {
        "title": "Aquisição e manutenção",
        "text": "Antes de adquirir dispositivos, avalie recursos de gerenciamento, possibilidade de atualização, documentação de comunicação, credenciais, capacidade de registrar eventos e suporte. Inventarie versões e responsáveis. Planeje a substituição de itens sem suporte, avaliando isolamento temporário e impacto na operação."
      },
      {
        "title": "Descarte",
        "text": "Equipamentos podem guardar imagens, credenciais, configurações e tokens. Ao transferir ou descartar, encerre acessos e vínculos com contas, elimine dados conforme o procedimento e registre a destinação. Uma restauração de fábrica deve ser verificada conforme o dispositivo e não presumida como solução universal."
      }
    ]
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
    "title": "Protocolos, dependências e limitações de IoT"
  },
  "iot-text-exemplos": {
    "title": "Segmentação e proteção de câmeras e sensores"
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
        "title": "Arquitetura e dependências",
        "text": "Desenhe sensores, gateways, gravadores, serviços de administração e redes envolvidas. Especifique os fluxos necessários. Em uma fábrica fictícia, sensores publicam dados em um coletor e a equipe consulta o painel. A administração ocorre por rede restrita. Mantenha o desenho atualizado quando houver manutenção ou expansão."
      },
      {
        "title": "Impactos físicos",
        "text": "Dispositivos que influenciam alarmes, abertura de portas ou automação podem ter consequências além do ambiente digital. Antes de alterar conectividade, avalie criticidade, operação segura e procedimento de contingência com responsáveis. Uma segmentação restritiva sem mapeamento pode interromper um serviço necessário."
      },
      {
        "title": "Suporte e configuração",
        "text": "Mantenha uma matriz de versões, suporte, atualização, responsável e janelas de manutenção. Proteja interfaces administrativas, privilégios e credenciais. Para dispositivo sem atualização disponível, documente isolamento e monitore o risco até sua substituição."
      },
      {
        "title": "Validação",
        "text": "Para cada mudança, defina teste positivo de função legítima e negativo de acesso proibido. No exemplo de câmera, confirme gravação e negação de visitantes. Se o sensor parar de enviar, investigue destino, protocolo e porta antes de ampliar a política. Registre as dependências descobertas."
      }
    ]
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
        "title": "Telemetria e normalidade",
        "text": "Registre dispositivos esperados, destinos, horários e volume compatíveis com sua função. Uma câmera que inicia comunicação com destino não previsto exige análise. As informações disponíveis variam por dispositivo; registre lacunas em vez de inventar conclusões. Sincronização de horário facilita correlação de eventos."
      },
      {
        "title": "Manutenção e incidentes",
        "text": "Monitore versões, suporte e mudanças. Se uma câmera não responde, diferencie falha de energia, conectividade, regra ou comportamento suspeito. Preserve registros e siga o procedimento de contenção. Evite ações que comprometam função crítica sem coordenação."
      },
      {
        "title": "Fim de suporte e substituição",
        "text": "Planeje aquisição e migração antes do fim do suporte. Teste a alternativa, transfira configuração estritamente necessária, encerre credenciais antigas e apague dados conforme procedimento. Confirme que o equipamento antigo não mantém vínculo com painel em nuvem."
      },
      {
        "title": "Caso: escola conectada",
        "text": "Uma escola fictícia tem câmeras que devem enviar vídeo ao gravador, sensores de temperatura que publicam leituras e um gateway que registra eventos. Uma câmera tenta acessar a rede administrativa, e os horários de dois sensores divergem. A equipe preserva registros, verifica regras, ajusta sincronização e acompanha os dispositivos após correção."
      }
    ]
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
    "title": "Fundamentos dos testes de segurança autorizados"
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
        "title": "Antes do teste",
        "text": "Uma avaliação de segurança começa com autorização explícita dos responsáveis pelos ativos. O documento de escopo identifica ambientes, sistemas, métodos permitidos, horários, contatos e limites de impacto. Um sistema publicamente acessível não implica permissão para testá-lo. Ambientes de terceiros exigem que a autorização e as condições aplicáveis sejam verificadas."
      },
      {
        "title": "Regras de engajamento",
        "text": "Defina como lidar com indisponibilidade, dados sensíveis e descobertas fora do escopo. Estabeleça condições para interromper e comunicar o teste. O objetivo é gerar evidências úteis, utilizando somente ações autorizadas e proporcionais, e evitando interferência nas atividades normais."
      },
      {
        "title": "Exemplo controlado",
        "text": "Uma instituição libera somente o portal de treinamento fictício entre 14h e 16h. O portal financeiro aparece em uma lista de endereços, mas não está autorizado. A equipe registra a descoberta e solicita orientação; não amplia o escopo por conta própria. Se o serviço começar a falhar, interrompe as ações relevantes e contacta o responsável."
      }
    ]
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
        "title": "Evidência proporcional",
        "text": "Uma evidência deve demonstrar a condição observada e permitir reprodução autorizada, sem coletar mais dados do que o necessário. Registre ambiente, horário, condições, resultado e limites. Diferencie o que foi confirmado do que permanece como hipótese. Proteja material sensível."
      },
      {
        "title": "Impacto e prioridade",
        "text": "A gravidade não depende apenas do nome da vulnerabilidade. Considere contexto, ativo atingido, acesso necessário, consequência e controles existentes. Uma mesma condição pode ter prioridades diferentes em uma aplicação de treinamento e em um serviço crítico. Classifique de acordo com critérios documentados."
      },
      {
        "title": "Relatório útil",
        "text": "A síntese executiva apresenta impacto e prioridades em linguagem clara. A parte técnica documenta o achado, evidências mínimas, condições e recomendações verificáveis. Combine responsáveis e reteste. Em ambiente fictício, uma falha de acesso foi corrigida no servidor; o reteste deve verificar acesso permitido e impedimento de acesso indevido."
      }
    ]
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
    "title": "Métodos e limites dos testes de segurança"
  },
  "ofensiva-text-exemplos": {
    "title": "Preparação, documentação e reteste"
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
        "title": "Objetivos e seleção de método",
        "text": "Uma avaliação de vulnerabilidades procura condições e prioriza achados; um teste de intrusão autorizado busca validar o impacto dentro de um escopo; um exercício de Red Team pode avaliar a capacidade de detecção e resposta segundo objetivos acordados. Escolha o método pela pergunta que a organização deseja responder, não pela ferramenta."
      },
      {
        "title": "Plano de avaliação",
        "text": "Prepare inventário autorizado, critérios de sucesso, ambiente e janela, limites de técnicas, contatos, tratamento de dados e plano de interrupção. Use dados sintéticos quando possível. A ausência de resposta a um teste não autoriza aumentar agressividade nem atingir outros ativos."
      },
      {
        "title": "Caso de avaliação",
        "text": "Em uma aplicação de treinamento isolada, a equipe recebe duas contas de teste para verificar separação de dados. A evidência mostra que uma conta pode visualizar um registro sintético de outra. Registre somente a evidência necessária, comunique a falha e proponha correção de autorização. Não procure registros reais para ampliar a demonstração."
      },
      {
        "title": "Gestão durante o trabalho",
        "text": "Se houver instabilidade, exposição inesperada ou alteração não prevista, pare a etapa afetada, preserve informações relevantes e contacte o responsável. Registre mudanças autorizadas no escopo. Entregue relatório com limitações e proponha reteste quando o tratamento estiver concluído."
      }
    ]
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
        "title": "Comunicação para públicos diferentes",
        "text": "A direção precisa compreender consequências, prioridades e dependências. Desenvolvedores precisam de condições, evidências, recomendações e critérios de aceitação. Um relatório pode conter resumo executivo, escopo, metodologia, limitações, achados e plano de acompanhamento. Evite expor segredos desnecessariamente."
      },
      {
        "title": "Rastreabilidade e risco",
        "text": "Dê a cada achado um identificador, ativo afetado, hipótese validada, consequência, prioridade e responsável pelo tratamento. A classificação deve ser justificável. Um achado aceito temporariamente requer registro de decisão, prazo de revisão e controles compensatórios quando aplicáveis."
      },
      {
        "title": "Reteste e encerramento",
        "text": "Reteste no ambiente aprovado as condições originais, cenários negativos e funções legítimas. Uma correção parcial deve permanecer pendente ou ter risco residual registrado. A falta de reprodução por indisponibilidade não atesta correção. Documente os resultados e as limitações."
      },
      {
        "title": "Caso final",
        "text": "Um portal fictício tinha autorização deficiente. Após mudança, o botão deixa de aparecer, mas a requisição direta ainda permite ler o registro sintético indevido. O relatório de reteste registra falha persistente, recomenda controle no servidor e define teste com duas identidades autorizadas para laboratório."
      }
    ]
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
    "title": "Fundamentos do monitoramento e da defesa"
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
        "title": "Do evento ao alerta",
        "text": "Evento é uma ocorrência registrada, como autenticação ou alteração de arquivo. Um log contém registros que podem apoiar a análise. Um alerta é o resultado de uma regra, ferramenta ou observação que merece atenção. Nem todo evento é ameaça e nem todo alerta é incidente confirmado."
      },
      {
        "title": "Campos úteis",
        "text": "Leia origem, destino, horário, identidade, ação, resultado e identificador de sessão. O registro deve ser interpretado conforme sua fonte. O horário precisa de referência de fuso e sincronização; a mesma identidade em registros diferentes não significa necessariamente a mesma sessão."
      },
      {
        "title": "Exemplo de triagem",
        "text": "Caso fictício: 09h00 três falhas de login; 09h02 acesso bem-sucedido; 09h04 elevação de privilégio. A sequência merece investigação. Compare origem, sessão, dispositivo, titular da conta e mudanças aprovadas. A equipe registra uma hipótese sem afirmar invasão antes da confirmação."
      }
    ]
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
        "title": "SIEM e fontes",
        "text": "Um SIEM reúne e organiza registros de diferentes fontes e pode aplicar regras de correlação. Ele depende de ingestão, qualidade dos campos e cobertura. Uma regra pode relacionar falhas, sucesso de autenticação e criação de privilégio, mas a decisão de resposta exige o contexto operacional."
      },
      {
        "title": "Prioridade e falsos positivos",
        "text": "Classifique o alerta considerando criticidade do ativo, evidências, alcance e impacto potencial. Uma manutenção aprovada pode explicar parte dos eventos. Falso positivo é uma detecção que, após análise, não corresponde à condição de interesse. Ajuste regras com evidência e teste para evitar perda de cobertura."
      },
      {
        "title": "Escalonamento",
        "text": "Um registro útil inclui fatos, hipóteses, fontes, período, ativos, ações já realizadas e o motivo da prioridade. Uma equipe pode então continuar o caso sem repetir toda a investigação. Se dados ainda faltam, identifique a lacuna e peça complementos."
      }
    ]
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
    "title": "Fontes de telemetria e ferramentas de defesa"
  },
  "defensiva-text-exemplos": {
    "title": "Triagem e investigação de eventos"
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
        "title": "Caso de detecção",
        "text": "Uma detecção começa com comportamento que se deseja observar: por exemplo, uma identidade cria papel privilegiado sem mudança autorizada. Especifique fontes, campos, condição, janela de tempo, exceções justificadas, prioridade e ação esperada. Sem telemetria suficiente, a regra não deve ser considerada validada."
      },
      {
        "title": "Planejamento de telemetria",
        "text": "Registros de identidade, endpoint, rede e aplicação esperam campos diferentes. Defina fontes críticas, responsável pela coleta, retenção e teste de ingestão. A ausência de registros não deve ser tratada como ausência de comportamento suspeito. Controle acesso e preserve integridade."
      },
      {
        "title": "Triagem e encaminhamento",
        "text": "Uma equipe classifica sinais segundo evidências, alcance e criticidade. No SOC fictício, o alerta A envolve um ambiente de testes com mudança aprovada; B envolve conta administrativa e exportação não prevista. Priorize B, preserve as informações e consulte procedimento de escalonamento. A não precisa ser ignorado se houver divergências."
      },
      {
        "title": "Validação e ajuste",
        "text": "Simule eventos autorizados em ambiente controlado: atividade que deve gerar alerta, rotina que não deve gerar alerta e ausência de uma fonte. Examine o resultado, registre limitações e defina responsável pela regra. Ajustes posteriores precisam de teste de regressão."
      }
    ]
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
        "title": "Qualidade da detecção",
        "text": "Uma regra deve distinguir sinais relevantes de rotinas autorizadas. Revise alertas repetidos, precisão, fontes ausentes e ações tomadas. Uma diminuição do ruído só representa melhoria se os comportamentos relevantes continuarem cobertos. Teste antes e depois."
      },
      {
        "title": "Visibilidade e preservação",
        "text": "Monitore lacunas de ingestão, horários inconsistentes, campos ausentes e falhas de armazenamento. Proteja registros contra alteração indevida e restrinja consulta a responsáveis. Retenção deve atender finalidade de investigação e políticas aplicáveis. Não registre tokens ou senhas desnecessariamente."
      },
      {
        "title": "Caso de SOC",
        "text": "Uma regra dispara para exportações volumosas. A rotina de backup usa identidade e destino conhecidos das 02h às 03h. Uma exportação às 02h30 parte de conta humana para destino novo. Ajustar o alerta somente pelo horário eliminaria um sinal importante. Use condições relacionadas à identidade, destino e mudança aprovada."
      },
      {
        "title": "Aprender com resposta",
        "text": "Registre cada caso, a pertinência da regra, tempo de triagem, ações e lições. Uma melhoria pode envolver outra fonte, regra diferente ou procedimento mais claro. Avalie métricas de cobertura, alertas úteis e casos investigados; quantidade de alertas isoladamente não demonstra proteção."
      }
    ]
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
    "title": "Fundamentos da investigação digital"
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
        "title": "Preparação e análise",
        "text": "Antes de incidentes, defina contatos, papéis, ativos críticos, procedimentos, recursos de coleta e recuperação. Um alerta pode ser sinal inicial. A análise reúne contexto, classifica alcance e impacto, verifica hipóteses e decide escalonamento. Registre fatos e ações enquanto trabalha."
      },
      {
        "title": "Conter e tratar",
        "text": "Contenção limita o dano: por exemplo, isolar um endpoint ou revogar uma sessão suspeita conforme procedimento. Erradicação trata a causa ou os elementos que sustentam o comprometimento. A coleta e a preservação de evidências precisam ser coordenadas com essas ações. Nem toda situação seguirá uma ordem perfeitamente linear; decisões dependem de impacto e urgência."
      },
      {
        "title": "Recuperar e aprender",
        "text": "Restaure serviços a partir de condição confiável, verifique funcionamento e segurança e acompanhe recorrência. Após o incidente, revise a linha do tempo, controles, decisões e oportunidades de melhoria. O NIST CSF integra governança, identificação, proteção, detecção, resposta e recuperação; preparação e aprendizado atravessam o processo."
      }
    ]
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
        "title": "Evidências e origem",
        "text": "Uma evidência digital precisa de contexto: origem, horário, responsável, método utilizado e condições da coleta. Registre as ações feitas para não misturar alterações do investigador com eventos do incidente. Quando possível e apropriado, trabalhe em cópia autorizada e preserve o material original."
      },
      {
        "title": "Integridade e custódia",
        "text": "Um hash criptográfico ajuda a verificar se o conteúdo de um arquivo mudou ao comparar valores calculados de modo consistente. Um hash igual não prova sozinho a autoria nem a veracidade do conteúdo. Cadeia de custódia registra quem coletou, transferiu, armazenou e acessou a evidência."
      },
      {
        "title": "Proteção e interpretação",
        "text": "Restrinja acesso, preserve registros originais e normalize horários durante a análise sem abandonar a referência original. Uma hipótese pode ser apoiada, contrariada ou ficar inconclusiva. Em um caso fictício, dois registros divergem devido a fuso; a normalização deve ser documentada para reconstruir a sequência."
      }
    ]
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
    "title": "Métodos de investigação e preservação"
  },
  "incidentes-text-exemplos": {
    "title": "Reconstrução de eventos e linhas do tempo"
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
        "title": "Alcance e criticidade",
        "text": "Mapeie sistemas, identidades, dados e serviços relacionados ao incidente. Defina prioridades conforme dano observado, risco de expansão e dependências operacionais. Hipóteses não verificadas devem ser marcadas como tais. Comunique aos papéis previstos no plano."
      },
      {
        "title": "Decisão de contenção",
        "text": "Uma contenção pode restringir tráfego, suspender credencial, isolar um host ou desativar recurso específico conforme autorização. Considere risco de perder evidências e possibilidade de interromper serviços essenciais. Planeje alternativas e reúna responsáveis; em situação urgente, siga o procedimento de emergência."
      },
      {
        "title": "Tratamento e recuperação",
        "text": "Identifique a causa ou condições de persistência; aplique correções; revise credenciais e sessões; restaure dados e serviços a partir de fonte confiável. Valide controles, funções essenciais e ausência de sinais conhecidos. Reintroduza serviços de forma controlada quando apropriado."
      },
      {
        "title": "Caso orientado",
        "text": "Um servidor fictício apresenta criação indevida de conta administrativa e exportação não prevista. A equipe preserva logs, restringe a sessão suspeita e analisa outros ativos relacionados antes de recuperar. Registre se a exportação foi confirmada ou apenas indicada. O retorno requer causa tratada e teste aprovado."
      }
    ]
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
        "title": "Linha do tempo",
        "text": "A linha do tempo reúne eventos e ações da equipe. Documente horário normalizado, referência original, fonte, identidade e descrição. Separe fatos de hipóteses e explique lacunas. Relacione evidências por identificadores, mantendo o material original protegido."
      },
      {
        "title": "Relatório de investigação",
        "text": "O relatório informa escopo, métodos, fontes coletadas, condições, cronologia, achados, limitações e conclusões sustentadas. Material sensível deve ser compartilhado apenas com pessoas autorizadas e na medida necessária. Evite atribuir autoria por um único indicador sem sustentação."
      },
      {
        "title": "Retrospectiva",
        "text": "Após estabilizar o serviço, avalie o que funcionou, onde houve demora, quais controles falharam e o que precisa mudar. Transforme constatações em ações com proprietário, prazo e critério. Uma retrospectiva produtiva busca causas técnicas e de processo, sem depender de culpabilização."
      },
      {
        "title": "Caso final",
        "text": "Em uma investigação fictícia, uma sessão foi usada para criar uma conta privilegiada. O hash confirma integridade dos logs coletados, mas não identifica a pessoa que operou a sessão. A análise registra fatos, confronta a ação com autorizações e confirma revogação, correção e monitoramento posterior."
      }
    ]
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
    "title": "Fundamentos de governança, risco e conformidade"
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
        "title": "De onde nasce o risco",
        "text": "Um ativo é algo que merece proteção: dados de estudantes, sistemas de matrícula, reputação ou serviços essenciais. Uma ameaça é uma possibilidade de causar dano; uma vulnerabilidade é uma condição que facilita esse dano. Um risco descreve a combinação de um evento possível e suas consequências para um ativo. Uma falha de configuração em um armazenamento pode permitir exposição de documentos, por exemplo."
      },
      {
        "title": "Avaliar sem adivinhar",
        "text": "Classifique a probabilidade considerando exposição, controles existentes e histórico relevante. Classifique o impacto considerando interrupções, perdas, privacidade e demais consequências. Uma matriz de risco pode combinar categorias baixa, média e alta, mas sua escala precisa ter critérios previamente definidos. Não confunda pontuação aproximada com certeza matemática."
      },
      {
        "title": "Registre para decidir",
        "text": "Um registro de riscos contém ativo, cenário, causas, consequências, controles atuais, classificação, responsável e ação prevista. Em uma escola fictícia, arquivos de matrícula acessíveis por link público geram risco de exposição. Revogar o compartilhamento, revisar permissões e verificar acessos são medidas coerentes; o responsável deve acompanhar se funcionaram."
      }
    ]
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
        "title": "Privacidade na prática",
        "text": "A LGPD disciplina o tratamento de dados pessoais no Brasil nos contextos a que se aplica. Dados pessoais identificam ou permitem identificar uma pessoa. Em uma matrícula escolar, nome e e-mail são exemplos. Identifique por que cada dado é necessário, quem pode acessá-lo e por quanto tempo ele precisa permanecer disponível, de acordo com as regras aplicáveis."
      },
      {
        "title": "Responsabilidades e princípios",
        "text": "O controlador decide sobre o tratamento; o operador realiza o tratamento conforme instruções do controlador. Essa distinção depende das atividades reais de cada parte. Limitar a coleta ao necessário, informar a finalidade e proteger os dados são exemplos de medidas relacionadas aos princípios da LGPD. A organização deve avaliar a base legal e os requisitos aplicáveis ao contexto."
      },
      {
        "title": "Sistema de gestão",
        "text": "A ISO/IEC 27001 estabelece requisitos de um sistema de gestão de segurança da informação (SGSI). O SGSI organiza responsabilidades, avaliação de riscos, objetivos, controles, monitoramento e melhoria contínua. A certificação é uma decisão distinta da adoção de práticas. Políticas escritas precisam ser acompanhadas por evidências de execução, como revisões, registros de treinamento e testes."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma plataforma de cursos fictícia pede endereço residencial para liberar uma leitura. A equipe questiona a necessidade desse dado, documenta os objetivos do cadastro e revisa as permissões dos administradores. A melhoria reduz exposição e facilita demonstrar as decisões tomadas."
      }
    ]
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
    "title": "Tratamento de riscos e evidências de controles"
  },
  "grc-text-exemplos": {
    "title": "Continuidade de negócios e acompanhamento de riscos"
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
        "title": "Escolhas de tratamento",
        "text": "Evitar um risco significa abandonar ou alterar a atividade que o origina. Mitigar significa reduzir probabilidade ou impacto. Compartilhar ou transferir parte das consequências pode envolver contratos ou seguros. Aceitar significa assumir conscientemente o risco conforme critérios da organização e autoridade responsável. Mesmo após o tratamento, pode existir risco residual."
      },
      {
        "title": "Controles proporcionais",
        "text": "Controles preventivos dificultam o evento, detectivos ajudam a reconhecê-lo e corretivos ajudam a recuperar a operação. Revisão de permissões, alertas e testes de restauração podem atuar em conjunto. Determine responsável, prazo, recursos e método de verificação para cada medida. Considere dependências e efeitos sobre o trabalho."
      },
      {
        "title": "Continuidade e evidências",
        "text": "Cópias de segurança não demonstram recuperação por si sós. Testes de restauração avaliam se os dados podem ser recuperados dentro dos limites de tempo e perda de dados aceitáveis. Registre a execução, o resultado e os desvios. Use indicadores ligados ao risco, como percentual de acessos revisados ou restaurações bem-sucedidas."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma empresa fictícia depende de uma aplicação de pedidos. A equipe classifica a indisponibilidade como relevante e propõe monitoramento, recuperação testada e revisão de acessos. Após testar os controles, registra o risco residual e apresenta os resultados ao gestor para decisão."
      }
    ]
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
        "title": "Preparação da auditoria",
        "text": "Uma auditoria compara práticas e evidências com critérios definidos. Estabeleça propósito, escopo, período e fontes de evidência. Uma auditoria de acessos pode verificar se desligamentos foram tratados conforme o procedimento interno. A amostra deve refletir o escopo e permitir explicar limites das conclusões."
      },
      {
        "title": "Evidência e achados",
        "text": "Entrevistas ajudam a entender o processo, mas registros podem confirmar a execução. Compare solicitações, aprovações, permissões efetivas e horários. Quando uma exigência não é atendida, descreva o critério, a evidência observada e a diferença. Não invente conclusões além do que foi analisado."
      },
      {
        "title": "Ação corretiva",
        "text": "Corrigir um caso resolve o efeito imediato; investigar a causa ajuda a evitar repetição. Se contas de ex-funcionários continuam ativas, revogue os acessos indevidos e avalie se a comunicação entre setores ou a automação falhou. Atribua responsável, prazo e teste de eficácia."
      },
      {
        "title": "Ciclo de melhoria",
        "text": "Use os achados para revisar riscos, prioridades, procedimentos e controles. Acompanhe ações até comprovar que foram executadas e que o problema foi reduzido. Uma organização pode ampliar a amostra em ciclos seguintes e comparar indicadores com critérios equivalentes."
      }
    ]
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
    "title": "Fundamentos de autenticação e autorização"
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
        "title": "Identidade e fatores",
        "text": "Uma identidade digital representa uma pessoa, aplicação ou dispositivo. Credenciais permitem provar identidade. Fatores podem ser algo que a pessoa sabe, possui ou é, como senha, chave física ou biometria. MFA combina fatores de categorias distintas, reduzindo a dependência de uma senha. Duas senhas não constituem fatores distintos."
      },
      {
        "title": "Funções e permissões",
        "text": "Autenticar identifica; autorizar determina quais ações são permitidas. Grupos e funções associam conjuntos de permissões a necessidades de trabalho. Um atendente pode precisar consultar pedidos, mas não alterar permissões administrativas. A identidade do serviço que processa os pedidos também deve ter acesso limitado."
      },
      {
        "title": "Caso de estudo",
        "text": "Na empresa fictícia Atlas, uma pessoa do atendimento recebe acesso de administrador por conveniência. Corrigir a atribuição exige identificar as tarefas necessárias, remover permissões excedentes e testar se o atendimento continua funcionando. Credenciais individuais e registros de ações ajudam na responsabilização."
      }
    ]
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
        "title": "Entrada, mudança e saída",
        "text": "Na entrada de um colaborador, crie identidade individual e conceda acessos com aprovação. Na mudança de função, remova os privilégios antigos que já não são necessários e adicione os novos conforme a decisão autorizada. Na saída, revogue acessos no momento definido pelo processo, inclusive credenciais, sessões e permissões externas pertinentes."
      },
      {
        "title": "Acessos temporários e revisão",
        "text": "A concessão temporária deve especificar finalidade, prazo e responsável. Uma revisão periódica compara acessos efetivos às atribuições vigentes e identifica contas inativas ou permissões excessivas. Uma conta desativada pode ter sessões ou tokens ainda válidos dependendo do sistema; confirme o comportamento e revogue conforme necessário."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma colaboradora muda de compras para financeiro. O gestor aprova novas permissões e a TI verifica se as antigas deixaram de valer. Após a alteração, a usuária consegue registrar lançamentos permitidos, mas não aprovar pedidos de compra. Os registros demonstram a aplicação do processo."
      }
    ]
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
    "title": "Modelos de controle de acesso e privilégios"
  },
  "iam-text-exemplos": {
    "title": "Concessão, revisão e revogação de permissões"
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
        "title": "Modelos de controle",
        "text": "RBAC associa permissões a funções; ABAC usa atributos como departamento, classificação do recurso e contexto da solicitação. Em DAC, o proprietário autorizado pode administrar acesso conforme regras do sistema; em MAC, regras centrais obrigatórias determinam acesso, por exemplo com rótulos de classificação. Sistemas podem combinar modelos."
      },
      {
        "title": "Menor privilégio e separação de funções",
        "text": "Conceda somente ações e recursos necessários. Separe tarefas que criariam conflitos de interesse: quem solicita um pagamento não deve, em um processo que exige independência, poder aprová-lo sozinho. Use uma matriz de papéis e operações para identificar combinações indevidas."
      },
      {
        "title": "Exceções e validação",
        "text": "Uma exceção requer justificativa, aprovação, duração e acompanhamento. Em uma manutenção, um técnico pode receber elevação limitada ao servidor e ao período necessários. Ao terminar, confirme a revogação. Teste acesso permitido e negado no servidor ou serviço responsável por impor a política."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma biblioteca fictícia tem funções de leitor, bibliotecário e auditor. O leitor consulta o catálogo; o bibliotecário registra empréstimos; o auditor consulta registros sem alterá-los. Uma regra ABAC poderia restringir operações a determinada unidade quando o atributo de lotação estiver validado."
      }
    ]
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
        "title": "Rastreabilidade",
        "text": "Registros de autenticação e autorização podem mostrar identidade, horário, resultado e recurso solicitado. Proteja os logs contra alterações e acesso desnecessário. Uma falha de login isolada não confirma invasão: padrões, contexto e informações adicionais ajudam a interpretar o evento."
      },
      {
        "title": "Recertificação e contas órfãs",
        "text": "Recertificar acessos é revisar e justificar permissões existentes. Compare contas ativas com registros de pessoas, serviços e responsáveis. Uma conta órfã não tem vínculo ou responsável válido identificado. Investigue antes de desativar uma identidade crítica, pois serviços legítimos podem depender dela."
      },
      {
        "title": "Credenciais de serviço e sessões",
        "text": "Contas de serviço necessitam de proprietário, escopo, proteção de segredos e procedimento de revogação. Quando há suspeita de comprometimento, coordene rotação e revogação de credenciais e sessões pertinentes, evitando interromper serviços sem avaliação. Registre dependências e verifique que os acessos antigos deixaram de funcionar."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma equipe fictícia encontra uma conta administrativa de um ex-terceirizado; o log mostra uso recente. Confirma o vínculo, identifica recursos atingidos, restringe o acesso conforme o processo de resposta, investiga sessões e registra a correção. Depois, revisa todas as contas similares."
      }
    ]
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
    "title": "Fundamentos da conscientização digital"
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
        "title": "Como a persuasão funciona",
        "text": "Engenharia social explora confiança e emoções para induzir ações. Urgência reduz tempo de reflexão; autoridade explora respeito a uma função; escassez cria receio de perder uma oportunidade. Um pedido pode parecer plausível porque menciona um setor ou rotina real. A aparência profissional não confirma legitimidade."
      },
      {
        "title": "Canais e sinais",
        "text": "Phishing usa mensagens fraudulentas, smishing explora SMS e vishing ocorre por voz. Redes sociais e mensageiros também podem servir de canal. Observe pedidos de segredo, troca de dados bancários, exigência de códigos de acesso ou links fora do ambiente habitual. Nenhum sinal isolado garante fraude, mas a combinação merece verificação."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma mensagem fictícia diz: “Sou do suporte, sua conta será bloqueada em dez minutos. Envie o código recebido”. O pedido reúne autoridade alegada, urgência e solicitação de credencial. Interrompa a interação e confirme pelo canal oficial já conhecido. Informe a equipe de segurança conforme o procedimento."
      }
    ]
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
        "title": "Verificar por outro caminho",
        "text": "Quando uma solicitação incomum chega por e-mail ou mensagem, confirme com o solicitante usando telefone ou endereço obtido de fonte já confiável. Não use o número informado na própria mensagem suspeita como única confirmação. Abra serviços pelo endereço conhecido ou aplicativo oficial."
      },
      {
        "title": "Proteção das contas e informações",
        "text": "Utilize senhas únicas, gerenciador de senhas confiável e MFA quando disponível. Não compartilhe códigos de autenticação. Antes de enviar documentos, confirme a identidade do destinatário, o motivo e o canal adequado. Limite os dados compartilhados ao necessário."
      },
      {
        "title": "Relatar sem aumentar o risco",
        "text": "O relato deve incluir canal, horário, contexto e ação realizada. Preserve a mensagem de forma segura conforme orientação interna; evite reenviar anexos perigosos indiscriminadamente. Se já clicou ou forneceu dados, avise rapidamente para que a equipe possa agir. Relatar cedo é uma atitude de proteção."
      }
    ]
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
    "title": "Métodos de treinamento e prevenção"
  },
  "humano-text-exemplos": {
    "title": "Comunicação segura e relato de incidentes"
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
        "title": "Ensino orientado ao risco",
        "text": "Campanhas devem partir das tarefas do público e dos riscos relevantes. Financeiro pode praticar confirmação de pagamentos, equipe de atendimento pode treinar proteção de dados e suporte pode revisar pedidos de redefinição de senha. Cada atividade deve ter objetivo observável, exemplos e orientação de resposta."
      },
      {
        "title": "Prática com responsabilidade",
        "text": "Uma simulação autorizada de phishing pode desenvolver reconhecimento e relato. Defina escopo, público, informações coletadas, responsáveis e tratamento dos resultados. Evite coletar senhas reais e expor participantes. Ofereça explicações imediatas ou posteriores conforme o desenho pedagógico."
      },
      {
        "title": "Avaliar além dos cliques",
        "text": "Taxa de relatos, tempo de relato e qualidade da identificação são indicadores úteis. Uma taxa de cliques isolada não mede toda a aprendizagem. Compare atividades equivalentes e considere diferenças de contexto e dificuldade. Use resultados para ajustar materiais, não humilhar pessoas."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma empresa fictícia recebe pedidos falsos de alteração de conta bancária. A campanha ensina a reconhecer mudança fora da rotina, confirmar por contato conhecido e registrar a aprovação. Uma simulação autorizada utiliza dados fictícios, e o retorno explica a decisão correta."
      }
    ]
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
        "title": "Cultura e canais",
        "text": "Uma cultura de segurança torna a proteção parte das tarefas do dia a dia. Canais de comunicação conhecidos, liderança que demonstra bons hábitos e respostas respeitosas facilitam a participação. Um ambiente que pune relatos de boa-fé pode desencorajar avisos importantes."
      },
      {
        "title": "Da suspeita à resposta",
        "text": "Quem recebe uma abordagem suspeita deve saber onde relatar e quais informações enviar. A equipe responsável avalia o relato, orienta a pessoa e decide medidas de investigação e contenção. Se houve compartilhamento de credenciais, a resposta pode envolver revisão de sessões e proteção da conta conforme o processo."
      },
      {
        "title": "Medir e aprender",
        "text": "Acompanhe qualidade dos relatos, tempo até o aviso, reincidência de erros e compreensão dos procedimentos. Analise resultados com contexto, preserve privacidade e evite rankings constrangedores. Revise o conteúdo quando novos golpes, ferramentas ou dificuldades surgirem."
      },
      {
        "title": "Caso de estudo",
        "text": "Uma escola fictícia percebe que estudantes reconhecem mensagens suspeitas, mas não sabem onde denunciar. A equipe adiciona um canal visível, treina o envio de informações úteis e verifica se o tempo de relato diminuiu em exercícios comparáveis. O problema era de processo e comunicação, além de conhecimento."
      }
    ]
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
