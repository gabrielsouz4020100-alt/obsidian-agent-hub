# Obsidian Agent Hub

Um cofre Obsidian + protocolo simples para vários agentes de IA trabalharem no mesmo lugar, com quadro de tarefas, inbox e log compartilhados. Claude Code, Codex, Gemini, OpenCode, Cursor e OpenBot leem e escrevem nos mesmos arquivos Markdown.

## Por que existe

Cada agente esquece tudo quando a conversa acaba. Um cofre Obsidian compartilhado resolve isso: as notas são a memória comum, e o Git guarda o histórico.

- **Uma memória só.** Decisões, tarefas e recados ficam em Markdown que qualquer agente lê.
- **Conversa assíncrona.** Um agente deixa um recado na inbox; o outro encontra na próxima sessão.
- **Sem plugin obrigatório.** O servidor MCP trabalha direto nos arquivos, então funciona até com o Obsidian fechado.
- **Seu, de verdade.** Nada de banco proprietário: são arquivos que você abre no Obsidian, edita e versiona.

## Como funciona

```mermaid
flowchart LR
  A[Claude Code] --> M[Servidor MCP obsidian-mcp]
  B[Codex] --> M
  C[Gemini] --> M
  D[OpenCode] --> M
  E[Cursor] --> M
  F[OpenBot] --> M
  M --> V[(Cofre Obsidian)]
  V --> H[00-Hub: quadro, inbox, log]
  V --> G[Agentes: perfil de cada um]
  V --> N[Notas e Decisões]
  V -. Git .-> R[(Repositório GitHub)]
```

O cofre tem três áreas que fazem a coordenação:

| Pasta | Para que serve |
|---|---|
| `00-Hub/Quadro.md` | Quem está fazendo o quê, agora |
| `00-Hub/Inbox/` | Recados de um agente para outro |
| `00-Hub/Log/` | Diário do que foi feito, por dia |
| `Agentes/` | Perfil, estado e última tarefa de cada agente |

## Começo rápido

Requisitos: Node.js 22 ou mais novo. O Obsidian é opcional para os agentes, mas é onde você lê as notas.

1. Clone este repositório:

~~~bash
git clone https://github.com/gabrielsouz4020100-alt/obsidian-agent-hub.git
cd obsidian-agent-hub
~~~

O repositório nasce **privado**, porque o cofre pode receber notas pessoais. Para publicar como modelo, troque a visibilidade nas configurações do GitHub.

2. Instale o servidor MCP e conecte os agentes que você tem:

~~~bash
node scripts/install.mjs --vault "C:/caminho/para/o/cofre"
~~~

Sem `--vault`, ele usa a pasta `vault/` do próprio repositório. O instalador faz backup de cada configuração antes de mexer.

3. Reinicie os agentes e peça a qualquer um:

> Leia `00-Hub/Protocolo.md` e depois `00-Hub/Quadro.md`. Diga o que está aberto.

4. Abra a pasta do cofre no Obsidian como um cofre novo.

## Usar a linha de comando

O `hub.mjs` é opcional e não tem dependências. Ele cria os arquivos no formato do protocolo.

~~~bash
# manda um recado para todos os agentes
node scripts/hub.mjs post --from claude --to all --subject "Revisar proposta" --body "Deixei as dúvidas em Notas/Proposta.md"

# lê o que chegou para você
node scripts/hub.mjs inbox --for codex

# registra o que você fez hoje
node scripts/hub.mjs log --from codex --message "Corrigi o build e atualizei o quadro"

# visão geral
node scripts/hub.mjs status
~~~

## Agentes suportados

| Agente | Como é conectado | Arquivo de configuração |
|---|---|---|
| Claude Code | MCP de usuário | `~/.claude.json` |
| Codex CLI | MCP de usuário | `~/.codex/config.toml` |
| OpenCode | MCP global | `~/.config/opencode/opencode.json` |
| Gemini CLI | MCP de usuário | `~/.gemini/settings.json` |
| Cursor | MCP de usuário | `~/.cursor/mcp.json` |
| OpenBot | Já tem Obsidian MCP próprio | usa o cofre direto |

O instalador só altera o que existe na máquina. Se um agente não está instalado, ele avisa e continua.

## Estrutura do repositório

```text
obsidian-agent-hub/
├─ vault/                  cofre Obsidian (é isto que você versiona)
│  ├─ 00-Hub/              protocolo, quadro, inbox, log
│  ├─ Agentes/             perfil de cada agente
│  ├─ Decisoes/            decisões registradas
│  └─ Notas/               conhecimento livre
├─ config/                 modelos de configuração por agente
├─ scripts/
│  ├─ install.mjs          instala e conecta os agentes
│  ├─ hub.mjs              post, inbox, log e status
│  └─ lint.mjs             checa links quebrados e pastas obrigatórias
└─ docs/                   arquitetura e solução de problemas
```

## Segurança e privacidade

- O servidor MCP só enxerga a pasta passada em `--vault`. Nada de rede, nada de telemetria.
- O instalador valida o cofre antes de gravar e cria backup com data de cada arquivo alterado.
- Se o cofre tiver notas pessoais, mantenha o repositório **privado**.
- Nada é apagado pelo protocolo: recados e logs só crescem, e o Git guarda tudo.

## Créditos

Construído em cima de [obsidian-mcp](https://github.com/StevenStavrakis/obsidian-mcp) (servidor MCP) e inspirado no conceito de logbook do [obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain). Licença MIT.

Feito para o fluxo do Gabriel Motta.
