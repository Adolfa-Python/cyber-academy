# Cyber Academy — prévia do laboratório de redes

Versão de testes independente, preparada a partir da especificação conceitual v0.1 de 30/11/2026. Não foi integrada nem publicada no Render. Não altera cursos, contas, progresso ou o bloqueio do Campus da versão atual.

## Executar
Node.js 24 ou superior, sem dependências externas.

```
npm start
```
Abra http://localhost:3000. O servidor aceita PORT e LAB_DB. Para verificar: `npm test`.

## Implementado
- Seis telas: visão geral, topologia, dispositivos, alertas, missão e relatório.
- Cinco ferramentas com navegação própria: scanner, monitor de tráfego, firewall, logs e SIEM.
- Um cenário corporativo com seis ativos e três fluxos virtuais.
- Varredura rápida/completa, captura, evidências, correlação, isolamento, remediação, restauração e classificação de alertas.
- Regras de firewall ordenadas, prévia de impacto, edição, ativação/desativação, exclusão e desfazer.
- Consequências de indisponibilidade e verificação automática de objetivos; aprovação de 800 XP com critérios críticos obrigatórios.
- Sessões opacas em cookie HttpOnly, validação no servidor, verificação de origem, limites de tamanho/frequência e persistência SQLite.
- Relatório com ações, ações recusadas, evidências e resultado. Exportação por impressão do navegador / Salvar como PDF.
- Nova tentativa arquiva a anterior no banco (até dez tentativas).
- Menu recolhível, modo guiado/profissional, movimento reduzido e pausa de animações da topologia.

## Verificação realizada
13 testes automatizados aprovados: estado inicial; escopo/progresso/cancelamento do scanner; isolamento e disponibilidade; ordem/impacto/desfazer do firewall; validação de entradas; integridade das evidências; condições de encerramento; captura compartilhada; missão completa; HTTP com isolamento, persistência, reinício e origem.
No navegador: tela inicial, início de missão, scanner completo e seis hosts encontrados. As demais telas ainda precisam de uma rodada completa de validação visual e de acessibilidade.

## Limites desta prévia — não confundir com o produto concluído
- Não integra autenticação, planos nem a navegação do site atual. Sessão de teste não é conta de usuário.
- Banco SQLite local desta prévia não resolve persistência em hospedagem gratuita com disco efêmero. Não publicar assim como solução de contas reais.
- Apenas um cenário, sem os oito níveis ou próximo desafio.
- Scanner não tem configuração personalizada de portas e identificação; vulnerabilidades são investigação contextual, não exploração real.
- Monitor permite busca por IP/porta, protocolo, estado e período. Filtros de interface e segmento ainda pendentes.
- Firewall suporta IPv4 exato ou *, sem CIDR, direção ou descrição longa.
- Topologia é um esquema simplificado; conexões por dispositivo e animação precisam de refinamento para representar todos os estados.
- Logs têm busca, categoria, nível e períodos de 1, 5 e 15 minutos; intervalo personalizado ainda pendente. A seleção de evidência usa diálogo simples.
- Histórico de tentativas disponível em Relatório, em modo somente leitura; limitado às dez últimas tentativas desta sessão.
- PDF é via impressão do navegador, não geração dedicada no servidor.
- Não é um pentest real e não executa acesso, varredura ou exploração em redes externas.

## Próxima etapa antes de publicação
Validar o design com o proprietário, fechar as diferenças acima, integrar no fluxo de laboratórios Sênior, definir persistência compatível com a hospedagem escolhida e executar regressões do site completo. Publicação exige aprovação explícita.

## Revisão 2
Conexões de ativos isolados ficam tracejadas; filtro de segmento filtra os links. Adicionados filtros combináveis e histórico de tentativas isolado por sessão. Testes novos cobrem combinação de filtros e acesso ao histórico. Esta revisão ainda não recebeu validação visual no navegador.
