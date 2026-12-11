---
tipo: documento
projeto: Ads Playbooks
entregavel: Blueprint Lançamento Low Ticket 1-1-1
versao: 1.0
criado: 2026-12-08
base: cristian-lourenco-trafego-pago.md (A1, A3)
---

# Blueprint de Lançamento Low Ticket 1-1-1

Checklist executável para lançar e operar campanhas low ticket (R$ 5–50) com estrutura 1-1-1: **1 campanha / 1 ad set / 1 anúncio**, orçamento **R$ 10/dia**, broad targeting.

---

## 📋 Pré-requisitos (Obrigatórios antes do Dia 0)

| Item | Verificação | Ferramenta/Validação |
|------|-------------|---------------------|
| Produto validado | Biblioteca de Anúncios: anunciante com ≥20 ads ativos, >14 dias | `ad-library-research.js` / `low-ticket-validate` |
| Entregável pronto | PDF/desafio/teste testado e funcionando | Manual |
| Página de vendas | Hero + mini VSL ≤ 10 min + prova social + CTA acima da dobra | `ai-landing-page` / Lovable |
| Checkout funcionando | Cakto/outro processando + webhook configurado | Teste compra real |
| **Pixel + CAPI ativos** | **Health check OK (match rate > 80%)** | `pixel-capi-setup` health check |
| Criativo principal | Imagem 1080x1080 ou 1080x1350 aprovada | Manual / `carousel-factory` |
| Orçamento definido | R$ 10/dia (padrão 1-1-1) | Config |
| Cartão com limite | ≥ 30 dias de verba (R$ 300+) | Manual |

> ⚠️ **BLOQUEANTE**: Sem CAPI validado (>80% match rate), **não gaste verba**. Rode `pixel-capi-setup` primeiro.

---

## 🚀 Dia 0 — Setup da Campanha

```bash
# Via meta-ads-operate skill (recomendado)
meta-ads-operate create --product "Nome Produto" --ticket 29.90 --landing-url https://... --checkout-url https://... --budget 10

# Ou manual via meta-ads.js CLI
node meta-ads.js campaign create --objective SALES --budget 10 --status PAUSED
node meta-ads.js adset create --campaign <ID> --targeting broad --countries BR
node meta-ads.js ad create --adset <ID> --image creative.jpg --headline "..." --text "..." --status PAUSED
```

**Checklist Dia 0:**
- [ ] Campanha criada: objective=SALES, budget=R$ 10/dia, status=PAUSED
- [ ] Ad set: broad targeting (sem detailed targeting), país=BR
- [ ] Anúncio: criativo anexado, status=PAUSED
- [ ] IDs salvos: `campaign_id`, `adset_id`, `ad_id`
- [ ] Revisão final: objetivo, orçamento, targeting, URLs, pixel ativo
- [ ] **Aprovar e ativar** → status=ACTIVE

---

## ⚖️ Dia 1 — Julgamento (Regra A1/A3)

Monitoramento intensivo: **06h, 12h, 18h** (primeiras 24h).

```bash
# Diagnóstico automático
node diagnose-metrics.js --campaign <ID> --days 1 --ticket 29.90
# Ou via skill
meta-ads-operate diagnose --campaign <ID> --ticket 29.90
```

### Matriz de Decisão Dia 1

| Cenário | Métricas | Ação |
|---------|----------|------|
| **Matar** | CTR < 1% **E** CPC > 2% ticket | Pausar campanha. Testar novo criativo/produto. |
| **Trocar criativo** | CTR < 1% **OU** CPC > 2% ticket | Pausar ad atual. Subir novo criativo (ads-creative-batch ou novo). |
| **Aguardar** | CTR ≥ 1% **E** CPC ≤ 2% ticket **E** 0 vendas | Manter ativo. Reavaliar em 24h. |
| **Escalar** | Vendas > 0 **E** CPA ≤ 60% ticket | Escalar orçamento +20% (ver Dia 2+). |

> **Regra de Ouro**: Se CTR < 1% → **o criativo não ressoa**. Não insista, troque.

---

## 📈 Dia 2-7 — Otimização Diária

**Rotina:** `diagnose-metrics.js` via cron (06h) + revisão manual (18h).

```bash
# Cron sugerido (crontab)
0 6 * * * cd /path/ads-playbooks && node diagnose-metrics.js --campaign <ID> --days 7 --ticket 29.90 --output logs/diagnose_$(date +\%F).json
```

### Regras de Escala (A3)

