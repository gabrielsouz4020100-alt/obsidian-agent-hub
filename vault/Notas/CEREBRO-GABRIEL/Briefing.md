---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "Briefing.md"
migrado_em: 2026-12-11
---

# BRIEFING — ALDEBARAN OS (organização de agentes + segundo cérebro)

> Gerado em 2026-12-05 pela pipeline `fabrica-de-prompts` (modo automatico).
> Status: aguardando aprovação do Blueprint.

## 1. Kind

Sistema operacional pessoal de agentes: organograma + navegação + segundo cérebro + auto-aperfeiçoamento.

## 2. O que está sendo construído (a "oferta")

Uma camada única que organiza os três runtimes do Gabriel — **Claude Code**, **OpenBot (Chat/ChatGPT)** e **OpenCode** — em uma estrutura com:

- organograma explícito (quem decide, quem executa, quem valida);
- navegação em três interfaces (Obsidian, navegador, terminal/agente);
- segundo cérebro em markdown (vault Obsidian) com memória operacional;
- catálogo vivo de skills, repositórios e bancos de dados;
- loop de auto-aperfeiçoamento operado por um agente **Curador** no OpenBot.

## 3. Quem usa

Gabriel Motta (produção de eventos, Criaatva) — usuário único, três runtimes, uma máquina Windows.

## 4. Ação principal

Abrir um único ponto (`HOME.md` / portal / comando `aldebaran home`) e saber, em segundos, **qual agente faz o quê, qual skill usar, qual repo adotar e onde está o dado** — e ter um agente que mantém isso atualizado.

## 5. Assets existentes (inventário real)

| Ativo | Caminho | Estado |
|---|---|---|
| Vault Obsidian | `CEREBRO GABRIEL/` | quase vazio (só `Bem-vindo.md`), sem plugins |
| Skills OpenCode | `~/.config/opencode/skills` | 24 skills instaladas |
| Skills OpenBot | `~/OpenBot/Shared/skills` | 10 skills (inclui `skill-evolution`, `self-reflection-loop`) |
| Banco de skills | `~/skills-db/catalogo.json` | 221 skills (29 instaladas, 182 ponteiros, 10 disponíveis) |
| Skills Codex | `~/.codex/skills` | 187 entradas |
| Agentes OpenBot | `~/OpenBot/Agents/` | 8 agentes com `AGENTS.md` |
| DBs existentes | `agent-data.db`, `openbot.db`, `state_5.sqlite`, `memories_v2_1.sqlite` | ativos, não documentados |
| Segundo cérebro anterior | `Aldebaran_Local (1)/Hermes_Second_Brain_Local` | app local com dashboard, descontinuado |
| Repos já baixados | `~/OpenBot/Shared/drive_files`, `Shared/refs` | superpowers, ui-ux-pro-max, gsap, motion, remotion, playwright etc. |
| Config runtimes | `~/.config/opencode/opencode.json`, `~/.claude/settings.json`, `~/.codex/config.toml` | funcionando, sem mapa comum |

## 6. Restrições

- PT-BR; tom direto; sem filler.
- Sem Git no PATH → instalação de repo só via `codeload.github.com/.../zip`.
- Windows/PowerShell 5.1; Python 3.11 e Node 26 disponíveis.
- Vault dentro do OneDrive → evitar operações em massa com sync ativo.
- Nenhum segredo (token/chave) no vault.
- Alterações em config de runtime exigem backup + aprovação.
- Auto-aperfeiçoamento **propõe**, nunca aplica sozinho em skill/regra.

## 7. Fontes usadas

- Inventário local (comandos de leitura acima).
- `skills-db/catalogo.json` (221 entradas).
- Busca web de repositórios: basic-memory, ccmanager, self-improving-loop, VoltAgent subagents, ruflo/claude-flow, obsidian second-brain, mem0/letta.

## 8. Critérios de aceite

1. `HOME.md` abre e leva a agentes, skills, repos, bancos e projetos em ≤ 2 cliques.
2. Portal HTML abre offline e busca por skill/repo/agente.
3. `aldebaran home|agente|skill|repo|db|buscar` responde no terminal.
4. Contagem de skills no índice = total do `catalogo.json` (221 no inventário inicial; 307 após incluir `~/.claude/skills` no `build.ps1`).
5. Os três runtimes têm um ponteiro de navegação ("leia HOME.md primeiro").
6. Catálogo de repos com status, licença, custo e forma de instalação.
7. Bancos existentes documentados (path, dono, conteúdo, risco) + 1 índice SQLite novo.
8. Curador com rotina semanal criada, com gate humano e registro em `06-MEMORIA/`.
9. Healthcheck roda e reporta links quebrados / skills órfãs / DBs ausentes.
10. Nenhum segredo exposto; backups dos arquivos de config alterados.
