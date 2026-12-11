---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "02-PROJETOS/Muse-Gadget-J8/04-validacao/validacao-ci.md"
migrado_em: 2026-12-11
---

# Validação CI — Muse Gadget J8

## Run 7 — SUCESSO (10/12/2026)

- **Commit SHA:** 8f1e53a3c697b9a110fcdb2f2de1397c8a62a450
- **Run CI:** 48464175385
- **Tempo de build:** 51s
- **APK gerado:** Muse-J8-v2-pairing-fixed.apk (174.069 bytes)
- **SHA-256 APK:** E2CF94E8FB1D9A58F46EC7B6123981F90C477330E4A444CC6C384F37A2F1B3F3

## Verificações

- [x] **apksigner verify** — OK (build-tools/36.0.0, full path)
- [x] **ABIs no APK** — arm64-v8a + armeabi-v7a (libmuse_j8.so presentes)
- [ ] **ABI SM-J810 efetiva** — PENDENTE (teste no J8)
- [ ] **Anúncio BLE** — PENDENTE
- [ ] **Descoberta no iPhone** — PENDENTE
- [ ] **Confirmação no J8** — PENDENTE
- [ ] **Persistência (reabrir/reiniciar)** — PENDENTE
- [ ] **Conexão por IP pós-pareamento** — PENDENTE

## Histórico de Runs

| Run | ID | Status | Observação |
|-----|-----|--------|------------|
| 1 | 48455022601 | FALHOU | Sem gradlew wrapper no repo |
| 2 | 48455411799 | FALHOU | Gradle 8.5 < AGP 8.13.2 |
| 3 | 48458571773 | FALHOU | Wrapper gerado com Gradle 9.9.3 incompatível |
| 4 | 48460256606 | FALHOU | Build (gradlew caseiro POSIX) |
| 5 | 48460395394 | FALHOU | ./gradlew Permission denied + script bash em sh=dash |
| 6 | 48463675154 | PARCIAL | Build OK, verify falhou (apksigner fora do PATH) |
| 7 | 48464175385 | **SUCESSO** | apksigner full-path build-tools/36.0.0 |

## Próximos Passos

1. Testar APK no Galaxy J8 real (SM-J810)
2. Validar pareamento BLE com iPhone
3. Confirmar persistência após reinicialização
4. Se falhar nativo: avaliar Opção 2 (importação de estado) ou Opção 3 (ponte BLE)