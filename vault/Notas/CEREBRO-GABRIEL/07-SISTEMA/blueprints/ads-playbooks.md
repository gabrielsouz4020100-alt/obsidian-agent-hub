---
tipo: blueprint
projeto: ads-playbooks
status: aprovado
atualizado: 2026-12-06
---

# Blueprint — Ads Playbooks: Operação de Tráfego Pago Repetível

## Objetivo em uma frase
Transformar os 30+ playbooks do Cristian Lourenço em 6 skills executáveis no ALDEBARAN OS que cobrem o ciclo completo: pesquisa → validação → criação → lançamento → diagnóstico → escala de campanhas low ticket no Meta Ads.

---

## 1. Skills a criar/estender (Skill Router)

| Skill | Origem | Ação |
|---|---|---|
| `meta-ads-operate` | Nova (base: `meta-ads-analyze` + playbooks A1, A2, A3, A6) | Orquestra ciclo 1-1-1: cria campanha, monitora, diagnostica por métrica, escala |
| `ads-creative-batch` | Nova (base: `ad-creative` skill + `carousel-generator` + `ai-video-storyboard`) | Gera 50 variações de criativo (imagem + vídeo) a partir do vencedor |
| `pixel-capi-setup` | Nova (base: playbook A4 + `conversion-tracking` skill) | Configura VPS + webhook Cakto → servidor → CAPI com deduplicação |
| `low-ticket-validate` | Existente (catalogada) | Checklist 1-1-1 com orçamento, métricas de corte, cenários |
| `ads-library-research` | Nova (base: playbook B1) | Roteiro semanal "achar produto escalado em 10 min" na Biblioteca de Anúncios |
| `whatsapp-lead-automation` | Existente (catalogada) | Captura lead no WhatsApp + devolve evento ao CAPI (playbook A5) |

---

## 2. Arquivos afetados (por skill)

### `meta-ads-operate`
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/meta-ads-operate/
├── SKILL.md
├── references/
│   ├── low-ticket-111.md           # playbook A1 consolidado
│   ├── diagnostic-by-metric.md     # playbook A2 (regras de corte)
│   ├── creative-test.md            # playbook A3 (50 variações, kill/keep/scale)
│   ├── black-friday-prep.md        # playbook A6 (4 pilares)
│   └── meta-ads-cli.md             # wrapper do meta-ads.js
├── scripts/
│   ├── create-campaign-111.js      # cria 1 camp/1 conj/1 anúncio R$ 10/dia
│   ├── diagnose-metrics.js         # lê insights → aponta ação prioritária
│   ├── scale-budget.js             # sobe verba mantendo CPA, rollback à meia-noite
│   └── batch-creative-dispatch.js  # despacha 50 variações para ads-creative-batch
└── tests/
    └── meta-ads-operate.test.js
```

### `ads-creative-batch`
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/ads-creative-batch/
├── SKILL.md
├── references/
│   ├── static-ad-templates.md      # do ad-creative skill (S-tier templates)
│   ├── hook-system.md              # do ad-creative skill
│   ├── meta-creative-formats.md    # do ad-creative skill (taxonomia 51 formatos)
│   ├── imessage-video-ads.md       # do ad-creative skill
│   ├── motion-video-ads.md         # do ad-creative skill
│   └── carousel-factory-integration.md
├── scripts/
│   ├── generate-50-variations.js   # usa carousel-generator + templates S/A
│   ├── generate-video-storyboards.js # usa ai-video-storyboard skill
│   └── export-creative-review.js   # gera creative-review-page.html para aprovação
├── templates/
│   └── creative-review-template.html # do ad-creative skill assets/
└── tests/
    └── ads-creative-batch.test.js
```

### `pixel-capi-setup`
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/pixel-capi-setup/
├── SKILL.md
├── references/
│   ├── server-side-capi.md         # playbook A4 + conversion-tracking skill
│   ├── vps-setup.md                # VPS R$ 29,90, Node.js, webhook endpoint
│   ├── cakto-webhook.md            # payload Cakto → normalização → CAPI
│   ├── event-deduplication.md      # event_id único, idempotência
│   └── utm-whatsapp-tracking.md    # playbook A5 (UTMs + Uazapi)
├── scripts/
│   ├── setup-vps.sh                # provisiona VPS + dependências
│   ├── deploy-webhook.js           # Express server: /webhook/cakto → CAPI
│   ├── test-capi.js                # envia Purchase teste com event_id
│   └── verify-events.js            # consulta Events Manager via API
└── tests/
    └── pixel-capi-setup.test.js
