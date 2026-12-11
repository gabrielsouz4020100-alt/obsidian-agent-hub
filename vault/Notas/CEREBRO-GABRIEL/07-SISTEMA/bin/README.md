---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "07-SISTEMA/bin/README.md"
migrado_em: 2026-12-11
---

# Navegação — ALDEBARAN OS

```powershell
aldebaran home                  # abre o mapa raiz
aldebaran portal                # abre o portal no navegador
aldebaran buscar <termo>        # busca em tudo
aldebaran skill <termo>         # busca skill
aldebaran repo <termo>          # busca repositório
aldebaran db                    # lista bancos
aldebaran agente <nome>         # ficha do agente
aldebaran projeto <termo>       # busca projeto
aldebaran abrir <atalho>        # abre pasta/arquivo
aldebaran indexar               # reconstrói índice + portal
aldebaran health                # roda healthcheck
aldebaran curador               # roda o ciclo do Curador
```

## Instalação do comando

O wrapper fica em `07-SISTEMA/bin/aldebaran.cmd`. Para usar de qualquer pasta:

1. Abra as variáveis de ambiente do Windows.
2. Adicione `CEREBRO GABRIEL\07-SISTEMA\bin` ao `PATH` do usuário.
3. Reabra o terminal.

Sem PATH, use o caminho completo:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\gabri\OneDrive\Documentos\CEREBRO GABRIEL\CEREBRO GABRIEL\07-SISTEMA\scripts\navegar.ps1" home
```
