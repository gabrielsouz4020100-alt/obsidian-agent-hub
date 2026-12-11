---
tipo: blueprint
projeto: Ads Playbooks
status: aprovado
frente: trafego
dono: OpenBot
criado: 2026-12-08
base: cristian-lourenco-trafego-pago.md + SKILLS.md
---

# Blueprint: Ads Playbooks — Operação Repetível de Tráfego Pago

## 1. Visão Geral

Transformar os playbooks do Cristian Lourenço (@cristianlourencotrafegopago) em uma **operação repetível de tráfego pago** com 6 entregáveis executáveis no ALDEBARAN OS.

### Entregáveis

| # | Entregável | Tipo | Prioridade |
|---|------------|------|------------|
| 1 | `meta-ads-operate` | Skill | Crítica |
| 2 | `ads-creative-batch` | Skill | Crítica |
| 3 | `pixel-capi-setup` | Skill | Alta |
| 4 | Blueprint de lançamento low ticket 1-1-1 | Documento | Crítica |
| 5 | Diagnóstico automático por métrica | Script | Crítica |
| 6 | Pesquisa semanal na Biblioteca de Anúncios | Roteiro/Script | Alta |

---

## 2. Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                    ALDEBARAN OS / OpenBot                       │
├─────────────────────────────────────────────────────────────────┤
│  Skills Layer (Claude Code Skills)                              │
│  ├── meta-ads-operate    → Orquestra ciclo 1-1-1 completo       │
│  ├── ads-creative-batch  → Gera 50 variações do vencedor        │
│  └── pixel-capi-setup    → Configura VPS + CAPI deduplicado     │
├─────────────────────────────────────────────────────────────────┤
│  Scripts Layer (Node.js / Python)                               │
│  ├── diagnose-metrics.js   → Lê insights Meta, aponta ação      │
│  └── ad-library-research.js → Roteiro "produto escalado 10 min" │
├─────────────────────────────────────────────────────────────────┤
│  Integration Layer (existente — reaproveitar)                   │
│  ├── meta-ads.js (CLI)      → Insights, campanhas, criativos    │
│  ├── carousel-factory       → Render carrosséis (50 variações)  │
│  ├── ai-video-storyboard    → Storyboard para vídeo ads         │
│  └── whatsapp-lead-automation → Webhook WhatsApp → CAPI         │
├─────────────────────────────────────────────────────────────────┤
│  External APIs                                                  │
│  ├── Meta Marketing API (Campaigns, Insights, Creative)         │
│  ├── Meta CAPI (Conversions API)                                │
│  ├── Cakto Webhook (vendas)                                     │
│  ├── Uazapi (WhatsApp)                                          │
│  └── VPS (servidor próprio para CAPI)                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Especificação por Entregável

### 3.1 Skill `meta-ads-operate`

**Objetivo:** Orquestrar o ciclo completo low ticket 1-1-1: criar → monitorar → diagnosticar → escalar.

**Inputs:**
```json
{
  "product": {
    "name": "string",
    "ticket": "number",           // ex: 9.90
    "format": "pdf|challenge|course",
    "landing_url": "string",
    "checkout_url": "string"
  },
  "campaign": {
    "budget_daily": 10,           // R$/dia (regra 1-1-1)
    "objective": "SALES",
    "countries": ["BR"],
    "broad_targeting": true
  },
  "creative": {
    "primary_image": "path",
    "headlines": ["string"],
    "primary_text": "string"
  },
  "rules": {
    "ctr_min": 0.01,              // 1% - regra A3
    "cpc_max_pct_ticket": 0.02,   // 2% do ticket - regra A2
    "cpa_max_pct_ticket": 0.60,   // 60% do ticket - regra A2
    "scale_increment_pct": 0.20   // subir 20% por vez
  }
}
```

**Outputs:**
```json
{
  "campaign_id": "string",
  "adset_id": "string",
  "ad_id": "string",
  "status": "created|running|paused|scaled|killed",
  "diagnostics": [...],
  "actions_taken": [...]
}
```

**Passos (baseado em A1, A2, A3):**

1. **Criar estrutura 1-1-1**
   - POST `/campaigns` (objective=SALES, budget=R$ 10/dia, paused=true)
   - POST `/adsets` (broad targeting, no detailed targeting)
   - POST `/ads` (creative anexado, status=PAUSED)
   - Retorna IDs para aprovação manual

2. **Lançar (após aprovação)**
   - PUT `/campaigns/{id}` → status=ACTIVE
   - Agenda monitoramento: a cada 2h nas primeiras 24h