```

### `ads-library-research`
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/ads-library-research/
├── SKILL.md
├── references/
│   ├── find-scaled-product.md      # playbook B1 (10 min method)
│   ├── ad-library-filters.md       # Brasil, palavras-chave, contagem versões
│   └── longevity-check.md          # há quanto tempo no ar
├── scripts/
│   ├── search-library.js           # automação via Playwright/MCP
│   ├── score-advertisers.js        # conta versões, filtra longevidade
│   └── export-research.md          # template de relatório semanal
└── tests/
    └── ads-library-research.test.js
```

### `low-ticket-validate` (já catalogada — estender)
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/low-ticket-validate/
├── SKILL.md                        # atualizar com playbook A1 completo
├── references/
│   └── launch-checklist.md         # orçamento, métricas corte, cenários
└── scripts/
    └── validate-low-ticket.js      # executa checklist, retorna go/no-go
```

### `whatsapp-lead-automation` (já catalogada — estender)
```
OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/.claude/skills/whatsapp-lead-automation/
├── SKILL.md                        # adicionar devolução CAPI (playbook A5)
├── references/
│   ├── meta-form-qualification.md  # formulário nativo Meta → qualifica
│   ├── capi-lead-event.md          # devolve Lead/Qualified_Lead ao CAPI
│   └── uazapi-integration.md       # notificações WhatsApp → webhook
└── scripts/
    └── sync-whatsapp-capi.js       # ponte WhatsApp → CAPI
