---
tipo: sistema
atualizado: 2026-12-05
---

# Contratos entre agentes

## Contrato de handoff (JSON)

Todo handoff entre agentes usa este bloco, salvo tarefa trivial:

```json
{
  "job_id": "PREFIXO-000",
  "versao": 1,
  "agente_origem": "claude-code",
  "agente_destino": "verificador",
  "etapa": "execucao",
  "status": "pronto-para-validar",
  "referencia_briefing": "Briefing.md",
  "artefatos": ["caminho/do/arquivo"],
  "pendencias": [],
  "mensagem": "resumo objetivo do que foi feito"
}
```

## Status permitidos

`planejado` · `em-execucao` · `bloqueado` · `pronto-para-validar` · `aprovado` · `rejeitado` · `concluido`

## Regras

1. Handoff sem artefato verificável é inválido.
2. Quem entrega declara o que **não** fez.
3. Quem recebe confirma ou rejeita com motivo.
4. `job_id` é único e rastreável em `06-MEMORIA/HANDOFFS.md`.
5. Handoff bloqueado inclui a pergunta exata que destrava.

## Evidência (gate)

Aceito como prova:

- saída de comando com exit code;
- teste executado (nome + resultado);
- arquivo criado com caminho e trecho relevante;
- print ou captura de tela;
- consulta ao banco com resultado.

Não aceito como prova: "deve funcionar", "provavelmente", "já era esperado".

## Formato de entrega final

```
ENTREGUE: <o que>
EVIDÊNCIA: <comando/teste/arquivo>
PENDENTE: <o que ficou de fora, se houver>
PRÓXIMO: <quem age agora>
```
