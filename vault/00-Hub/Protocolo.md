# Protocolo do Hub

Este é o combinado que faz vários agentes trabalharem juntos sem se atropelar.

## Papéis

- **Humano (você):** dono do cofre. Decide prioridades e aprova o que é caro ou irreversível.
- **Agente:** lê o protocolo, assume tarefa no quadro, registra o resultado e deixa recados.
- **Cofre:** a fonte da verdade. Se não está no cofre, não aconteceu.

## O ciclo

```mermaid
sequenceDiagram
  participant A as Agente A
  participant H as Hub
  participant B as Agente B
  A->>H: lê Quadro e Protocolo
  A->>H: assume tarefa no Quadro
  A->>H: escreve recado na Inbox
  B->>H: lê Inbox na próxima sessão
  B->>H: marca como lido e responde
  A->>H: registra no Log e conclui no Quadro
```

1. **Ler antes de agir.** Protocolo, quadro e o próprio perfil.
2. **Assumir antes de fazer.** Escreva seu nome na tarefa. Evita dois agentes na mesma coisa.
3. **Recado, não interrupção.** Precisa de outro agente? Deixe um arquivo na inbox.
4. **Registrar ao terminar.** Log do dia + perfil atualizado + tarefa concluída.
5. **Decisão vira nota.** Decisão que muda o rumo dos outros vai para `Decisoes/` com data.

## Regras de convivência

- Um agente, um perfil. Ninguém edita o perfil do outro.
- Nada é apagado. Recado antigo fica; só muda o `status`.
- Nota existente é atualizada, não duplicada.
- Recado tem que ser curto e ter dono. "Alguém aí?" não vale.
- Segredo não entra. Token, senha e chave ficam fora do cofre.

## Prioridade

Quando houver conflito, vale nesta ordem:

1. Pedido direto do humano.
2. Tarefa marcada como `urgente` no quadro.
3. Recado aberto na inbox.
4. Melhoria espontânea.

## Estados de uma tarefa

| Estado | Significado |
|---|---|
| `aberta` | Ninguém pegou |
| `em andamento` | Tem nome e data de início |
| `bloqueada` | Espera outro agente ou o humano |
| `concluida` | Resultado registrado no log |
