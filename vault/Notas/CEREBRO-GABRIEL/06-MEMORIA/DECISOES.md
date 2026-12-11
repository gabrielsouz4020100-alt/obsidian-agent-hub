---
tipo: memoria
atualizado: 2026-12-08
---

# Decisões

Formato ADR curto. Mais recente no topo.

## Modelo

```md
## AAAA-MM-DD — título
- Contexto:
- Decisão:
- Alternativas:
- Consequência:
- Dono:
```

---

## 2026-12-08 — Metodologia consultiva como padrão de projeto
- **Contexto:** execuções anteriores avançavam para implementação antes de alinhar objetivo, critérios de sucesso e requisitos; faltava um contrato metodológico explícito e repetível.
- **Decisão:** adotar como preferência permanente o ciclo de 9 etapas — Diagnóstico → Critérios de sucesso (com Definition of Done) → Requisitos → Arquitetura → Design (alternativas + recomendação) → Prototipagem → Implementação progressiva → Validação → Entrega com aprovação final. Princípio: compreender antes de planejar, planejar antes de executar, testar antes de entregar, validar antes de concluir. Modelo híbrido de trabalho (IA executa o complexo/repetitivo; Gabriel decide, configura e testa). Profundidade proporcional à complexidade.
- **Alternativas:** manter o fluxo atual orientado a briefing/blueprint (rejeitada: cobria o "o quê", não o ciclo de vida do projeto); metodologia rígida e completa em toda tarefa (rejeitada: burocracia em tarefas simples).
- **Consequência:** toda nova tarefa não trivial começa por perguntas e termina em validação; mais rodadas de alinhamento, menos retrabalho. Convive com a Regra zero (seção 1) e com o Contrato pós-briefing (seção 2.1 do `AGENTS.md`).
- **Dono:** Gabriel (pedido explícito em 2026-12-08; gravado em `~/.config/opencode/AGENTS.md`, seção 2).

## 2026-12-05 — Catálogo passou a varrer `~/.claude/skills`
- **Contexto:** o catálogo tinha 233 skills, mas 74 instaladas em `~/.claude/skills` ficavam fora do índice (docx, pdf, xlsx, pptx, animate, apple-design, claude-api etc.), então o portal e o `SKILLS.md` mentiam sobre o acervo.
- **Decisão:** adicionar `~/.claude/skills` como fonte `claude-global` (status `instalada`) no `~/skills-db/build.ps1`, posicionada depois de `opencode-global` e `agents-compat` para não reatribuir skills já catalogadas.
- **Alternativas:** copiar as pastas para `~/.config/opencode/skills` (rejeitada: cria duas cópias que divergem); manter catálogo parcial (rejeitada: índice sem valor).
- **Consequência:** catálogo com 307 skills (119 instaladas · 177 ponteiros · 11 disponíveis), sem duplicatas; nenhuma skill foi copiada ou movida.
- **Dono:** Gabriel (aprovado em 2026-12-05).

## 2026-12-05 — ALDEBARAN OS: organização, navegação e segundo cérebro
- **Contexto:** três runtimes (Claude Code, OpenBot, OpenCode) com memória dispersa, 221 skills no inventário inicial (307 após incluir `~/.claude/skills`) e bancos não documentados.
- **Decisão:** vault `CEREBRO GABRIEL` como cérebro canônico; índice SQLite + JSON; navegação por Obsidian, portal e CLI; auto-aperfeiçoamento com gate humano.
- **Alternativas:** manter cada runtime isolado; adotar app dedicado (Hermes) de novo; usar só o catálogo de skills.
- **Consequência:** uma fonte de verdade, custo de manutenção semanal, necessidade de disciplina de memória.
- **Dono:** Gabriel (aprovado em 2026-12-05).
