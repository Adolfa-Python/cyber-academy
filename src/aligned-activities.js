// Original cumulative scenarios tied to the published readings.
export const applicationActivities={
  "nuvem": [
    {
      "prompt": "Um projeto terminou, mas o armazenamento ainda aceita prestadores. Qual providência encerra a exposição?",
      "options": [
        "Remover vínculos sem finalidade e testar o acesso da equipe interna",
        "Excluir todos os relatórios sem consulta",
        "Manter as permissões até ocorrer um incidente"
      ],
      "correct": 0,
      "explanation": "O ciclo de vida do projeto inclui encerrar acessos. O teste evita retirar também permissões ainda necessárias.",
      "studyReference": {
        "unit": "nuvem-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um grupo só consulta relatórios. Que conjunto de permissões atende à tarefa?",
      "options": [
        "Leitura e administração das políticas",
        "Leitura dos relatórios autorizados",
        "Escrita e exclusão de todos os arquivos"
      ],
      "correct": 1,
      "explanation": "Leitura atende à consulta; alterar políticas ou excluir documentos amplia o alcance sem necessidade.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma aplicação usa uma chave de serviço. Onde ela deve ficar?",
      "options": [
        "No repositório público do projeto",
        "Em um documento compartilhado com toda a empresa",
        "Em armazenamento de segredos com acesso controlado"
      ],
      "correct": 2,
      "explanation": "A leitura distingue identidades de serviço e segredos; acesso restrito reduz a exposição da chave.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O provedor está disponível, mas um relatório foi excluído. O que permite recuperar o arquivo?",
      "options": [
        "Uma estratégia de retenção e restauração testada",
        "Somente a disponibilidade do provedor",
        "Aumentar o número de usuários administradores"
      ],
      "correct": 0,
      "explanation": "Disponibilidade da infraestrutura não desfaz exclusões. A recuperação depende das configurações e de testes.",
      "studyReference": {
        "unit": "nuvem-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma cópia usa as mesmas credenciais do ambiente principal. Qual risco permanece?",
      "options": [
        "A cópia passa a ser automaticamente pública",
        "O mesmo comprometimento pode afetar a cópia",
        "O compartilhamento deixa de funcionar"
      ],
      "correct": 1,
      "explanation": "As credenciais podem alcançar os dois ambientes; ter uma cópia não garante isolamento contra o mesmo evento.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A empresa migra de infraestrutura virtual para uma aplicação SaaS. O que deve revisar?",
      "options": [
        "Apenas o nome do fornecedor no inventário",
        "Somente o tamanho dos arquivos",
        "As responsabilidades e configurações que continuam sob seu controle"
      ],
      "correct": 2,
      "explanation": "IaaS, PaaS e SaaS distribuem tarefas de formas diferentes. A organização ainda precisa cuidar de dados e acessos.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma pasta não é pública na rede, mas um usuário tem edição indevida. Qual conclusão é correta?",
      "options": [
        "Exposição de rede e permissões de identidade precisam de revisões próprias",
        "A restrição de rede torna qualquer permissão aceitável",
        "A edição pode ser ignorada porque exige login"
      ],
      "correct": 0,
      "explanation": "Os controles atuam em dimensões diferentes; exigir autenticação não justifica privilégios excessivos.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Recursos temporários continuam gerando dúvida sobre sua finalidade. O que melhora a gestão?",
      "options": [
        "Dar administração a todos para encontrarem o dono",
        "Registrar responsável, finalidade e prazo de revisão",
        "Renomear recursos sem registrar mudanças"
      ],
      "correct": 1,
      "explanation": "Inventário e identificação de responsáveis permitem revisar recursos cujo propósito terminou.",
      "studyReference": {
        "unit": "nuvem-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "O compartilhamento foi corrigido. Como verificar a restrição?",
      "options": [
        "Abrir somente com a conta administradora",
        "Verificar apenas se o link mudou",
        "Testar uma conta autorizada e outra sem permissão"
      ],
      "correct": 2,
      "explanation": "O teste positivo confirma o uso legítimo; o negativo confirma a negação que a política exige.",
      "studyReference": {
        "unit": "nuvem-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um arquivo foi alterado sem explicação. Qual evidência ajuda a investigar?",
      "options": [
        "Registro da identidade, horário e ação realizada",
        "Somente o total de arquivos armazenados",
        "A cor do painel de armazenamento"
      ],
      "correct": 0,
      "explanation": "Registros de ações permitem reconstruir o que ocorreu e diferenciar acesso, alteração e exclusão.",
      "studyReference": {
        "unit": "nuvem-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    }
  ],
  "appsec": [
    {
      "prompt": "Uma loja recebe do navegador o total calculado da compra. Como corrigir a confiança indevida?",
      "options": [
        "Recalcular no servidor com preços e condições confiáveis",
        "Ocultar o campo do total na página",
        "Desabilitar o botão direito do navegador"
      ],
      "correct": 0,
      "explanation": "O usuário controla os dados enviados. Decisões financeiras precisam ser verificadas pelo serviço responsável.",
      "studyReference": {
        "unit": "appsec-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "O identificador de um pedido tem formato válido, mas pertence a outro cliente. O que fazer?",
      "options": [
        "Aceitar porque a validação de formato passou",
        "Verificar a autorização e negar acesso se necessário",
        "Permitir quando o endereço usa HTTPS"
      ],
      "correct": 1,
      "explanation": "Validação e autorização têm finalidades distintas. Um dado bem formado não concede permissão sobre o objeto.",
      "studyReference": {
        "unit": "appsec-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma correção removeu um botão de administração. Qual teste ainda é necessário?",
      "options": [
        "Testar apenas a aparência da tela",
        "Confirmar que o botão tem outro nome",
        "Verificar no servidor a negação de operações por usuários comuns"
      ],
      "correct": 2,
      "explanation": "A interface não impede requisições diretas. O controle deve existir no servidor para a operação solicitada.",
      "studyReference": {
        "unit": "appsec-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um erro exibe consulta e caminho interno. Qual melhoria é adequada?",
      "options": [
        "Mostrar mensagem apropriada e manter diagnóstico protegido sem segredos",
        "Enviar também o token de sessão para facilitar suporte",
        "Apagar todos os registros de diagnóstico"
      ],
      "correct": 0,
      "explanation": "Mensagens ao usuário não devem expor detalhes internos; registros úteis também precisam evitar dados secretos.",
      "studyReference": {
        "unit": "appsec-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma dependência recebeu correção. Qual sequência é apropriada?",
      "options": [
        "Atualizar sem verificar o funcionamento",
        "Avaliar impacto, atualizar e testar funções relacionadas",
        "Ignorar porque o código próprio não mudou"
      ],
      "correct": 1,
      "explanation": "Dependências fazem parte da aplicação. A atualização precisa de validação proporcional ao impacto.",
      "studyReference": {
        "unit": "appsec-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "O teste usa apenas uma conta administradora. Qual lacuna permanece?",
      "options": [
        "Não verifica a cor dos formulários",
        "Não comprova que o servidor tem internet",
        "Não verifica negação para usuários sem permissão"
      ],
      "correct": 2,
      "explanation": "O conteúdo orienta testar sessões e funções diferentes, incluindo acessos que devem ser negados.",
      "studyReference": {
        "unit": "appsec-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um formulário aceita um valor curto, mas fora da regra do negócio. Qual verificação falta?",
      "options": [
        "Validação do significado e dos limites aceitos",
        "Somente redução do tamanho do campo",
        "Apenas mudança de fonte na interface"
      ],
      "correct": 0,
      "explanation": "Validação inclui formato e significado. Limitar comprimento não comprova que um valor atende à regra do negócio.",
      "studyReference": {
        "unit": "appsec-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Uma consulta concatena dados do formulário. Que alteração trata esse risco?",
      "options": [
        "Ocultar a consulta em um arquivo do navegador",
        "Usar parâmetros e validar os campos conforme o negócio",
        "Permitir apenas usuários com senhas longas"
      ],
      "correct": 1,
      "explanation": "Consultas parametrizadas separam valores da estrutura da consulta; autenticação não substitui esse controle.",
      "studyReference": {
        "unit": "appsec-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "O registro de erros contém tokens completos. Como melhorar o diagnóstico?",
      "options": [
        "Publicar os registros para facilitar a análise",
        "Desativar a autorização das contas envolvidas",
        "Manter informações úteis sem registrar segredos completos"
      ],
      "correct": 2,
      "explanation": "Logs devem permitir análise sem criar uma nova exposição de credenciais ou informações sensíveis.",
      "studyReference": {
        "unit": "appsec-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Após corrigir acesso entre clientes, qual evidência sustenta o encerramento?",
      "options": [
        "O cliente acessa seus pedidos e não acessa os de outra conta",
        "O desenvolvedor confirma que editou o arquivo",
        "O sistema reinicia sem mensagens de erro"
      ],
      "correct": 0,
      "explanation": "Reteste precisa confirmar a correção e o uso legítimo. Reiniciar ou alterar código não demonstra autorização correta.",
      "studyReference": {
        "unit": "appsec-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    }
  ],
  "endpoint": [
    {
      "prompt": "Um notebook parou de enviar eventos por meses. Como interpretar a ausência de alertas?",
      "options": [
        "Pode representar perda de visibilidade e exige verificação",
        "Comprova que não há ameaças",
        "Significa que não precisa mais de atualização"
      ],
      "correct": 0,
      "explanation": "A leitura apresenta o dispositivo sem comunicação: falta de sinais não equivale a segurança comprovada.",
      "studyReference": {
        "unit": "endpoint-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "A ferramenta enviou uma atualização. O que falta verificar?",
      "options": [
        "Somente a data do envio",
        "Instalação e funcionamento do equipamento",
        "A quantidade de e-mails do responsável"
      ],
      "correct": 1,
      "explanation": "Enviar não comprova aplicar. A validação confirma o estado real e eventuais impactos no trabalho.",
      "studyReference": {
        "unit": "endpoint-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um equipamento crítico precisa de correção. Como planejar?",
      "options": [
        "Aplicar sem considerar o serviço executado",
        "Adiar permanentemente toda correção",
        "Testar conforme o impacto e confirmar a operação depois"
      ],
      "correct": 2,
      "explanation": "O planejamento considera criticidade e funcionamento, sem tratar teste como justificativa para abandono da manutenção.",
      "studyReference": {
        "unit": "endpoint-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um notebook criptografado permanece desbloqueado em uma mesa. Qual risco existe?",
      "options": [
        "Outra pessoa pode usar a sessão aberta",
        "A criptografia impede qualquer uso da sessão",
        "O disco apaga os arquivos automaticamente"
      ],
      "correct": 0,
      "explanation": "Criptografia de disco não substitui bloqueio da sessão. Controles tratam condições de exposição diferentes.",
      "studyReference": {
        "unit": "endpoint-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um dispositivo será entregue a outra pessoa. Qual procedimento faz sentido?",
      "options": [
        "Manter a sessão do usuário anterior",
        "Encerrar acessos e tratar os dados antes de reutilizá-lo",
        "Compartilhar a conta administrativa antiga"
      ],
      "correct": 1,
      "explanation": "A devolução exige cuidar de acessos e informações, não apenas transferir fisicamente o equipamento.",
      "studyReference": {
        "unit": "endpoint-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "A equipe compara antimalware e EDR. Qual distinção é útil?",
      "options": [
        "Ambos eliminam a necessidade de inventário",
        "EDR substitui a criptografia de disco em qualquer situação",
        "EDR reúne sinais e apoia investigação e resposta do dispositivo"
      ],
      "correct": 2,
      "explanation": "Ferramentas têm funções e limitações; proteção de dados em repouso e gestão de ativos continuam necessárias.",
      "studyReference": {
        "unit": "endpoint-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um funcionário precisa elevar privilégio para uma manutenção. Qual conduta reduz exposição?",
      "options": [
        "Usar conta comum na rotina e elevar somente quando necessário",
        "Navegar e ler e-mail sempre como administrador",
        "Compartilhar uma conta administrativa entre equipes"
      ],
      "correct": 0,
      "explanation": "O menor privilégio limita o alcance de ações cotidianas e reserva elevação para a necessidade autorizada.",
      "studyReference": {
        "unit": "endpoint-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um computador suspeito controla um serviço essencial. Antes de isolá-lo, o que considerar?",
      "options": [
        "Apenas se o gabinete é antigo",
        "Criticidade e procedimento de resposta, preservando registros",
        "Somente a preferência de quem encontrou o alerta"
      ],
      "correct": 1,
      "explanation": "A contenção precisa considerar dano e continuidade; ações sem avaliação podem interromper serviços importantes.",
      "studyReference": {
        "unit": "endpoint-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O inventário tem apenas nomes de computadores. Que dados o tornam útil?",
      "options": [
        "Senhas pessoais e conversas privadas",
        "Apenas fotos da mesa de cada pessoa",
        "Responsável, finalidade, sistema, aplicações e suporte"
      ],
      "correct": 2,
      "explanation": "Essas informações ajudam a priorizar manutenção e identificar ativos esquecidos sem coletar segredos desnecessários.",
      "studyReference": {
        "unit": "endpoint-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um arquivo importante está sincronizado. Isso basta para comprovar recuperação?",
      "options": [
        "Não; é necessário testar a recuperação dos dados",
        "Sim; sincronização garante restauração de qualquer versão",
        "Sim; basta verificar que há espaço no disco"
      ],
      "correct": 0,
      "explanation": "O conteúdo diferencia indicador de sincronização de recuperação efetivamente testada.",
      "studyReference": {
        "unit": "endpoint-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    }
  ],
  "iot": [
    {
      "prompt": "Antes de comprar câmeras, que informação deve orientar a escolha?",
      "options": [
        "Suporte, atualização, troca de credenciais e documentação",
        "Somente o tamanho da embalagem",
        "Apenas a quantidade de efeitos do aplicativo"
      ],
      "correct": 0,
      "explanation": "O ciclo de proteção começa na compra, quando ainda é possível avaliar manutenção e suporte.",
      "studyReference": {
        "unit": "iot-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um sensor parou após uma regra de rede. Qual ação evita uma liberação excessiva?",
      "options": [
        "Liberar qualquer destino interno e externo",
        "Identificar as dependências e autorizar apenas os fluxos necessários",
        "Desativar os registros para reduzir ruído"
      ],
      "correct": 1,
      "explanation": "O cenário mostra que disponibilidade depende de fluxos específicos, como gateway e horário, sem exigir acesso irrestrito.",
      "studyReference": {
        "unit": "iot-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um dispositivo controla uma função física. O que avaliar antes de bloquear sua comunicação?",
      "options": [
        "Somente a velocidade da conexão",
        "Apenas o nome comercial do produto",
        "O impacto operacional e a finalidade do equipamento"
      ],
      "correct": 2,
      "explanation": "Em IoT, interromper comunicação pode afetar uma operação física. Conhecer a função orienta a contenção.",
      "studyReference": {
        "unit": "iot-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Duas câmeras têm registros com horários diferentes. O que pode prejudicar a investigação?",
      "options": [
        "A inconsistência temporal dificulta correlacionar eventos",
        "O modelo de câmera deixa de armazenar imagens",
        "Todo evento passa a comprovar invasão"
      ],
      "correct": 0,
      "explanation": "Horários coerentes ajudam a relacionar acontecimentos; diferenças exigem contexto na análise.",
      "studyReference": {
        "unit": "iot-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um equipamento perdeu suporte e ficará isolado por enquanto. Como tratar essa medida?",
      "options": [
        "Como correção definitiva de todas as vulnerabilidades",
        "Como redução temporária de exposição com prazo e responsável",
        "Como motivo para remover o inventário"
      ],
      "correct": 1,
      "explanation": "Segmentação não corrige o dispositivo. A limitação precisa de acompanhamento e decisão de substituição.",
      "studyReference": {
        "unit": "iot-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma câmera precisa enviar imagens apenas ao gravador. Que política atende à finalidade?",
      "options": [
        "Autorizar todos os notebooks da organização",
        "Expor a administração à internet sem necessidade",
        "Autorizar o gravador e serviços necessários"
      ],
      "correct": 2,
      "explanation": "A comunicação deve corresponder à função documentada do dispositivo.",
      "studyReference": {
        "unit": "iot-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "O fornecedor não descreveu os destinos de um sensor. Como proceder?",
      "options": [
        "Levantar e testar os requisitos antes de definir permissões",
        "Abrir toda a rede permanentemente",
        "Concluir que o dispositivo não usa serviços externos"
      ],
      "correct": 0,
      "explanation": "Falta de documentação exige investigação controlada, não uma autorização ampla sem justificativa.",
      "studyReference": {
        "unit": "iot-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Qual diferença ajuda a entender uma instalação com sensores e atuadores?",
      "options": [
        "Ambos servem apenas para armazenar senhas",
        "Sensores coletam dados; atuadores executam ações",
        "Atuadores não se relacionam com o ambiente físico"
      ],
      "correct": 1,
      "explanation": "Conhecer a função permite avaliar requisitos de comunicação e consequências de uma falha.",
      "studyReference": {
        "unit": "iot-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma atualização será aplicada a várias câmeras. O que reduz risco operacional?",
      "options": [
        "Atualizar tudo sem verificar o resultado",
        "Desabilitar toda manutenção futura",
        "Testar atualização e recuperação em equipamento de teste quando possível"
      ],
      "correct": 2,
      "explanation": "Validar antes de expandir a mudança ajuda a identificar problemas e preparar recuperação.",
      "studyReference": {
        "unit": "iot-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma câmera antiga será descartada. Qual cuidado encerra seu ciclo?",
      "options": [
        "Remover dados e credenciais conforme procedimento adequado",
        "Somente retirar a etiqueta do fabricante",
        "Manter a conta de administração para o próximo dono"
      ],
      "correct": 0,
      "explanation": "O descarte deve evitar exposição das informações que permaneceram no dispositivo.",
      "studyReference": {
        "unit": "iot-text",
        "label": "Conceitos fundamentais"
      }
    }
  ],
  "ofensiva": [
    {
      "prompt": "Um cliente pede avaliação de um sistema sem definir alvos. Qual primeiro passo?",
      "options": [
        "Formalizar escopo, autorização e limites antes dos testes",
        "Começar por qualquer sistema público da empresa",
        "Testar primeiro e pedir autorização depois"
      ],
      "correct": 0,
      "explanation": "A leitura coloca autorização e delimitação como condição prévia para uma avaliação ofensiva.",
      "studyReference": {
        "unit": "ofensiva-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "O serviço fica instável durante o exercício autorizado. Como agir?",
      "options": [
        "Intensificar o teste para produzir evidência",
        "Aplicar critérios de parada e contatar o responsável",
        "Ocultar a instabilidade no relatório"
      ],
      "correct": 1,
      "explanation": "Critérios de interrupção existem para limitar impacto e permitir resposta coordenada.",
      "studyReference": {
        "unit": "ofensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma evidência mínima demonstra a falha. Qual decisão respeita proporcionalidade?",
      "options": [
        "Copiar todos os documentos disponíveis",
        "Publicar o material para obter confirmação",
        "Encerrar a coleta desnecessária e documentar o resultado"
      ],
      "correct": 2,
      "explanation": "Demonstrar impacto não exige ampliar exposição além do mínimo autorizado.",
      "studyReference": {
        "unit": "ofensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um relatório lista apenas nomes de ferramentas. O que falta?",
      "options": [
        "Condição observada, evidência, impacto e recomendação",
        "Mais logotipos das ferramentas",
        "O nome pessoal de todos os usuários"
      ],
      "correct": 0,
      "explanation": "O relatório precisa permitir entender e corrigir a causa, não apenas identificar os instrumentos usados.",
      "studyReference": {
        "unit": "ofensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Após ocultar um botão, o cliente declara a falha resolvida. O reteste deve avaliar o quê?",
      "options": [
        "Apenas a ausência visual do botão",
        "A autorização no servidor e o uso legítimo da aplicação",
        "Somente a nova cor da página"
      ],
      "correct": 1,
      "explanation": "O cenário ensina a verificar a causa e não confundir mudança de interface com controle efetivo.",
      "studyReference": {
        "unit": "ofensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma avaliação não encontrou falhas no período. Qual conclusão é responsável?",
      "options": [
        "O sistema nunca poderá sofrer incidentes",
        "Outros sistemas da empresa também estão garantidos",
        "O resultado se limita ao escopo e às condições avaliadas"
      ],
      "correct": 2,
      "explanation": "Testes não demonstram ausência universal de falhas; resultados têm limites de cobertura e tempo.",
      "studyReference": {
        "unit": "ofensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A equipe precisa diferenciar avaliação de vulnerabilidades de pentest. Qual descrição ajuda?",
      "options": [
        "A primeira identifica fragilidades; o segundo aprofunda verificações autorizadas",
        "Pentest dispensa escopo por ser técnico",
        "Avaliação de vulnerabilidades comprova todo impacto automaticamente"
      ],
      "correct": 0,
      "explanation": "O conteúdo distingue objetivos e profundidade, mantendo a necessidade de autorização.",
      "studyReference": {
        "unit": "ofensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma hipótese não pôde ser confirmada. Como relatá-la?",
      "options": [
        "Como exploração comprovada",
        "Como suspeita, com limitações e evidência disponível",
        "Omitindo as limitações para aumentar gravidade"
      ],
      "correct": 1,
      "explanation": "Separar suspeita de confirmação torna o relatório confiável e evita decisões baseadas em certeza inexistente.",
      "studyReference": {
        "unit": "ofensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um sistema adicional aparece durante o trabalho. Qual decisão respeita o acordo?",
      "options": [
        "Testá-lo porque pertence à mesma organização",
        "Testá-lo fora do horário para não ser percebido",
        "Solicitar inclusão autorizada antes de avaliá-lo"
      ],
      "correct": 2,
      "explanation": "O escopo não se amplia automaticamente quando um novo ativo é descoberto.",
      "studyReference": {
        "unit": "ofensiva-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "A organização oferece dados de treinamento e dados reais para demonstrar a mesma falha. O que preferir?",
      "options": [
        "Dados de teste suficientes para a evidência autorizada",
        "Dados reais em maior quantidade",
        "Credenciais de usuários não envolvidos"
      ],
      "correct": 0,
      "explanation": "Usar dados de teste minimiza exposição quando eles permitem responder à hipótese da avaliação.",
      "studyReference": {
        "unit": "ofensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    }
  ],
  "defensiva": [
    {
      "prompt": "Falhas de login são seguidas por acesso e nova permissão administrativa. Qual investigação é adequada?",
      "options": [
        "Correlacionar ações, mudanças aprovadas e relato do titular",
        "Descartar porque o último login teve sucesso",
        "Confirmar invasão só pelo número de falhas"
      ],
      "correct": 0,
      "explanation": "O caso exige analisar a sequência e distinguir eventos explicados de ações ainda suspeitas.",
      "studyReference": {
        "unit": "defensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma manutenção explica algumas falhas, mas não uma conta privilegiada. O que fazer?",
      "options": [
        "Encerrar todos os alertas por haver manutenção",
        "Escalar a divergência com evidências",
        "Excluir o registro da conta criada"
      ],
      "correct": 1,
      "explanation": "Uma explicação parcial não cobre automaticamente toda a sequência de eventos.",
      "studyReference": {
        "unit": "defensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma regra causa ruído recorrente. Como ajustar com responsabilidade?",
      "options": [
        "Excluir todos os eventos dessa categoria",
        "Desativar permanentemente a fonte de logs",
        "Testar exceção específica, justificada e revisável"
      ],
      "correct": 2,
      "explanation": "Redução de ruído precisa preservar a cobertura e ter condições claras de revisão.",
      "studyReference": {
        "unit": "defensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O painel está vazio porque uma fonte parou de enviar dados. O que isso indica?",
      "options": [
        "Perda de visibilidade que precisa ser tratada",
        "Ausência comprovada de ameaças",
        "Que todos os alertas anteriores eram falsos"
      ],
      "correct": 0,
      "explanation": "A leitura orienta verificar a chegada das fontes; um painel silencioso pode não estar observando o ambiente.",
      "studyReference": {
        "unit": "defensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Dois casos aguardam triagem: um serviço essencial e um teste conhecido. Como priorizar?",
      "options": [
        "Escolher apenas o primeiro da lista",
        "Considerar impacto, criticidade e confiança nos sinais",
        "Escolher sempre o maior número de eventos"
      ],
      "correct": 1,
      "explanation": "Prioridade combina consequências e evidências, não apenas volume ou ordem de chegada.",
      "studyReference": {
        "unit": "defensiva-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um colega precisa continuar a investigação. Qual registro é útil?",
      "options": [
        "Uma conclusão sem justificativa",
        "Senhas completas das contas analisadas",
        "Fontes, horários, ações e hipóteses com lacunas explícitas"
      ],
      "correct": 2,
      "explanation": "Rastreabilidade permite continuidade e preserva a distinção entre fatos e hipóteses.",
      "studyReference": {
        "unit": "defensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "A equipe escolhe um SIEM. Qual função espera dele?",
      "options": [
        "Reunir e correlacionar eventos de fontes distintas",
        "Substituir todas as decisões de resposta",
        "Eliminar a necessidade de logs dos sistemas"
      ],
      "correct": 0,
      "explanation": "SIEM apoia correlação; análise e procedimentos continuam necessários.",
      "studyReference": {
        "unit": "defensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma regra foi criada sem procedimento de resposta. O que falta definir?",
      "options": [
        "Apenas a cor do alerta",
        "Quem analisa, quais fontes usa e quando escalar",
        "Somente um nome mais curto"
      ],
      "correct": 1,
      "explanation": "Uma detecção precisa se conectar a uma ação investigativa compreensível pela equipe.",
      "studyReference": {
        "unit": "defensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Os sistemas registram horários incompatíveis. Qual consequência importa?",
      "options": [
        "Todos os eventos tornam-se automaticamente ataques",
        "Os usuários passam a ter privilégios administrativos",
        "A ordem aparente dos acontecimentos pode ficar incorreta"
      ],
      "correct": 2,
      "explanation": "Correlação temporal depende de horários compreendidos e consistentes.",
      "studyReference": {
        "unit": "defensiva-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um caso é encerrado como atividade legítima. O que registrar?",
      "options": [
        "A evidência que sustentou o encerramento e o contexto",
        "Apenas apagar o alerta",
        "Uma exceção permanente para toda a conta"
      ],
      "correct": 0,
      "explanation": "Documentar o resultado permite aprendizado sem criar uma exclusão ampla e indevida.",
      "studyReference": {
        "unit": "defensiva-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    }
  ],
  "incidentes": [
    {
      "prompt": "Uma hipótese sobre a causa ainda tem evidências contraditórias. Como documentar?",
      "options": [
        "Separar hipótese dos fatos e registrar o que falta verificar",
        "Apagar os registros contraditórios",
        "Apresentar a hipótese como causa definitiva"
      ],
      "correct": 0,
      "explanation": "A investigação precisa mostrar limitações e permitir revisão conforme surgem novos dados.",
      "studyReference": {
        "unit": "incidentes-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um arquivo coletado será analisado. Qual prática preserva o material?",
      "options": [
        "Editar diretamente o original",
        "Trabalhar em cópia controlada e preservar o original",
        "Distribuir o arquivo em grupos públicos"
      ],
      "correct": 1,
      "explanation": "Cópias de trabalho reduzem alterações acidentais e ajudam a preservar evidências.",
      "studyReference": {
        "unit": "incidentes-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Dois logs usam fusos diferentes. O que fazer na linha do tempo?",
      "options": [
        "Ordenar os números sem considerar o fuso",
        "Excluir o registro com horário diferente",
        "Registrar os fusos e interpretar os horários no contexto"
      ],
      "correct": 2,
      "explanation": "A linha do tempo depende da origem e do significado temporal de cada registro.",
      "studyReference": {
        "unit": "incidentes-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O hash de um arquivo confere. O que isso demonstra por si só?",
      "options": [
        "Consistência de integridade em relação ao valor comparado",
        "Autoria de todas as ações no arquivo",
        "Toda a cadeia de custódia e origem"
      ],
      "correct": 0,
      "explanation": "Hash auxilia verificação de integridade, mas não substitui documentação de origem, coleta e acesso.",
      "studyReference": {
        "unit": "incidentes-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um serviço restaurado volta a sofrer alterações indevidas. Qual hipótese merece investigação?",
      "options": [
        "A restauração sempre elimina contas comprometidas",
        "A causa ou o acesso comprometido pode continuar ativo",
        "Toda cópia de segurança é necessariamente inútil"
      ],
      "correct": 1,
      "explanation": "O cenário mostra que restaurar dados sem tratar acessos comprometidos pode permitir recorrência.",
      "studyReference": {
        "unit": "incidentes-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma contenção pode interromper um serviço essencial. O que deve orientar a decisão?",
      "options": [
        "Somente a facilidade de desligar o equipamento",
        "A preferência de quem recebeu primeiro o alerta",
        "Dano em andamento, criticidade, procedimento e responsáveis"
      ],
      "correct": 2,
      "explanation": "Contenção exige decisão coordenada, considerando impacto e preservação de evidências.",
      "studyReference": {
        "unit": "incidentes-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O que precisa ser validado antes de recuperar um ambiente?",
      "options": [
        "Tratamento da causa e confiabilidade da fonte de restauração",
        "Apenas o tempo decorrido desde o incidente",
        "Somente a existência de um arquivo de backup"
      ],
      "correct": 0,
      "explanation": "A recuperação deve evitar restaurar a condição que permitiu o incidente.",
      "studyReference": {
        "unit": "incidentes-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Uma evidência contém informações sensíveis. Como compartilhá-la?",
      "options": [
        "Em qualquer grupo para acelerar a resposta",
        "Em canais definidos, apenas com pessoas envolvidas",
        "Em rede social para pedir ajuda pública"
      ],
      "correct": 1,
      "explanation": "A investigação não deve ampliar a exposição dos dados durante o tratamento do incidente.",
      "studyReference": {
        "unit": "incidentes-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A retrospectiva identificou uma etapa ausente no procedimento. Qual saída é útil?",
      "options": [
        "Arquivar a reunião sem ação",
        "Apenas culpar quem executou a resposta",
        "Definir correção, responsável e acompanhamento"
      ],
      "correct": 2,
      "explanation": "Aprendizagem precisa gerar ações executáveis e verificáveis.",
      "studyReference": {
        "unit": "incidentes-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Qual registro acompanha uma coleta bem documentada?",
      "options": [
        "Origem, horário, método e responsáveis",
        "Somente o tamanho final do arquivo",
        "Apenas o nome do sistema operacional"
      ],
      "correct": 0,
      "explanation": "Esses elementos ajudam a explicar como a evidência foi obtida e tratada.",
      "studyReference": {
        "unit": "incidentes-text",
        "label": "Conceitos fundamentais"
      }
    }
  ],
  "grc": [
    {
      "prompt": "Um risco diz apenas “problema no sistema”. Como torná-lo tratável?",
      "options": [
        "Descrever recurso, evento, condições e consequência",
        "Adicionar nomes de ferramentas sem contexto",
        "Substituir por uma promessa de segurança total"
      ],
      "correct": 0,
      "explanation": "Um registro concreto permite avaliar impacto e escolher uma ação adequada.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Há política de backup, mas nenhum teste de restauração. O que falta?",
      "options": [
        "Uma nova capa para a política",
        "Evidência de que o processo funciona na recuperação",
        "Somente a nota fiscal do armazenamento"
      ],
      "correct": 1,
      "explanation": "Documento e execução são coisas diferentes. O teste permite verificar efetividade.",
      "studyReference": {
        "unit": "grc-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um fornecedor essencial não explica sua recuperação. Como agir?",
      "options": [
        "Assumir que o contrato elimina o risco",
        "Ignorar porque o serviço é externo",
        "Avaliar dependência, solicitar evidências e planejar continuidade"
      ],
      "correct": 2,
      "explanation": "Terceirizar não elimina consequências operacionais. A decisão precisa considerar dependências e limitações.",
      "studyReference": {
        "unit": "grc-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma exceção a um controle foi aprovada. O que deve acompanhá-la?",
      "options": [
        "Justificativa, prazo, responsável e revisão",
        "Permissão permanente sem registro",
        "Somente uma mensagem verbal"
      ],
      "correct": 0,
      "explanation": "Exceções precisam de condições para evitar que uma decisão temporária se torne exposição esquecida.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um controle reduziu a exposição, mas restou risco. Como se chama o que permanece?",
      "options": [
        "Ausência de risco",
        "Risco residual",
        "Garantia de conformidade"
      ],
      "correct": 1,
      "explanation": "O risco residual é o que permanece após os controles considerados, conforme explicado na leitura.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Quem deve aceitar uma consequência de risco relevante?",
      "options": [
        "Qualquer usuário que encontre o problema",
        "Somente a ferramenta de monitoramento",
        "A autoridade responsável pela decisão e pela consequência"
      ],
      "correct": 2,
      "explanation": "Aceitação de risco deve ser consciente e atribuída a quem tem autoridade apropriada.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A empresa comprou uma ferramenta. Isso comprova que o objetivo foi atendido?",
      "options": [
        "Não; é preciso verificar execução e resultados",
        "Sim; aquisição equivale a efetividade",
        "Sim; desde que o produto tenha muitos recursos"
      ],
      "correct": 0,
      "explanation": "A efetividade depende de configuração, uso e evidências, não apenas de compra.",
      "studyReference": {
        "unit": "grc-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um processo mudou de fornecedor e passou a usar novos dados. O que revisar?",
      "options": [
        "Somente a assinatura visual do processo",
        "Riscos, responsabilidades e controles envolvidos",
        "Nada se a análise anterior foi aprovada"
      ],
      "correct": 1,
      "explanation": "Mudanças de contexto alteram dependências e exposição; decisões precisam acompanhar essas mudanças.",
      "studyReference": {
        "unit": "grc-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "A equipe escolhe entre reduzir, transferir, aceitar ou mudar uma atividade. O que está fazendo?",
      "options": [
        "Confirmando que o risco desapareceu",
        "Apenas classificando equipamentos por marca",
        "Selecionando uma forma de tratamento do risco"
      ],
      "correct": 2,
      "explanation": "Essas opções são formas de tratamento; a escolha depende do contexto e da autoridade responsável.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um relatório cita uma norma sem apresentar evidências. Qual conclusão é adequada?",
      "options": [
        "A citação sozinha não comprova atendimento dos requisitos",
        "A norma garante automaticamente todo o processo",
        "A organização fica dispensada de revisão"
      ],
      "correct": 0,
      "explanation": "Conformidade exige identificar requisitos aplicáveis e verificar como são atendidos no contexto.",
      "studyReference": {
        "unit": "grc-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    }
  ],
  "iam": [
    {
      "prompt": "Um prestador saiu, mas sua integração automática continua ativa. O que revisar?",
      "options": [
        "Identidades de serviço, dependências e acessos que perderam finalidade",
        "Somente o usuário de e-mail",
        "Apenas o contrato impresso"
      ],
      "correct": 0,
      "explanation": "O desligamento precisa abranger integrações, não só a identidade usada pela pessoa.",
      "studyReference": {
        "unit": "iam-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Uma pessoa mudou de setor. Qual revisão é adequada?",
      "options": [
        "Somar os novos acessos e manter todos os anteriores",
        "Comparar permissões atuais com a nova necessidade",
        "Compartilhar a conta de um colega"
      ],
      "correct": 1,
      "explanation": "A mudança de função não deve acumular permissões sem finalidade.",
      "studyReference": {
        "unit": "iam-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Uma conta usa MFA e tem privilégios excessivos. O que ainda precisa ser corrigido?",
      "options": [
        "Somente a senha do Wi-Fi",
        "Nada porque MFA substitui autorização",
        "As permissões autorizadas para sua função"
      ],
      "correct": 2,
      "explanation": "Autenticação reforçada não define o conjunto de recursos e ações permitidos.",
      "studyReference": {
        "unit": "iam-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um acesso temporário foi aprovado. Que configuração reflete a decisão?",
      "options": [
        "Escopo necessário e expiração definida",
        "Administração permanente",
        "Conta compartilhada sem responsável"
      ],
      "correct": 0,
      "explanation": "Permissão deve acompanhar a tarefa e sua duração, com rastreabilidade.",
      "studyReference": {
        "unit": "iam-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "A senha foi alterada, mas sessões antigas continuam válidas. O que verificar?",
      "options": [
        "Somente o nome da conta",
        "Revogação de sessões e tokens conforme o procedimento",
        "A cor do indicador de acesso"
      ],
      "correct": 1,
      "explanation": "Encerrar credenciais pode exigir tratar sessões e integrações, além da senha principal.",
      "studyReference": {
        "unit": "iam-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma conta de aplicação não tem responsável. Qual ação melhora a governança?",
      "options": [
        "Tratá-la como independente da organização",
        "Torná-la pública para facilitar suporte",
        "Atribuir dono e revisar finalidade e privilégios"
      ],
      "correct": 2,
      "explanation": "Identidades de serviço também precisam de responsabilidade e revisão de acesso.",
      "studyReference": {
        "unit": "iam-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma pessoa solicita e aprova sozinha uma operação sensível. Qual controle pode ajudar?",
      "options": [
        "Separação de funções com aprovação apropriada",
        "Mais permissões para a mesma conta",
        "Remover os registros da aprovação"
      ],
      "correct": 0,
      "explanation": "Separar funções pode reduzir operações sem verificação independente adequada.",
      "studyReference": {
        "unit": "iam-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "O gestor confirma acessos sem analisar a função atual. O que melhorar?",
      "options": [
        "Aceitar qualquer confirmação genérica",
        "Comparar recursos e ações permitidas com necessidades reais",
        "Revisar apenas nomes de usuário"
      ],
      "correct": 1,
      "explanation": "Revisão de acesso precisa examinar a necessidade atual para identificar privilégios acumulados.",
      "studyReference": {
        "unit": "iam-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "O teste confirma leitura de um relatório permitido. Qual teste complementa a validação?",
      "options": [
        "Repetir a mesma leitura em outra cor de tema",
        "Conceder administração antes de testar",
        "Tentar uma operação fora do escopo e confirmar a negação"
      ],
      "correct": 2,
      "explanation": "Testes negativos verificam os limites da autorização, além do uso legítimo.",
      "studyReference": {
        "unit": "iam-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Papéis agrupam permissões por função. Qual cuidado permanece?",
      "options": [
        "Revisar o conteúdo dos papéis e seus usuários",
        "Permitir acúmulo ilimitado de privilégios",
        "Dispensar registro de aprovações sensíveis"
      ],
      "correct": 0,
      "explanation": "Agrupar acessos simplifica gestão, mas não garante que os grupos continuem adequados.",
      "studyReference": {
        "unit": "iam-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    }
  ],
  "humano": [
    {
      "prompt": "Uma mensagem bem escrita solicita mudança bancária urgente. Como verificar?",
      "options": [
        "Confirmar em canal conhecido, independente da mensagem",
        "Confiar porque não há erros de português",
        "Usar exclusivamente o telefone informado no pedido"
      ],
      "correct": 0,
      "explanation": "Boa escrita não comprova legitimidade; a confirmação deve evitar depender da própria mensagem suspeita.",
      "studyReference": {
        "unit": "humano-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Uma funcionária enviou um documento ao destinatário errado. Qual resposta ajuda?",
      "options": [
        "Expor a pessoa publicamente",
        "Acolher o relato, avaliar os dados e seguir o procedimento",
        "Esperar que o destinatário resolva sozinho"
      ],
      "correct": 1,
      "explanation": "O relato rápido permite avaliar impacto e orientar medidas sem desencorajar a comunicação.",
      "studyReference": {
        "unit": "humano-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    },
    {
      "prompt": "Um treinamento usa termos que o público não entende. O que adaptar?",
      "options": [
        "Apenas aumentar a quantidade de siglas",
        "Exigir que todos memorizem nomes de ferramentas",
        "Linguagem, exemplos e ações às tarefas das pessoas"
      ],
      "correct": 2,
      "explanation": "A aprendizagem precisa ser acessível e aplicável à rotina do público.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A equipe mede apenas cliques em simulações. Que evidência também importa?",
      "options": [
        "Capacidade de confirmar pedidos e rapidez de relato",
        "Somente a quantidade de telas apresentadas",
        "Apenas o número de mensagens enviadas"
      ],
      "correct": 0,
      "explanation": "Uma taxa isolada não representa toda a aprendizagem nem a capacidade de resposta.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Um canal de ajuda existe, mas ninguém acompanha. Qual problema precisa ser tratado?",
      "options": [
        "Apenas o ícone do canal",
        "A barreira operacional que impede apoio efetivo",
        "Somente a vontade de participar dos usuários"
      ],
      "correct": 1,
      "explanation": "Conscientização depende também de processos que funcionem quando a pessoa pede ajuda.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Uma simulação pretende ensinar a reconhecer pedidos suspeitos. Qual abordagem é adequada?",
      "options": [
        "Ranking público de quem errou",
        "Punição sem explicação da decisão",
        "Prática com retorno claro e sem constrangimento público"
      ],
      "correct": 2,
      "explanation": "O exercício deve desenvolver habilidade, preservar confiança e proteger os participantes.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "A pessoa já clicou no link suspeito. O que deve ser incentivado?",
      "options": [
        "Relatar rapidamente o que fez e pedir orientação",
        "Ocultar o caso para evitar preocupação",
        "Excluir todos os registros antes de avisar"
      ],
      "correct": 0,
      "explanation": "Informações rápidas ajudam a resposta; esconder ou apagar pode prejudicar avaliação e contenção.",
      "studyReference": {
        "unit": "humano-text",
        "label": "Conceitos fundamentais"
      }
    },
    {
      "prompt": "Um pedido parece vir de uma autoridade e exige pressa. Que hábito ajuda?",
      "options": [
        "Ignorar toda verificação por causa do cargo",
        "Pausar e confirmar pelo procedimento conhecido",
        "Enviar os dados antes de pedir ajuda"
      ],
      "correct": 1,
      "explanation": "Urgência e autoridade podem influenciar decisões; verificação consistente reduz essa pressão.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Qual diferença orienta a criação de um programa educativo?",
      "options": [
        "Conscientização substitui todos os controles técnicos",
        "Treinamento consiste apenas em divulgar ameaças",
        "Conscientização apresenta riscos; treinamento desenvolve habilidades"
      ],
      "correct": 2,
      "explanation": "A leitura diferencia exposição ao tema de prática que desenvolve capacidade de agir.",
      "studyReference": {
        "unit": "humano-text-aprofundamento",
        "label": "Aprofundando o tema"
      }
    },
    {
      "prompt": "Depois de um envio incorreto, como reduzir recorrência?",
      "options": [
        "Melhorar a confirmação de destinatários e orientar a equipe",
        "Apenas pedir atenção sem mudar o processo",
        "Encerrar o canal de relatos"
      ],
      "correct": 0,
      "explanation": "O caso conecta aprendizado a uma melhoria concreta, em vez de depender somente de cobrança individual.",
      "studyReference": {
        "unit": "humano-text-exemplos",
        "label": "Exemplos e situações práticas"
      }
    }
  ]
};
