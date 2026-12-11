# Configuração por agente

O instalador faz tudo. Esta página é para conferir ou fazer na mão.

## Caminho do cofre

Sempre absoluto e com barras normais no Windows:

~~~text
C:/Users/gabri/ObsidianAgentHub/vault
~~~

## Claude Code

Arquivo: `~/.claude.json`

~~~json
{
  "mcpServers": {
    "obsidian_hub": {
      "command": "npx",
      "args": ["-y", "obsidian-mcp@2", "serve", "--vault", "notes=C:/caminho/do/cofre"]
    }
  }
}
~~~

## Codex

Arquivo: `~/.codex/config.toml`

~~~toml
[mcp_servers.obsidian_hub]
command = "npx"
args = ["-y", "obsidian-mcp@2", "serve", "--vault", "notes=C:/caminho/do/cofre"]
~~~

## OpenCode

Arquivo: `~/.config/opencode/opencode.json`

~~~json
{
  "mcp": {
    "servers": {
      "obsidian_hub": {
        "type": "local",
        "command": ["npx", "-y", "obsidian-mcp@2", "serve", "--vault", "notes=C:/caminho/do/cofre"],
        "enabled": true
      }
    }
  }
}
~~~

## Gemini CLI

Arquivo: `~/.gemini/settings.json`

~~~json
{
  "mcpServers": {
    "obsidian_hub": {
      "command": "npx",
      "args": ["-y", "obsidian-mcp@2", "serve", "--vault", "notes=C:/caminho/do/cofre"]
    }
  }
}
~~~

## Cursor

Arquivo: `~/.cursor/mcp.json` (mesmo formato do Claude).

## OpenBot

O OpenBot já fala com o Obsidian pelo servidor MCP próprio. Para usar este cofre, aponte o servidor para a pasta `vault` ou peça ao agente para ler os arquivos direto.

## Testar

~~~bash
npx -y obsidian-mcp@2 doctor --vault notes=C:/caminho/do/cofre
~~~

Depois, em cada agente:

> Liste as notas em 00-Hub e diga o que está aberto no quadro.

Se o agente não vê a ferramenta, reinicie o processo dele. MCP é carregado na inicialização.
