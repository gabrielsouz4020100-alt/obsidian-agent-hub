---
tipo: sistema
atualizado: 2026-12-05
---

# Protocolo de navegação

## Para humanos

1. Abra [[HOME|HOME]].
2. Quer busca livre? Abra `07-SISTEMA/portal/index.html` no navegador.
3. Quer terminal? `aldebaran <comando>` (ver abaixo).
4. Quer um agente? Abra a ficha em `01-AGENTES/` e copie o bloco "como acionar".

## Para agentes (obrigatório)

Antes de executar qualquer tarefa não trivial:

1. Leia [[HOME|HOME]] — mapa geral.
2. Leia [[ORG|ORG]] — quem decide o quê.
3. Leia a ficha do seu papel em `01-AGENTES/`.
4. Consulte [[DECISOES|DECISOES]] e [[APRENDIZADOS|APRENDIZADOS]].
5. Se for mexer em skill/repo/banco, consulte [[SKILLS|SKILLS]], [[REPOS|REPOS]] e [[BANCOS|BANCOS]].
6. Registre o resultado em `06-MEMORIA/` (decisão, aprendizado ou erro).

Regra de ouro: **não invente caminho, skill ou banco**. Se não está no índice, diga que não está.

## Comandos

| Comando | O que faz |
|---|---|
| `aldebaran home` | mostra o caminho do cérebro e abre o HOME |
| `aldebaran portal` | abre o portal no navegador |
| `aldebaran agente <nome>` | mostra a ficha do agente |
| `aldebaran skill <termo>` | busca skill por nome, categoria ou descrição |
| `aldebaran repo <termo>` | busca repositório |
| `aldebaran db` | lista bancos mapeados |
| `aldebaran projeto <termo>` | busca projeto |
| `aldebaran buscar <termo>` | busca em tudo |
| `aldebaran abrir <atalho>` | abre pasta/arquivo (home, skills, repos, db, portal, openbot, claude, opencode) |
| `aldebaran indexar` | reconstrói `index.json`, `aldebaran.db` e o portal |
| `aldebaran health` | roda o healthcheck |
| `aldebaran curador` | roda o ciclo do Curador agora |

Atalhos aceitos: `home`, `skills`, `repos`, `db`, `portal`, `memoria`, `projetos`.

## Convenções

- **Nome de nota:** `kebab-case.md`, sem acento.
- **Frontmatter mínimo:** `tipo`, `atualizado`, `dono` (quando aplicável).
- **Link interno:** wikilink ``nota` (exemplo)`.
- **Projeto:** uma nota por projeto em `02-PROJETOS/`, status no topo.
- **Decisão:** uma nota por decisão em `06-MEMORIA/DECISOES/` (ADR curto).
- **Skill/repo/banco:** dado estruturado em `07-SISTEMA/dados/*.json`; o markdown é gerado.

## Como adicionar algo

| Quero adicionar | Onde editar | Depois |
|---|---|---|
| Skill nova | instalar no runtime + `dados/agentes.json`? não — rodar `indexar` | `aldebaran indexar` |
| Repositório | `07-SISTEMA/dados/repos.json` | `aldebaran indexar` |
| Banco | `07-SISTEMA/dados/bancos.json` | `aldebaran indexar` |
| Projeto | `07-SISTEMA/dados/projetos.json` + nota em `02-PROJETOS/` | `aldebaran indexar` |
| Agente | `07-SISTEMA/dados/agentes.json` + ficha em `01-AGENTES/` | `aldebaran indexar` |
| Aprendizado | `06-MEMORIA/APRENDIZADOS.md` | — |

## Estrutura de pastas (por que existe)

| Pasta | Critério de entrada | Critério de saída |
|---|---|---|
| `00-INBOX` | chegou e não foi classificado | virou projeto, área, recurso ou arquivo |
| `01-AGENTES` | papel permanente | papel extinto |
| `02-PROJETOS` | tem prazo e resultado | concluído → `05-ARQUIVO` |
| `03-AREAS` | responsabilidade contínua | responsabilidade encerrada |
| `04-RECURSOS` | referência reutilizável | obsoleto → `05-ARQUIVO` |
| `06-MEMORIA` | decisão, erro ou aprendizado | nunca sai (histórico) |
| `07-SISTEMA` | infraestrutura do cérebro | — |
