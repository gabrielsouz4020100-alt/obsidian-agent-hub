---
tipo: sistema
atualizado: 2026-12-05
---

# Auto-aperfeiçoamento

## Princípio

O sistema aprende com a própria execução, mas **nunca se altera sozinho**. Toda mudança em skill ou regra passa por proposta, evidência e aprovação humana.

## Ciclo (semanal, segunda 09:00)

```
1 COLETAR       logs OpenCode, quality/rubrica OpenBot, ERROS.md, feedback do Gabriel
2 DIAGNOSTICAR  falha recorrente · instrução ambígua · link morto · skill órfã · custo alto
3 PROPOR        diff mínimo + justificativa + risco + como medir
4 APROVAR       Gabriel aprova ou rejeita (gate humano)
5 APLICAR       backup → patch → medir → rollback se piorar
6 REGISTRAR     APRENDIZADOS.md + aldebaran.db + reindexar
```

## Guardrails

- Máximo **3 propostas** por ciclo.
- Só **diff mínimo** — nunca reescrever a skill inteira.
- **Backup** com timestamp antes de qualquer patch.
- **Rollback** obrigatório se a métrica piorar.
- Segredo, credencial e dado pessoal nunca entram em skill ou memória.
- Duas falhas no mesmo ciclo → parar e reportar.
- O Curador **não aplica** — apenas propõe. Aplicação é ato aprovado.

## O que conta como sinal

| Sinal | Fonte |
|---|---|
| Erro repetido | `06-MEMORIA/ERROS.md` |
| Skill que exigiu correção do usuário | histórico de sessão |
| Link quebrado / skill órfã | healthcheck |
| Custo ou contexto alto | `context-budget-manager` |
| Avaliação baixa | `OpenBot/Shared/quality/` |

## O que é promovido

| Aprendizado | Vira |
|---|---|
| Regra que se repete 2–3 vezes | linha em `AGENTS.md` / `CLAUDE.md` do runtime |
| Procedimento estável | seção de skill existente |
| Procedimento novo e reutilizável | skill nova em `~/.config/opencode/skills/` |
| Preferência do Gabriel | `06-MEMORIA/` + memória global |

## Arquivos do ciclo

| Arquivo | Papel |
|---|---|
| `07-SISTEMA/scripts/curador.ps1` | coleta e gera a proposta |
| `06-MEMORIA/curador/proposta-AAAA-MM-DD.md` | proposta do ciclo |
| `06-MEMORIA/curador/fila.json` | propostas aguardando aprovação |
| `06-MEMORIA/APRENDIZADOS.md` | conhecimento promovido |
| `07-SISTEMA/relatorios/health-AAAA-MM-DD.md` | saúde do sistema |

## Métricas de sucesso

- Links quebrados: 0.
- Skills instaladas sem ficha/descrição: 0.
- Erros repetidos no mesmo mês: queda.
- Propostas aplicadas com rollback: < 20%.
- Tempo do Gabriel para achar algo: ≤ 30 s.

## Como aprovar uma proposta

1. Abra a proposta do dia.
2. Leia o diff e o risco.
3. Responda `aprovado`, `rejeitado` ou `ajustar: <instrução>`.
4. O agente aplica com backup e registra o resultado.

## Automação ativa

| Item | Valor |
|---|---|
| Nome | `ALDEBARAN — Curador semanal` |
| ID | `aut_2490660ed001R6yjGJ2t2Jvg2h` |
| Gatilho | cron `0 9 * * 1` (segunda, 09:00) |
| Fuso | `America/Sao_Paulo` |
| Ação | executa `07-SISTEMA/scripts/curador.ps1` |
| Saída | `06-MEMORIA/curador/proposta-AAAA-MM-DD.md` + `fila.json` |

O script **só coleta e escreve a proposta**. A análise e o diff são preenchidos pelo agente Curador (OpenBot ou OpenCode). Nada é aplicado automaticamente.

Base metodológica: `self-reflection-loop` + `skill-evolution` (OpenBot Shared) + modelo do repositório `DYNO-SOFT/self-improving-loop`.
