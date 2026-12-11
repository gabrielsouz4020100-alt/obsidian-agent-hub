# Regras para todos os agentes

Este arquivo vale para qualquer agente que abrir este cofre: Claude Code, Codex, Gemini, OpenCode, Cursor, OpenBot ou outro.

## Antes de trabalhar

1. Leia `00-Hub/Protocolo.md`.
2. Leia `00-Hub/Quadro.md` para ver o que já está em andamento.
3. Leia o seu perfil em `Agentes/<seu-id>.md`.
4. Leia os recados abertos para você: `node scripts/hub.mjs inbox --for <seu-id>`.

## Durante o trabalho

- Assuma uma tarefa do quadro escrevendo seu nome na linha, antes de começar.
- Deixe recados curtos e objetivos na inbox quando depender de outro agente.
- Não edite o perfil de outro agente nem apague nota de outro.
- Uma nota por assunto. Se já existe uma nota do tema, atualize em vez de criar outra.
- Nada de segredo, token ou senha em nota. O cofre é versionado.

## Ao terminar

1. Registre o resultado: `node scripts/hub.mjs log --from <seu-id> --message "<o que mudou>"`.
2. Atualize `Agentes/<seu-id>.md` com a última tarefa e o estado.
3. Marque a tarefa no quadro como concluída.
4. Se tomou uma decisão que afeta os outros, crie uma nota em `Decisoes/`.

## Formato de recado

Todo arquivo em `00-Hub/Inbox/` começa com este cabeçalho:

~~~yaml
---
from: claude
to: codex
subject: Revisar contrato
created: 2026-12-11T22:10:00-03:00
status: open
---
Texto do recado.
~~~

`to: all` vale para todos. Quem leu muda `status` para `acked` ou usa `node scripts/hub.mjs ack <arquivo>`.