| Condição | Ação |
|----------|------|
| CPA ≤ 60% ticket **E** vendas > 0 | `daily_budget *= 1.2` (subir 20%) |
| CPA subiu após escala | Reverter orçamento à meia-noite |
| CPA manteve/baixou após escala | Manter novo orçamento |
| Escala estável 3+ dias | Expandir países (PT, US se produto global) |

### Variações do Vencedor (A3)

**Gatilho:** Criativo com **CTR > 3%** + **CPC barato** (≤ 1.5% ticket).

```bash
# Gerar 50 variações
meta-ads-operate variations --winner-ad <AD_ID> --count 50
# Ou skill direta
ads-creative-batch --winner <AD_ID> --count 50 --video true
```

- Subir variações no **mesmo adset** (regra 1-1-1)
- Pausar originais com CTR < 1%
- Manter apenas top 5-10 performers

---

## 🎯 Dia 7+ — Escala Avançada

| Alavanca | Quando | Como |
|----------|--------|------|
| **Novos países** | CPA estável ≤ 60% ticket 7+ dias | Adicionar PT, US (broad) no mesmo adset ou novo |
| **Vídeo** | Winner estático escalando | `ai-video-storyboard` + Seedance/Flow Omni → testar vídeo |
| **Order Bump** | CPA > 60% ticket persistente | Add bump R$ 19,90–39,90 no checkout (eleva AOV) |
| **Black Friday** | Sazonal (novembro) | Playbook A6: estoque de criativos + ofertas relâmpago |

---

## 🛑 Hard Stops (Critérios de Corte — Não Negociáveis)

| Gatilho | Ação Imediata |
|---------|---------------|
| **3 dias consecutivos CTR < 1%** | **MATAR CAMPANHA** — criativo não ressoa |
| **3 dias CPA > 100% ticket sem venda** | **MATAR CAMPANHA** — oferta/produto não converte |
| **Pixel/CAPI quebrado > 24h** (match rate < 50%) | **PAUSAR ATÉ FIXAR** — otimização cega queima verba |

> Esses critérios são **automáticos** no `diagnose-metrics.js` (exit code 2 = HARD_STOP).

---

## 📊 Métricas-Alvo (Benchmarks Low Ticket 1-1-1)

| Métrica | Saudável | Atenção | Crítico |
|---------|----------|---------|---------|
| CTR | ≥ 1.5% | 1–1.5% | < 1% |
| CPC / Ticket | ≤ 1.5% | 1.5–2% | > 2% |
| LP View Rate | ≥ 90% | 80–90% | < 80% |
| Scroll Rate | ≥ 60% | 50–60% | < 50% |
| Checkout / Ticket | ≤ 5% | 5–10% | > 10% |
| CPA / Ticket | ≤ 40% | 40–60% | > 60% |
| CAPI Match Rate | ≥ 90% | 80–90% | < 80% |
| Frequência | ≤ 2.5 | 2.5–3 | > 3 |
| ROAS | ≥ 2.5x | 1.5–2.5x | < 1.5x |

---

## 🔄 Integração com Skills

```mermaid
flowchart LR
    A[ad-library-research.js] --> B[low-ticket-validate]
    B --> C[meta-ads-operate create]
    C --> D[pixel-capi-setup health]
    D --> E[Dia 0: Ativar]
    E --> F[diagnose-metrics.js cron]
    F --> G{Decisão}
    G -->|CTR baixa| H[ads-creative-batch]
    G -->|CPA alta| I[Add Order Bump]
    G -->|Escala| J[Budget +20%]
    G -->|Hard Stop| K[Matar/Pausar]
    H --> C
```

---

## 📁 Arquivos de Apoio

| Arquivo | Descrição |
|---------|-----------|
| `launch-blueprint.json` | Versão JSON para automação |
| `diagnose-metrics.js` | Diagnóstico automático (base deste blueprint) |
| `meta-ads-operate` (skill) | Orquestra todo o ciclo |
| `ads-creative-batch` (skill) | 50 variações do vencedor |
| `pixel-capi-setup` (skill) | VPS + CAPI deduplicado |

---

## ✅ Validação do Blueprint

Este checklist foi validado se:
- [ ] Campanha 1-1-1 criada e ativada em sandbox Meta
- [ ] `diagnose-metrics.js` roda e aponta ações corretas
- [ ] Hard stops disparam nos cenários de teste
- [ ] Escala +20% funciona sem quebrar CPA
- [ ] 50 variações geradas e subidas no mesmo adset

---

*Versão 1.0 — 2026-12-08 — Base: Playbooks A1, A3 do @cristianlourencotrafegopago*