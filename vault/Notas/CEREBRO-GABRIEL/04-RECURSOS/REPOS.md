---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "04-RECURSOS/REPOS.md"
migrado_em: 2026-12-11
---

# Repositórios — catálogo

> Gerado por `indexar.py` em 2026-12-05 22:57. Edite `07-SISTEMA/dados/repos.json`.

| Repositório | Papel | Status | Fase | Instalação |
|---|---|---|---|---|
| [basicmachines-co/basic-memory](https://github.com/basicmachines-co/basic-memory) | Memória MCP em markdown com grafo e índice SQLite/Postgres | candidato | F5 | `uvx basic-memory / pip` |
| [kbwo/ccmanager](https://github.com/kbwo/ccmanager) | Gerenciador de sessões de Claude Code, Codex, OpenCode e outros | candidato | F3 | `npm install -g ccmanager` |
| [DYNO-SOFT/self-improving-loop](https://github.com/DYNO-SOFT/self-improving-loop) | Modelo de loop: verificar, memorizar, promover padrão, detectar degradação | referencia | F4 | `zip → skill` |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | Biblioteca de papéis e subagentes especializados | candidato | F5 | `zip → selecionar papéis` |
| [obra/superpowers](https://github.com/obra/superpowers) | Pacote de skills de processo (planejamento, revisão, depuração) | local | F5 | `já baixado em OpenBot/Shared/drive_files` |
| [MarkusPfundstein/mcp-obsidian](https://github.com/MarkusPfundstein/mcp-obsidian) | MCP para ler e escrever no vault via REST API do Obsidian | candidato | F3 | `uvx mcp-obsidian (requer plugin Local REST API)` |
| [ruvnet/ruflo (ex claude-flow)](https://github.com/ruvnet/ruflo) | Orquestração de enxame de agentes com memória compartilhada | avaliar | F6 | `npx ruflo@latest` |
| [faith-ogun/second-brain](https://github.com/faith-ogun/second-brain) | Referência de vault markdown para agente ler e escrever | referencia | F0 | `leitura` |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | Camada de memória de fatos com recall semântico | avaliar | F6 | `pip install mem0ai` |
| [letta-ai/letta](https://github.com/letta-ai/letta) | Runtime de agente com memória de longo prazo | avaliar | F6 | `docker` |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Índice de comandos, hooks e fluxos para Claude Code | referencia | F2 | `leitura` |
| [disler/claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery) | Hooks para captura automática de eventos e memória | candidato | F4 | `zip → hooks` |

## Regras de adoção

1. Conferir licença e origem antes de instalar.
2. Sem Git no PATH: baixar zip em `https://codeload.github.com/<owner>/<repo>/zip/refs/heads/main`.
3. Instalar em `~/OpenBot/Shared/refs` e copiar só o que for usado.
4. Registrar aqui e rodar `aldebaran indexar`.
