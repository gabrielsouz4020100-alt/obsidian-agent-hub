---
tipo: nota-migrada
origem: CEREBRO-GABRIEL
origem_rel: "04-RECURSOS/BANCOS.md"
migrado_em: 2026-12-11
---

# Bancos de dados — mapa

> Gerado por `indexar.py` em 2026-12-05 22:57. Edite `07-SISTEMA/dados/bancos.json`.

| Banco | Tipo | Caminho | Risco | Ação |
|---|---|---|---|---|
| **agent-data.db** | SQLite | `C:\Users\gabri\OpenBot\Shared\Data\agent-data.db` | alto | somente leitura; documentar schema antes de qualquer escrita |
| **openbot.db** | SQLite | `C:\Users\gabri\AppData\Roaming\OpenBot\openbot.db` | alto | não tocar; app em execução mantém WAL |
| **state_5.sqlite** | SQLite | `C:\Users\gabri\.codex\state_5.sqlite` | alto | somente leitura |
| **memories_v2_1.sqlite** | SQLite | `C:\Users\gabri\.codex\memories_v2_1.sqlite` | alto | somente leitura |
| **catalogo.json** | JSON | `C:\Users\gabri\skills-db\catalogo.json` | baixo | fonte do índice; reindexar com build.ps1 quando instalar skill |
| **aldebaran.db** | SQLite | `07-SISTEMA/db/aldebaran.db` | baixo | gerado por indexar.py; pode ser apagado e reconstruído |

## Regra

Banco de outro aplicativo é **somente leitura**. Escrita exige backup, aprovação e teste em cópia.