```

---

## 3. Passos ordenados (Execução)

### Fase 1: Fundação (skills base + integração carousel-factory)
1. **Criar `meta-ads-operate`** — SKILL.md + references (A1, A2, A3, A6) + scripts create/diagnose/scale
2. **Criar `ads-creative-batch`** — SKILL.md + integração com `carousel-generator` (já pronto) + templates S/A do ad-creative
3. **Testar integração** — `meta-ads-operate` despacha batch → `ads-creative-batch` gera 50 variações → exporta creative-review-page.html

### Fase 2: Rastreamento (pixel/CAPI + WhatsApp)
4. **Criar `pixel-capi-setup`** — VPS setup + webhook Cakto → CAPI + deduplicação
5. **Estender `whatsapp-lead-automation`** — formulário Meta nativo → qualifica → devolve Lead ao CAPI
6. **Teste ponta-a-ponta** — venda no Cakto → webhook → CAPI Purchase confirmado no Events Manager

### Fase 3: Pesquisa + Validação (ciclo completo)
7. **Criar `ads-library-research`** — automação busca + scoring + relatório semanal
8. **Estender `low-ticket-validate`** — checklist 1-1-1 com métricas de corte reais
9. **Pipeline integrado** — research → validate → create campaign → creative batch → launch → diagnose → scale

### Fase 4: Documentação + Memória
10. **Atualizar `04-RECURSOS/SKILLS.md`** — registrar 4 novas skills + 2 estendidas
11. **Registrar decisão em `06-MEMORIA/DECISOES.md`** — ADR: ads-playbooks como operação canônica
12. **Registrar aprendizado em `06-MEMORIA/APRENDIZADOS.md`** — o que funcionou na integração

---

## 4. Riscos e mitigação

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| Números dos playbooks não auditados (ROAS 5,49, R$ 10k) | Alta | Médio | Documentar como "referência do autor, não validado"; testar em sandbox antes de prometer |
| 50 variações de criativo viram retrabalho sem pipeline | Alta | Alto | `ads-creative-batch` usa carousel-generator (já pronto) + templates S/A + creative-review-page para aprovação humana |
| Pixel/CAPI exige VPS e config técnica complexa | Média | Alto | Script `setup-vps.sh` automatizado; testar em homologação; documentar passos reproduzíveis |
| Meta Ads API muda / rate limits | Média | Médio | Wrapper `meta-ads-cli.md` com retry/backoff; cache de insights; fallback para export manual |
| Material completo do autor fica atrás de "comenta X" | Alta | Médio | Trabalhar só com o extraído no post; não prometer checklists que não temos |
| Integração WhatsApp → CAIP (playbook A5) pouco detalhada no post | Média | Médio | Usar `whatsapp-lead-automation` existente + documentar gaps; validar com Uazapi sandbox |

---

## 5. Como validar (Gate de Qualidade)

### Skill `meta-ads-operate`
- [ ] `create-campaign-111.js` cria campanha 1-1-1 em conta sandbox Meta Ads
- [ ] `diagnose-metrics.js` lê insights mockados e retorna ação prioritária correta (ex.: CTR < 1% → "trocar criativo")
- [ ] `scale-budget.js` sobe verba 20%, monitora CPA, rollback à meia-noite se CPA subir > 10%
- [ ] Integração com `ads-creative-batch` despacha job e recebe 50 variações

### Skill `ads-creative-batch`
- [ ] `generate-50-variations.js` produz 50 conceitos únicos (template + copy + image prompt) em < 5 min
- [ ] Todos os conceitos usam templates S/A do `static-ad-templates.md`
- [ ] `export-creative-review.js` gera `creative-review-page.html` abrível no browser com mockups Instagram/Facebook
- [ ] Carrosséis exportados abrem no `carousel-generator` para edição

### Skill `pixel-capi-setup`
- [ ] `setup-vps.sh` provisiona VPS Ubuntu + Node.js + PM2 em < 10 min
- [ ] `deploy-webhook.js` recebe payload Cakto teste → normaliza → envia Purchase ao CAPI sandbox
- [ ] Events Manager mostra Purchase com `event_id` único, sem duplicatas em reenvio
- [ ] `verify-events.js` confirma qualidade do evento (EMQ ≥ 8.0)

### Skill `ads-library-research`
- [ ] `search-library.js` executa busca "apostila"/"método"/"desafio"/"guia" no Brasil
- [ ] `score-advertisers.js` identifica anunciantes com ≥ 10 versões + anúncio > 30 dias no ar
- [ ] Relatório semanal exportado com: produto, nicho, anunciante, versões, dias no ar, formato

### Pipeline integrado (smoke test)
- [ ] Research → identifica produto → Validate → go → Create campaign 1-1-1 → Creative batch 50 → Launch → Diagnose (24h) → Scale/rollback

---

## 6. Critérios de aceite do projeto

1. **4 skills novas** criadas e testadas em homologação (`meta-ads-operate`, `ads-creative-batch`, `pixel-capi-setup`, `ads-library-research`)
2. **2 skills existentes** estendidas e validadas (`low-ticket-validate`, `whatsapp-lead-automation`)
3. **Pipeline ponta-a-ponta** roda em conta sandbox: research → validate → launch → diagnose → scale
4. **Creative review page** gerada e aprovada visualmente para pelo menos 1 batch de 50
5. **CAPI Purchase** confirmado no Events Manager sandbox com event_id único
6. **Documentação** atualizada: `SKILLS.md`, `DECISOES.md`, `APRENDIZADOS.md`
7. **Status do projeto** alterado de `proposta` → `ativo` em `02-PROJETOS/ads-playbooks.md`

---

## 7. Estimativa de esforço

| Fase | Skills | Dias úteis |
|---|---|---|
| 1. Fundação | 2 novas + integração | 3 |
| 2. Rastreamento | 1 nova + 1 extensão | 2 |
| 3. Pesquisa + Validação | 1 nova + 1 extensão + pipeline | 3 |
| 4. Documentação + Memória | — | 1 |
| **Total** | **6 skills** | **~9 dias úteis** |

---

## 8. Próxima ação imediata
Criar `meta-ads-operate` (skill base) no agente `agent-6d099db7-ba36-4409-81cf-003e3ca09e9c` — começar pelo SKILL.md consolidando playbooks A1, A2, A3, A6.