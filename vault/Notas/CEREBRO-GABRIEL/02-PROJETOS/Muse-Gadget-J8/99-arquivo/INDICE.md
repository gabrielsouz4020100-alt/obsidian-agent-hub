---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "02-PROJETOS/Muse-Gadget-J8/99-arquivo/INDICE.md"
migrado_em: 2026-12-11
---

# Índice — Muse Gadget J8

> Projeto: Pareamento nativo Muse no Galaxy J8 (SM-J810, Android 9/10)
> Período: 09/12/2026 – 10/12/2026
> Maestro: OpenCode | Arquivista: Arquivista (este agente)

---

## Estrutura

```
Muse-Gadget-J8/
├── 00-contexto/
│   └── nota-muse-j8.md          # Notas brutas do maestro (decisões, diagnóstico, CI)
├── 01-decisoes/
│   └── nota-muse-j8.md          # Cópia para consulta rápida de decisões
├── 02-trabalho-por-agente/
│   ├── Haiku-Worker/
│   │   ├── AGENTS.md
│   │   ├── CLAUDE.md
│   │   └── role.json
│   ├── Revisor-de-Build/
│   │   ├── AGENTS.md
│   │   ├── CLAUDE.md
│   │   └── role.json
│   └── Luna-Worker/
│       ├── AGENTS.md
│       ├── CLAUDE.md
│       └── role.json
├── 03-build/
│   ├── Muse-J8-v2-pairing-fixed.apk    # APK final assinado (Run 7)
│   └── MuseJ8-debug.apk                # APK debug (Run 7 build local)
├── 04-validacao/
│   └── validacao-ci.md         # Relatório de validação CI + pendências
└── 99-arquivo/
    └── INDICE.md               # Este arquivo
```

---

## Decisões Principais (resumo)

| Data | Decisão | Aprovado por |
|------|---------|--------------|
| 09/12 | Orquestrar Claude via Maestri | Gabriel |
| 09/12 | Blueprint: reusar libmuse_j8.so do V03 via jniLibs; versionCode 2 | Gabriel |
| 09/12 | CI no repo original (targetSdk28/minSdk27) | Gabriel |
| 09/12 | Push + CI no MUSE-APK (login GCM) | Gabriel |
| 10/12 | Opção 1 primeiro: APK nativo sem root; Opção 2/3 só se falha confirmada | Maestro + Antigravity |

---

## Artefatos-Chave

| Arquivo | Local | SHA-256 / Hash |
|---------|-------|----------------|
| APK final (pairing fixed) | `03-build/Muse-J8-v2-pairing-fixed.apk` | E2CF94E8FB1D9A58F46EC7B6123981F90C477330E4A444CC6C384F37A2F1B3F3 |
| APK debug | `03-build/MuseJ8-debug.apk` | (local build) |
| Commit CI sucesso | GitHub MUSE-APK | 8f1e53a3c697b9a110fcdb2f2de1397c8a62a450 |
| Run CI sucesso | GitHub Actions | 48464175385 |

---

## Agentes Envolvidos

| Agente | ID Maestri | Papel |
|--------|------------|-------|
| Haiku Worker | 27155D79-6336-47BF-8397-2593122AAAB0 | Subtarefas pequenas (Claude Code) |
| Revisor de Build | A002A645-0091-4080-80A2-77D67070FBF6 | Revisão builds, CI, logs (read-only) |
| Luna Worker | B1EA8A45-994D-449A-ACCD-80AD591992F4 | Subtarefas delegadas (Codex) |
| Arquivista | 4D13CAED-BA25-49AA-BEB7-CF1CDE6FF8A7 | Organização, coleta, memória (este agente) |

---

## Pendências Abertas

- [ ] Teste no Galaxy J8 real (SM-J810)
- [ ] Validar anúncio BLE + descoberta iPhone
- [ ] Confirmar persistência (reabrir/reiniciar)
- [ ] Confirmar conexão por IP pós-pareamento
- [ ] Se falha nativa: avaliar Opção 2 (importação estado) ou Opção 3 (ponte BLE)
- [ ] Corrigir commit identity (gabriel@example.com → real) se Gabriel quiser
- [ ] Localizar portable/+protocols/ para recompilar core com fix set_up()

---

## Fontes Originais

- Projeto fonte (work): `work/j8-muse` (MainActivity, LinkCore, PairingStore, bridge.c) + `work/j8-probe`
- APKs gerados: `outputs/` (raiz do workspace Maestri)
- Repo CI: https://github.com/gabrielsouz4020100-alt/MUSE-APK.git
- Notas do maestro: `00-contexto/nota-muse-j8.md` (cópia de `outputs/nota-muse-j8.md`)

---

## Coleta Realizada

- **Data:** 10/12/2026
- **Arquivista:** Arquivista (role 4D13CAED-BA25-49AA-BEB7-CF1CDE6FF8A7)
- **Ação:** Estrutura padrão criada, arquivos copiados, DECISOES.md e APRENDIZADOS.md atualizados no vault, índice gerado