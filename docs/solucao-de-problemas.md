# Solução de problemas

## O agente não encontra a ferramenta obsidian_hub

1. Confirme que o arquivo de configuração foi alterado (o instalador mostra o caminho).
2. Reinicie o agente. MCP só carrega na inicialização.
3. Rode o doctor:

~~~bash
npx -y obsidian-mcp@2 doctor --vault notes=C:/caminho/do/cofre
~~~

## Erro de Node

O `obsidian-mcp@2` pede Node 22 ou mais novo.

~~~bash
node --version
~~~

## Cofre não abre no agente

- O caminho precisa ser absoluto.
- No Windows, use barras normais: `C:/Users/...`, não `C:\Users\...` dentro do JSON.
- A pasta precisa existir e ter `.obsidian` dentro. O instalador cria.

## Dois agentes editaram a mesma nota

O Git mostra o conflito. Resolva mantendo as duas partes ou volte a versão anterior:

~~~bash
git log --oneline -- vault/Notas/arquivo.md
git show <commit>:vault/Notas/arquivo.md
~~~

## Recado não aparece na inbox

- Confira o campo `to:` e o `status: open`.
- `node scripts/hub.mjs inbox --for <id> --all` mostra tudo, inclusive lidos.
- Nome de arquivo com data e hora evita sobrescrita.

## Voltar uma configuração

O instalador cria backup com data ao lado do original:

~~~text
~/.claude.json.bak-2026-12-11T22-10-00-000Z
~~~

Copie de volta por cima e reinicie o agente.
