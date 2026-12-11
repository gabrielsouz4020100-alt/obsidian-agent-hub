---
tipo: organizacao
atualizado: 2026-12-05
---

# Organização dos agentes

## Estrutura

```mermaid
flowchart TD
    G[GABRIEL<br/>dono] --> A[ALDEBARAN<br/>orquestração · OpenCode]
    A --> C[CLAUDE CODE<br/>engenharia]
    A --> B[OPENBOT<br/>produção e interface]
    A --> O[OPENCODE<br/>automação e integrações]
    A --> S[STAFF]
    S --> L[Bibliotecário<br/>skills · repos · bancos]
    S --> K[Curador<br/>auto-aperfeiçoamento]
    S --> T[Sentinela<br/>segurança · custo]
    S --> V[Verificador<br/>QA gate]
```

## Quem decide o quê

| Decisão | Decide | Consulta | Executa |
|---|---|---|---|
| Prioridade do dia | Gabriel | ALDEBARAN | agente da frente |
| Escopo de projeto | Gabriel | ALDEBARAN | Claude Code / OpenBot |
| Arquitetura técnica | Claude Code | ALDEBARAN | Claude Code |
| Copy e produção de conteúdo | OpenBot | Gabriel | OpenBot |
| Automação e integração | OpenCode | ALDEBARAN | OpenCode |
| Adotar skill ou repo | Bibliotecário propõe | Gabriel aprova | Bibliotecário |
| Alterar skill ou regra | Curador propõe | Gabriel aprova | Curador |
| Autorizar gasto ou envio externo | Gabriel | Sentinela | agente solicitante |
| Declarar "concluído" | Verificador | — | Verificador |

## Regras de roteamento

1. **Tarefa de código com repositório** → Claude Code.
2. **Conteúdo, WhatsApp, browser, imagem** → OpenBot.
3. **Script, MCP, automação, multi-model** → OpenCode.
4. **Tarefa ambígua ou multi-etapa** → ALDEBARAN decompõe e distribui.
5. **Duas frentes independentes** → paralelizar; **mesmo arquivo** → nunca em paralelo.
6. **Falha repetida duas vezes** → aciona [[curador|Curador]] e [[ERROS|ERROS]].

## Maker / checker

| Etapa | Quem faz | Quem valida |
|---|---|---|
| Briefing | ALDEBARAN | Gabriel |
| Execução técnica | Claude Code | Verificador |
| Produção de conteúdo | OpenBot | Verificador |
| Automação | OpenCode | Verificador |
| Alteração de skill | Curador | Gabriel + Verificador |
| Instalação de repo | Bibliotecário | Sentinela |

## Cadência

| Ritmo | O quê | Responsável |
|---|---|---|
| Diário | inbox zerado, pendências revisadas | ALDEBARAN |
| Semanal (seg 09:00) | ciclo do Curador | Curador |
| Semanal | saúde do índice e links | Bibliotecário |
| Mensal | revisão de skills órfãs e custo | Sentinela |

## Escalonamento

```
agente → ALDEBARAN → Gabriel
```

Escala imediatamente quando: risco de segredo exposto, gasto não previsto, envio externo, exclusão de dado, ou duas tentativas falhas na mesma tarefa.