3. **Monitorar & Diagnosticar (regra A2)**
   - GET `/insights` (fields: spend, impressions, clicks, ctr, cpc, cpa, purchases, purchase_value)
   - Aplicar regras de decisão:
     - CTR < 1% → **trocar criativo** (chamar `ads-creative-batch` ou pedir novo)
     - CPC > 2% ticket → **trocar criativo**
     - LP view < 80% cliques → **site lento** (alertar)
     - Scroll < 50% → **início fraco** (alertar)
     - Checkout > 10% ticket → **problema checkout** (alertar)
     - CPA > 60% ticket → **add bônus/order bump** (sugerir)
     - Sem CAPI → **configurar pixel-capi-setup** (bloqueante)

4. **Escalar (regra A3)**
   - Se CPA ≤ 60% ticket E vendas > 0:
     - PUT `/campaigns/{id}` → daily_budget *= 1.2
     - Se CPA subir após escala → reverter à meia-noite
     - Se performar → expandir países

5. **Variações do vencedor (regra A3)**
   - Ao achar criativo com CTR > 3% + CPC barato:
     - Chamar `ads-creative-batch` com vencedor → 50 variações
     - Subir variações como novos ads no mesmo adset

**Integração:**
- Usa `meta-ads.js` (CLI existente) para chamadas API
- Chama `ads-creative-batch` para variações
- Chama `diagnose-metrics.js` para diagnóstico automático
- Alerta via WhatsApp (webhook `whatsapp-lead-automation`)

---

### 3.2 Skill `ads-creative-batch`

**Objetivo:** Produzir 50 variações de criativo (imagem + vídeo) a partir do vencedor, usando `carousel-factory` + `ai-video-storyboard`.

**Inputs:**
```json
{
  "winner": {
    "image_path": "string",
    "headline": "string",
    "primary_text": "string",
    "ctr": "number",
    "cpc": "number"
  },
  "variations": {
    "count": 50,
    "types": ["color_shift", "headline_swap", "hook_variation", "format_swap"],
    "video_enabled": true
  },
  "brand": {
    "colors": ["#hex"],
    "fonts": ["string"],
    "logo_path": "string"
  }
}
```

**Outputs:**
```json
{
  "variations": [
    {
      "id": "var_001",
      "type": "color_shift",
      "image_path": "string",
      "headline": "string",
      "video_path": "string|null",
      "meta_creative_spec": {...}
    }
  ],
  "manifest": "path/to/manifest.json"
}
```

**Passos (baseado em A3, D1, D2):**

1. **Analisar vencedor** — extrair cores dominantes, estrutura do headline, hook principal
2. **Gerar matriz de variações (50 total):**
   - 15 *color shift* (paleta da marca + contraste dark mode)
   - 15 *headline swap* (ganchos: benefício, curiosidade, prova, urgência, autoridade)
   - 10 *hook variation* (primeira frase do primary_text)
   - 10 *format swap* (carrossel 1080x1350, story 1080x1920, feed 1080x1080)
3. **Render via `carousel-factory`** — briefing → copy → design → render
4. **Gerar vídeo (se habilitado)** via `ai-video-storyboard`:
   - Storyboard 8-12 quadros baseado no winner
   - Character sheet consistente (regra D1)
   - Prompt para Seedance 2.5 / Flow Omni 1.2
5. **Exportar manifest** com specs Meta Ads prontas para upload

**Integração:**
- `carousel-factory` (existente em `~/OpenBot/Shared/carrossel-*`)
- `ai-video-storyboard` (skill existente no SKILLS.md)
- Output alimenta `meta-ads-operate` passo 5

---

### 3.3 Skill `pixel-capi-setup`

**Objetivo:** Configurar VPS + webhook Cakto → servidor → CAPI com deduplicação (event_id único).

**Inputs:**
```json
{
  "vps": {
    "provider": "string",          // ex: "digitalocean", "vultr", "hostinger"
    "specs": "1 vCPU / 1GB RAM / 25GB SSD",
    "cost_target": 30,             // R$/mês (meta do autor)
    "os": "ubuntu-24-04"
  },
  "meta": {
    "pixel_id": "string",
    "access_token": "string",      // System User token com ads_management
    "test_event_code": "string"
  },
  "cakto": {
    "webhook_secret": "string",
    "product_ids": ["string"]
  },
  "whatsapp": {
    "uazapi_url": "string",
    "uazapi_token": "string",
    "instance": "string"
  }
}
```

**Outputs:**
```json
{
  "vps_ip": "string",
  "server_url": "https://...",
  "webhook_url": "https://.../webhook/cakto",
  "capi_endpoint": "https://.../capi/purchase",
  "health_check": "ok|fail",
  "deduplication_test": "passed|failed"
}
```

