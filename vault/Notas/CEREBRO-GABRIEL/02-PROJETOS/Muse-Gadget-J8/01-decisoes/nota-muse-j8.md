---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "02-PROJETOS/Muse-Gadget-J8/01-decisoes/nota-muse-j8.md"
migrado_em: 2026-12-11
---

# Muse Gadget J8 — Decisões e Aprovações

> Bloco do maestro (OpenCode). Decisões, aprovações e validação do projeto.

## Diagnóstico (09/12/2026 ~22h)
- Claude travado em permissão (manual mode) ao ler ../work/ a partir de outputs/. Destravedo via Maestri.
- Fonte real: work/j8-muse (MainActivity, LinkCore, PairingStore, bridge.c) + probe work/j8-probe. outputs/ só APKs.
- portable/mg_link_setup + protocols/ NÃO existem nesta árvore nem nos zips. Build nativo completo impossível localmente.
- Bug bridge.c:74 set_up(): retornava clear_exception||ok. Corrigido p/ !clear_exception&&ok (fonte; .so prebuilt mantém o bug até existir portable/).

## Decisões / Aprovações do Gabriel
1. Orquestrar o Claude pelo Maestri, monitorar e resolver — aprovado.
2. Blueprint destravar+diagnosticar: Aprovar até rebuild. Opção A fonte: reusar libmuse_j8.so do V03 via jniLibs; versionCode 2.
3. Melhor opção p/ Galaxy J8 = CI no repo original (targetSdk28/minSdk27 p/ Android 9/10) — aprovado.
4. URL https://github.com/gabrielsouz4020100-alt/MUSE-APK.git + login na janela GCM (sem token no chat). Repo estava vazio/size 0.
5. Push + CI no MUSE-APK aprovados. Login GCM do Gabriel funcionou nos pushes.
6. DECISÃO MAESTRO + ANTIGRAVITY (10/12/2026): Opção 1 primeiro = APK nativo sem root. Opção 2 (importação de estado) SÓ se falha confirmada no BLE nativo — validar portabilidade em teste antes de implementar. Opção 3 (ponte BLE) alternativa se importação inviável.

## CI — histórico de runs
- Run1 48455022601 FALHOU: sem gradlew wrapper no repo.
- Run2 48455411799 FALHOU: Gradle 8.5 < AGP 8.13.2 (exige >= 8.13).
- Run3 48458571773 FALHOU: wrapper gerado no CI com Gradle 9.9.3 incompatível.
- Run4 48460256606 FALHOU: build (gradlew caseiro POSIX).
- Run5 48460395394 FALHOU: ./gradlew Permission denied (100644) + script com array bash em sh=dash.
- Run6 48463675154: BUILD SUCCESSFUL 51s, mas verify falhou (apksigner fora do PATH).
- Run7 48464175385 SUCCESS: commit 8f1e53a (apksigner full-path build-tools/36.0.0).

## Validação Opção 1 — registro
- SHA commit: 8f1e53a3c697b9a110fcdb2f2de1397c8a62a450
- Run CI: 48464175385 — success
- APK: outputs/Muse-J8-v2-pairing-fixed.apk (174.069 bytes)
- SHA-256 APK: E2CF94E8FB1D9A58F46EC7B6123981F90C477330E4A444CC6C384F37A2F1B3F3
- Assinatura: apksigner verify OK no CI (build-tools/36.0.0)
- ABIs no APK: arm64-v8a + armeabi-v7a (libmuse_j8.so presentes)
- ABI SM-J810 efetiva no aparelho: PENDENTE (teste no J8)
- Anúncio BLE: PENDENTE
- Descoberta no iPhone: PENDENTE
- Confirmação no J8: PENDENTE
- Persistência (reabrir/reiniciar): PENDENTE
- Conexão por IP pós-pareamento: PENDENTE

## Pendências
- [ ] Teste no Galaxy J8 real conforme protocolo acima; se falhar, abrir avaliação da Opção 2
- [ ] Commit identity gabriel@example.com (fake) — corrigir se Gabriel quiser
- [ ] Localizar portable/+protocols/ p/ recompilar core com fix do set_up() no .so
