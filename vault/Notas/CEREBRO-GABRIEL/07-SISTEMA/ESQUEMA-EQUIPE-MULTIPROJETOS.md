---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "07-SISTEMA/ESQUEMA-EQUIPE-MULTIPROJETOS.md"
migrado_em: 2026-12-11
---

# Esquema de equipe multi-projetos — Maestri (aprovado 10/12/2026)

> Estrutura reutilizável para todos os projetos. Maestro único: **OpenCode**.
> Gerentes: Claude Code (esquadrão Haiku) e Codex (esquadrão Luna). Senhorio técnico: Antigravity.
> Arquivista: agente gratuito sob demanda (coleta/organização ao fim de cada trabalho).

## 1. Hierarquia e comunicação
- OpenCode (maestro) delega, aprova, monitora limites de contexto/uso e fala com o Gabriel.
- Gerentes quebram tarefas em subtarefas de escopo fechado e delegam (ask-back obrigatório).
- Workers executam só o escopo recebido; um arquivo = um único escritor por vez.
- Falha/travamento de qualquer terminal → reportar ao maestro com erro exato; maestro pede ajuda ao Gabriel.
- Push, login, tokens e ações externas: só com aprovação do Gabriel relayada pelo maestro.

## 2. Estrutura de arquivos por projeto
```
<projeto>/
  00-contexto/      briefing, objetivos, restrições, critérios de aceite e Definition of Done
  01-decisoes/      log datado de decisões + aprovações (espelho da nota Maestri do projeto)
  02-trabalho/
    claude/         outputs do Claude Code
    haiku-1..3/     outputs dos Haikus
    codex/          outputs do Codex
    luna-1..3/      outputs dos Lunas
    antigravity/    outputs do Antigravity
  03-build/         artefatos finais, binários, hashes (SHA-256) e evidências de assinatura
  04-validacao/     checklists executados, logs de teste, resultados por etapa
  99-arquivo/       INDICE.md do Arquivista ao encerrar + snapshots finais
```
- Nomes: `AAAAMMDD-<projeto>-<agente>-<tarefa>.md|log|txt` (datas em America/Sao_Paulo).
- Artefato final nunca fica só dentro de pasta de agente: promover para `03-build/` com hash registrado.

## 3. Contexto (o que cada agente lê, nesta ordem)
1. Nota Maestri do projeto (decisões vigentes) — sempre.
2. `00-contexto/` do projeto.
3. Sua própria nota de registro (`Agente <nome> - Registro`) — papel, limites e-coleta de contexto/uso.
4. `01-decisoes/` apenas quando o maestro mandar revalidar histórico.
Workers (Haiku/Luna) recebem contexto mínimo por delegação: arquivo exato + instrução curta + formato de saída.

## 4. Regra permanente — Obsidian (vault CEREBRO GABRIEL)
- Toda decisão relevante, aprovação, erro confirmado e aprendizado vai para o vault **no mesmo dia**:
  - `06-MEMORIA/DECISOES.md` — entrada datada: data, projeto, decisão, quem aprovou, onde está o artefato.
  - `06-MEMORIA/APRENDIZADOS.md` — erros, causas e lições reutilizáveis.
- Append pequeno é permitido; operação em massa no OneDrive exige avisar o maestro (pausar sync/fechar Obsidian conforme regra global).
- Segredos (tokens, chaves, senhas) nunca no vault, nunca no chat, nunca em log.

## 5. Rotina do Arquivista (fim de cada trabalho, gatilho do maestro)
1. Lê notas Maestri do projeto + relatórios dos gerentes.
2. Organiza arquivos na estrutura acima (move/copia somente dentro do projeto; nada apaga sem aprovação).
3. Grava DECISOES.md e APRENDIZADOS.md no vault (append datado).
4. Monta/atualiza `99-arquivo/INDICE.md` (mapa de arquivos + artefatos + hashes).
5. Verifica relendo os trechos gravados.
6. Reporta ao maestro com paths e resumo. Modelo gratuito/fraco por desenho: só organiza e coleta, nunca decide nem edita código.

## 6. Monitoramento de limites
- Maestro checa contexto/uso dos gerentes e workers a cada delegação relevante (campos nas notas de registro).
- Worker sem resposta: gerente cobra 1x e escala; terminal falho: maestro solicita ajuda ao Gabriel com o erro exato.
