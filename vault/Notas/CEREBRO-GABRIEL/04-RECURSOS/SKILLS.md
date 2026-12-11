---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "04-RECURSOS/SKILLS.md"
migrado_em: 2026-12-11
---

# Skills Catalog

## meta-ads-analyze
**Description:** Analyze a Meta Ads campaign, extracting structure (campaign, ad sets, ads), performance metrics, and creative testing insights.
**Inputs:**
- Campaign ID or export JSON.
**Outputs:** Structured report (JSON) with:
- Campaign hierarchy
- KPI summary (CTR, CPC, ROAS)
- Creative performance matrix
- Recommendations per playbook C3.
**Steps:**
1. Load campaign data.
2. Validate required fields.
3. Compute aggregates.
4. Identify top/bottom creatives.
5. Generate recommendations.

## low-ticket-validate
**Description:** Execute the low‑ticket 1‑1‑1 product validation workflow (playbook A1).
**Inputs:**
- Product idea description.
- Target audience persona.
**Outputs:** Validation checklist and next‑action plan.
**Steps:**
1. Define problem hypothesis.
2. Create 3‑question survey.
3. Deploy survey via WhatsApp/Google Forms.
4. Collect ≥10 responses.
5. Analyze conversion intent.
6. Produce validation report.

## whatsapp-lead-automation
**Description:** Automate WhatsApp lead capture and handoff to sales funnel (playbook E2).
**Inputs:**
- WhatsApp Business API credentials.
- Lead capture template.
**Outputs:** Leads stored in CSV and webhook notification.
**Steps:**
1. Initialize WhatsApp session.
2. Listen for incoming messages.
3. Parse contact info.
4. Append to `leads.csv`.
5. Trigger webhook to CRM.

## ai-video-storyboard
**Description:** Generate an AI‑driven video storyboard for ad creatives (playbook D1).
**Inputs:**
- Script or bullet points.
- Desired video length.
**Outputs:** Storyboard JSON with scenes, prompts for image/video generation, and narration script.
**Steps:**
1. Split script into scenes.
2. For each scene, create visual description.
3. Call image‑generation (e.g., Stable Diffusion) placeholder.
4. Assemble timeline.
5. Export `storyboard.json`.

## ai-landing-page
**Description:** Build a landing page using AI content generation (playbook A8).
**Inputs:**
- Product headline.
- Key benefits list.
**Outputs:** `index.html` with responsive layout, SEO meta tags, and CTA.
**Steps:**
1. Generate headline, subhead, body copy via LLM.
2. Choose template (single‑column, hero + form).
3. Insert copy into HTML skeleton.
4. Add Tailwind CSS classes.
5. Validate HTML.
6. Save as `landing.html`.
