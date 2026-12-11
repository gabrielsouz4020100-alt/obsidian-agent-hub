---
tipo: mapa
atualizado: 2026-12-05
dono: gabriel
---

# ALDEBARAN OS — mapa raiz

> Ponto único de entrada do sistema. Se você é um agente, leia esta nota antes de agir.

## Comece aqui

- **Sou humano:** abra o [portal](07-SISTEMA/portal/index.html) (busca instantânea) ou siga o mapa abaixo.
- **Sou agente:** [[NAVEGAR|Protocolo de navegação]] → ficha do meu papel → memória relevante.
- **Vou executar algo:** [[PIPELINE|Pipeline]] + [[CONTRATOS|Contratos]].

## Mapa

| Pasta | O que tem | Entrada |
|---|---|---|
| `00-INBOX` | captura rápida, sem classificação | [[README|Inbox]] |
| `01-AGENTES` | organograma e fichas de papel | [[ORG|Organização]] |
| `02-PROJETOS` | trabalho com início e fim | [[README|Projetos]] |
| `03-AREAS` | responsabilidades contínuas | [[README|Áreas]] |
| `04-RECURSOS` | skills, repos, bancos, ferramentas | [[SKILLS|Skills]] |
| `05-ARQUIVO` | material encerrado | [[README|Arquivo]] |
| `06-MEMORIA` | decisões, aprendizados, erros, handoffs | [[README|Memória]] |
| `07-SISTEMA` | navegação, índice, portal, automação | [[NAVEGAR|Navegar]] |
| `90-TEMPLATES` | modelos de nota | [[README|Templates]] |
| `99-ANEXOS` | imagens e arquivos | [[README|Anexos]] |

## Agentes

| Agente | Papel | Onde roda | Ficha |
|---|---|---|---|
| **ALDEBARAN** | orquestração, briefing, blueprint, gate | OpenCode | [[aldebaran|ficha]] |
| **Claude Code** | engenharia e arquitetura | Claude Code | [[claude-code|ficha]] |
| **OpenBot** | produção, conteúdo, interface | OpenBot | [[openbot|ficha]] |
| **OpenCode** | automação, MCP, multi-model | OpenCode | [[opencode|ficha]] |
| **Curador** | auto-aperfeiçoamento | OpenBot (rotina) | [[curador|ficha]] |
| **Bibliotecário** | skills, repos, bancos | qualquer | [[bibliotecario|ficha]] |
| **Sentinela** | segurança e custo | qualquer | [[sentinela|ficha]] |
| **Verificador** | QA gate | qualquer | [[verificador|ficha]] |

## Status do sistema

| Indicador | Valor |
|---|---|
| Skills indexadas | 307 (119 instaladas · 177 ponteiros · 11 disponíveis) |
| Agentes com ficha | 8 |
| Repositórios catalogados | 12 |
| Bancos mapeados | 6 |
| Fases entregues | F0 · F1 · F2 · F3 · F4 |
| Curador | rotina `0 9 * * 1` (segunda 09:00, America/Sao_Paulo) |

## Navegação rápida

- **Terminal:** `aldebaran home` · `aldebaran buscar <termo>` · `aldebaran skill <termo>` · `aldebaran repo <termo>` · `aldebaran db`
- **Portal:** `07-SISTEMA/portal/index.html` (abre offline)
- **Obsidian:** esta nota + links

## Regras

1. Nada não trivial sem [[PIPELINE|briefing + blueprint aprovados]].
2. Segredo nunca no vault (token, chave, senha).
3. Quem executa não aprova o próprio trabalho — ver [[verificador|Verificador]].
4. Banco existente é somente leitura até prova em contrário.
5. Aprendizado novo vai para [[APRENDIZADOS|APRENDIZADOS]] no mesmo dia.
