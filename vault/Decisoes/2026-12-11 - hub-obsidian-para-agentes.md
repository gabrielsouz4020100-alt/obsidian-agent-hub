# Hub Obsidian para agentes

- **Data:** 2026-12-11
- **Quem decidiu:** Gabriel Motta (pedido) e OpenBot (execução)
- **Estado:** aceita

## Contexto

Vários agentes trabalham na mesma máquina, mas cada um esquece a conversa quando a sessão acaba. Não havia memória comum nem forma de um deixar recado para o outro.

## Decisão

Um cofre Obsidian versionado no Git, com protocolo em `00-Hub/` e um servidor MCP de arquivo (`obsidian-mcp@2`) compartilhado por Claude Code, Codex, OpenCode e Gemini.

## Consequências

- A memória passa a ser Markdown, legível e versionado.
- Os agentes funcionam com o Obsidian fechado.
- O cofre precisa de disciplina: assumir tarefa no quadro e registrar no log.
- Sincronização entre máquinas fica por conta do Git.
