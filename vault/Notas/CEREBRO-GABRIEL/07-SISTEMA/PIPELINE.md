---
tipo: sistema
atualizado: 2026-12-05
---

# Pipeline canônico

```
BRIEFING
  → 1. FÁBRICA DE PROMPTS   refino + Briefing.md
  → 2. BLUEPRINT            escopo, arquitetura, riscos, critérios
  → 3. SKILL ROUTER         seleciona skills do catálogo
  → 4. EXECUÇÃO             paralela quando independente
  → 5. GATE DE QUALIDADE    verificação real, com evidência
  → 6. ENTREGA + MEMÓRIA    decisão e aprendizado registrados
```

## O que cada etapa exige

| Etapa | Artefato | Critério de saída |
|---|---|---|
| Briefing | `Briefing.md` na raiz | kind, oferta, público, ação, assets, restrições, aceite |
| Blueprint | seção no chat ou `07-SISTEMA/blueprints/` | arquivos afetados, passos, riscos, validação |
| Router | lista de skills escolhidas | toda skill existe no catálogo |
| Execução | arquivos/artefatos | mudanças pequenas e reversíveis |
| Gate | evidência (comando, teste, print) | critério de aceite atendido |
| Memória | nota em `06-MEMORIA/` | decisão ou aprendizado escrito |

## Aprovação

- **Sem aprovação:** ler, buscar, diagnosticar, catalogar.
- **Com aprovação:** criar/editar/mover/excluir arquivo, instalar dependência, mudar config, commitar, enviar mensagem, gastar.

## Blueprint mínimo

1. Objetivo em uma frase.
2. Arquivos afetados.
3. Passos ordenados.
4. Riscos e mitigação.
5. Como validar.

## Regra de parada

Duas tentativas falhas na mesma tarefa → parar, registrar em [[ERROS|ERROS]] e escalar para Gabriel. Não repetir comando idêntico esperando resultado diferente.
