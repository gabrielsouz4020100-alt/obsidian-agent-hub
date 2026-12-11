# Arquitetura

## Camadas

```mermaid
flowchart TB
  subgraph Agentes
    CL[Claude Code]
    CO[Codex]
    GE[Gemini]
    OP[OpenCode]
    CU[Cursor]
  end
  subgraph Ponte
    MCP[obsidian-mcp v2<br/>stdio, sem rede]
  end
  subgraph Cofre
    HUB[00-Hub]
    AG[Agentes]
    NOTES[Notas e Decisoes]
  end
  CL --> MCP
  CO --> MCP
  GE --> MCP
  OP --> MCP
  CU --> MCP
  MCP --> HUB
  MCP --> AG
  MCP --> NOTES
  Cofre -. git .-> GH[(GitHub)]
```

## Por que MCP de arquivo e não plugin do Obsidian

O plugin Local REST API exige o Obsidian aberto e uma chave. O `obsidian-mcp` lê os arquivos direto, então o agente funciona com o Obsidian fechado, em servidor ou em sessão longa. O custo é que ele só enxerga a pasta autorizada em `--vault`, o que também é uma proteção.

## Por que Markdown e Git

- Markdown é legível por humano e por máquina.
- Git dá histórico, reversão e sincronização entre máquinas.
- Nenhum banco para corromper: o índice é sempre a pasta.

## Concorrência

Dois agentes podem escrever no mesmo arquivo. O protocolo reduz o risco com três regras: assumir a tarefa no quadro, uma nota por assunto e log append-only. O servidor MCP também devolve `etag` e recusa gravação sobre versão que mudou, quando o cliente usa `if_match`.

## Limites

- O protocolo é combinado, não bloqueio de sistema. Agente mal comportado pode ignorar.
- Não há autenticação entre agentes. O isolamento é o cofre ser local.
- Sincronização entre máquinas é responsabilidade do Git (ou do OneDrive, se preferir).
