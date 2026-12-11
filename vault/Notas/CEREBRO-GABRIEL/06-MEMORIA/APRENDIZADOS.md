---
tipo: memoria
atualizado: 2026-12-08
---

# Aprendizados

O que funcionou e deve se repetir. Mais recente no topo.

## Modelo

```md
## AAAA-MM-DD — título
- Situação:
- O que funcionou:
- Onde aplicar de novo:
- Virou regra? (sim/não + onde)
```

---

## 2026-12-08 — npm 11 bloqueia o postinstall do OpenCode CLI
- **Situação:** `npm install -g @opencode/cli` terminou com sucesso, mas o comando não funcionava: o npm 11 abortou o `postinstall.mjs`, que é justamente quem baixa o binário nativo por plataforma. O erro aparece só como `npm warn install-scripts`.
- **O que funcionou:** reinstalar com `npm install -g --allow-scripts=@opencode/cli @opencode/cli` e validar com `where.exe opencode` + `opencode --version` (v2.4.5).
- **Onde aplicar:** qualquer pacote global com postinstall nesta máquina (OpenCode, e futuros CLIs com binário nativo).
- **Virou regra?** sim — seção 6 do `~/.config/opencode/AGENTS.md`.

## 2026-12-05 — Catálogo só vale se varrer todas as fontes
- **Situação:** `docx`, `pdf`, `xlsx`, `pptx`, `animate` apareciam para o agente mas não no `SKILLS.md` nem no portal.
- **O que funcionou:** comparar cada diretório de skills com o `catalogo.json`; a diferença apontou `~/.claude/skills` fora do `build.ps1`.
- **Onde aplicar:** toda vez que uma skill "existir mas não aparecer" na busca.
- **Virou regra?** sim — `build.ps1` cobre opencode, claude, agents, openbot e codex; healthcheck compara índice com catálogo.

## 2026-12-05 — Inventário antes de arquitetura
- **Situação:** risco de propor estrutura genérica sem saber o que já existia.
- **O que funcionou:** ler paths reais, contar skills no `catalogo.json` e mapear DBs antes de desenhar.
- **Onde aplicar:** qualquer reorganização de sistema.
- **Virou regra?** Sim — `07-SISTEMA/PIPELINE.md`, etapa de blueprint exige inventário.