**Passos (baseado em A4, A5):**

1. **Provisionar VPS** (script idempotente via cloud-init/terraform)
   - Docker + Docker Compose
   - Node.js 20 + TypeScript
   - Nginx reverse proxy + SSL (Let's Encrypt)
   - PM2 para processo

2. **Servidor CAPI (Node.js/Express)**
   - POST `/webhook/cakto` → valida HMAC → extrai dados venda
   - Normaliza: value, currency, event_id (hash: pixel_id + order_id), user_data (em/phone hash SHA256)
   - POST `https://graph.facebook.com/v20.0/{pixel_id}/events` (CAPI)
   - Resposta: `{ events_received: 1, messages: [...] }`
   - Log estruturado (JSON) para auditoria

3. **Deduplicação**
   - `event_id` = SHA256(`${pixel_id}:${order_id}:${timestamp_day}`)
   - Mesmo event_id no browser pixel + CAPI → Meta deduplica
   - Armazenar últimos 30 dias de event_ids em Redis/SQLite para防重

4. **WhatsApp → CAPI (regra A5)**
   - Webhook Uazapi `/webhook/uazapi` → detecta "venda aprovada" no chat
   - Extrai: valor, cliente (nome/telefone), produto
   - Envia `Purchase` via CAPI com mesmo `event_id` logic

5. **UTMs obrigatórias**
   - Middleware injeta `utm_source, utm_medium, utm_campaign, utm_content, utm_term` em todos os links
   - Valida no server-side antes de enviar CAPI

6. **Health check & Testes**
   - `GET /health` → Meta API connectivity, Cakto HMAC, Uazapi
   - Teste Evento de Teste (Meta) → confirmar no Events Manager

**Integração:**
- `meta-ads-operate` chama health check antes de lançar campanha
- `whatsapp-lead-automation` usa mesmo servidor para devolver eventos
- Logs alimentam `diagnose-metrics.js` (qualidade do evento = match rate)

---

### 3.4 Blueprint de Lançamento Low Ticket 1-1-1

**Formato:** Checklist executável (Markdown + JSON para automação)

**Estrutura:**

```markdown
# Checklist Lançamento Low Ticket 1-1-1

## Pré-requisitos
- [ ] Produto validado na Biblioteca de Anúncios (B1)
- [ ] PDF/entregável pronto e testado
- [ ] Página de vendas (Lovable/IA) com mini VSL ≤ 10 min (A8)
- [ ] Checkout funcionando (Cakto/outro) + webhook configurado
- [ ] Pixel + CAPI ativos e testados (pixel-capi-setup health check OK)
- [ ] Criativo principal (imagem) aprovado
- [ ] Orçamento diário definido (R$ 10/dia padrão)
- [ ] Cartão de crédito com limite ≥ 30 dias de verba

## Dia 0 — Setup
- [ ] Criar campanha 1-1-1 via meta-ads-operate (PAUSED)
- [ ] Anexar criativo principal
- [ ] Revisar: objetivo=SALES, broad targeting, país=BR, budget=R$ 10
- [ ] Aprovar e ativar

## Dia 1 — Julgamento (regra A1/A3)
- [ ] 06h: Verificar insights (meta-ads-operate diagnose)
- [ ] 12h: Verificar insights
- [ ] 18h: Verificar insights
- [ ] Decisão:
    - CTR < 1% → Trocar criativo (ads-creative-batch ou novo)
    - CPC > 2% ticket → Trocar criativo
    - Vendas > 0 E CPA ≤ 60% ticket → Escalar 20%
    - Sem vendas + CTR OK → Aguardar 24h

## Dia 2-7 — Otimização
- [ ] Diário: diagnose-metrics.js (auto via cron)
- [ ] Se CPA ≤ 60% ticket: escalar 20%/dia
- [ ] Se CPA subir após escala: reverter à meia-noite
- [ ] Ao achar vencedor (CTR > 3% + CPC barato): gerar 50 variações
- [ ] Subir variações no mesmo adset

## Escala (> 7 dias)
- [ ] Expandir países (PT, US se produto global)
- [ ] Testar vídeo (ai-video-storyboard + Seedance/Flow)
- [ ] Adicionar order bumps se CPA > 60% ticket
- [ ] Preparar Black Friday (A6) se sazonal
```

**Critérios de Corte (Hard Stops):**
- 3 dias consecutivos CTR < 1% → **Matar campanha**
- 3 dias CPA > 100% ticket sem venda → **Matar campanha**
- Pixel/CAPI quebrado > 24h → **Pausar até fixar**

---

### 3.5 Diagnóstico Automático por Métrica (`diagnose-metrics.js`)

**Objetivo:** Script que lê insights Meta Ads e diz o que mexer, em ordem de prioridade (playbook A2 + C3).

**Entrada:** JSON exportado do Meta Ads Manager OU API direta (campaign_id + date_range).

**Saída:** Relatório priorizado + ação recomendada.

```javascript
// Regras codificadas (base A2)
const RULES = [
  { metric: 'ctr', threshold: 0.01, operator: '<', action: 'TROCAR_CRIATIVO', priority: 1 },
  { metric: 'cpc_pct_ticket', threshold: 0.02, operator: '>', action: 'TROCAR_CRIATIVO', priority: 2 },
  { metric: 'lp_view_rate', threshold: 0.80, operator: '<', action: 'VERIFICAR_SITE_LENTO', priority: 3 },
  { metric: 'scroll_rate', threshold: 0.50, operator: '<', action: 'MELHORAR_INICIO_PAGINA', priority: 4 },
  { metric: 'checkout_pct_ticket', threshold: 0.10, operator: '>', action: 'VERIFICAR_CHECKOUT', priority: 5 },
  { metric: 'cpa_pct_ticket', threshold: 0.60, operator: '>', action: 'ADD_BONUS_ORDER_BUMP', priority: 6 },
  { metric: 'capi_quality', threshold: 0.80, operator: '<', action: 'CONFIGURAR_PIXEL_CAPI', priority: 0 }, // bloqueante
];

// Output format
{
  "campaign_id": "123",
  "date_range": "last_7d",
  "summary": { "spend": 150, "purchases": 8, "roas": 4.2, "cpa": 18.75 },
  "diagnostics": [
    {
      "rule": "cpa_pct_ticket",
      "value": 0.72,
      "threshold": 0.60,
      "severity": "high",
      "action": "ADD_BONUS_ORDER_BUMP",
      "details": "CPA está 72% do ticket (R$ 25.90). Adicionar bônus digital + order bump de R$ 19,90 para elevar AOV."
    }
  ],
  "next_actions": [
    "Criar bônus: checklist complementar (PDF 1 pág)",
    "Configurar order bump no checkout Cakto",
    "Re-testar em 48h"
  ]
}
```

**Integração:**
- Chamado por `meta-ads-operate` a cada 2h (primeiras 24h) e 6h (depois)
- Pode rodar standalone via cron: `node diagnose-metrics.js --campaign 123 --days 7`
- Alerta WhatsApp se `severity: critical` (CAPI quebrado, CPA > 100% ticket)

---

### 3.6 Pesquisa Semanal na Biblioteca de Anúncios (`ad-library-research.js`)

**Objetivo:** Roteiro executável "achar produto escalado em 10 min" (playbook B1).

**Fluxo:**

```bash
# Uso
node ad-library-research.js --keywords "apostila,metodo,desafio,guia" --countries BR --min-ads 20 --max-age 30d
```

**Passos (automatizados via Playwright/MCP Busca Ads):**

1. **Buscar palavras-chave** na Biblioteca de Anúncios (Meta Ad Library API ou scraping)
   - Filtros: Brasil, ativo, últimos 30 dias, plataforma Facebook/Instagram
   - Keywords: `apostila`, `método`, `desafio`, `guia`, `receita`, `curso`, `checklist`, `planner`

2. **Agrupar por anunciante** → contar anúncios ativos por página
   - Anunciante com ≥ 20 anúncios ativos do mesmo produto = **sinal forte**

3. **Filtrar por longevidade**
   - Anúncio ativo há > 14 dias = passou no teste
   - Anúncio ativo há > 30 dias = **escalado comprovado**

4. **Extrair padrão do vencedor**
   - Formato: PDF, desafio, apostila, aula grátis, mini-curso
   - Preço: R$ 5,90 – R$ 42,90
   - Entrega: WhatsApp (maioria) ou checkout direto
   - Criativo: vídeo pessoa falando + legenda + prova social

5. **Gerar relatório semanal**
```json
{
  "week": "2026-W49",
  "candidates": [
    {
      "advertiser": "Nome Página",
      "product": "Apostila Concurso Petrobras",
      "format": "PDF",
      "price": 34.90,
      "delivery": "WhatsApp",
      "active_ads": 240,
      "oldest_ad_days": 45,
      "creative_pattern": "video_pessoa_falando + legenda + depoimento",
      "landing_url": "https://...",
      "signal_strength": "HIGH"
    }
  ],
  "recommended_action": "Modelar formato PDF + WhatsApp para nicho concursos. Testar ticket R$ 29,90."
}
```

**Integração:**
- Output alimenta `low-ticket-validate` (skill existente) para validação
- Salva histórico em `~/OpenBot/Shared/banco-referencias-carrosseis` / novo banco ads
- Roda via cron segundas 08h → relatório no WhatsApp

---

## 4. Sequência de Implementação

| Fase | Entregável | Dependências | Estimativa |
|------|------------|--------------|------------|
| 1 | `diagnose-metrics.js` | meta-ads.js (CLI) | 2 dias |
| 2 | Blueprint lançamento (doc) | diagnose-metrics.js | 1 dia |
| 3 | `meta-ads-operate` (skill) | diagnose-metrics.js, meta-ads.js | 4 dias |
| 4 | `pixel-capi-setup` (skill) | VPS provisionada, Cakto webhook | 3 dias |
| 5 | `ads-creative-batch` (skill) | carousel-factory, ai-video-storyboard | 3 dias |
| 6 | `ad-library-research.js` | MCP Busca Ads / Playwright | 2 dias |
| 7 | Integração ponta-a-ponta + testes | Todos acima | 3 dias |
| **Total** | | | **~18 dias** |

---

## 5. Critérios de Aceite (do projeto original)

| # | Critério | Como Validar |
|---|----------|--------------|
| 1 | `meta-ads-operate` executa ciclo 1-1-1 completo em homologação (sandbox) | Rodar skill com conta teste Meta → campanha criada, monitorada, diagnosticada, escalada/killed |
| 2 | Diagnóstico por métrica roda automaticamente e aponta ação prioritária | `node diagnose-metrics.js --campaign TEST` → output JSON com `next_actions` ordenados |
| 3 | Batch de 50 criativos gera assets válidos no carousel-factory | `ads-creative-batch` com winner real → 50 arquivos em `manifest.json` + render ok |
| 4 | Pixel/CAPI recebe webhook Cakto e envia Purchase ao Meta com event_id único | Teste: disparar webhook Cakto mock → verificar Events Manager → 1 evento, event_id match |

---

## 6. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Números do autor não auditados (ROAS 5.49, R$ 10k) | Alta | Médio | Não prometer resultados; usar como referência de método apenas |
| Material completo behind "comenta X" | Alta | Médio | Trabalhar só com o extraído; documentar gaps no blueprint |
| 50 variações pressupõe pipeline IA testado | Média | Alto | Validar `carousel-factory` + `ai-video-storyboard` antes da Fase 5 |
| Pixel/CAPI exige VPS + config técnica | Média | Alto | Script idempotente + cloud-init; testar em VPS barata (R$ 30) primeiro |
| Meta API rate limits / changes | Baixa | Alto | Retry exponencial; versionar API (v20.0); monitorar changelog |
| WhatsApp automação risco bloqueio | Média | Alto | Usar API oficial (Uazapi); opt-in; rate limit conservador |

---

## 7. Próximos Passos Imediatos

1. **Aprovar este blueprint** → mover `ads-playbooks.md` status para `ativo`
2. **Provisionar VPS de homologação** (R$ 30/mês) para `pixel-capi-setup`
3. **Validar `meta-ads.js` CLI** com conta sandbox Meta Ads
4. **Iniciar Fase 1**: `diagnose-metrics.js` (base para as skills)
5. **Agendar kickoff com agente OpenCode** (implementação) via Maestri

---

## 8. Artefatos Relacionados (Reaproveitar)

| Artefato | Path | Uso |
|----------|------|-----|
| Playbooks canônicos | `04-RECURSOS/cristian-lourenco-trafego-pago.md` | Fonte de regras |
| Skills catalogadas | `04-RECURSOS/SKILLS.md` | Base para novas skills |
| Meta Ads CLI | `OpenBot/Shared/refs/marketingskills/tools/clis/meta-ads.js` | Integração API |
| Ads skills completas | `OpenBot/Shared/refs/marketingskills/skills/ads/` | Referência implementação |
| Ad creative skills | `OpenBot/Shared/refs/marketingskills/skills/ad-creative/` | Templates, hooks |
| Carousel factory | `OpenBot/Agents/agent-6d099db7-ba36-4409-81cf-003e3ca09e9c/carousel-generator/` | Render 50 variações |
| HALL Orchestrator | `OpenBot/Agents/agent-f74f0d61-cedd-4e1b-a88e-f238aa5f4119/` | Squad Instagram skills |

---

*Blueprint gerado em 2026-12-08. Base: extração @cristianlourencotrafegopago (06/12/2026) + SKILLS.md catalogado.*