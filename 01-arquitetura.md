# 01 — Arquitetura do Comunica Cultura Viva

## 1. As três camadas

```
        ┌───────────────────────────────────────────────┐
        │  3. DISTRIBUIÇÃO                               │
        │  AGETACO · Raízes do Cerrado · Redes sociais    │
        │  Rede Cultura Viva                               │
        └───────────────────────────▲─────────────────────┘
                                    │ publica e distribui
        ┌───────────────────────────┴─────────────────────┐
        │  1. CENTRAL DE COMUNICAÇÃO                       │
        │  COMUNICA CULTURA VIVA                            │
        │  agregação · curadoria editorial · distribuição   │
        └───────────────────────────▲─────────────────────┘
                                    │ agrega e classifica
        ┌───────────────────────────┴─────────────────────┐
        │  2. FONTES DE INFORMAÇÃO                         │
        │  MinC · gov.br · MMA · Turismo · SAV/FSA ·       │
        │  Redes de Pontos de Cultura                      │
        └──────────────────────────────────────────────────┘
```

- **Camada 1 — Central de comunicação (Comunica Cultura Viva):** o portal. Recebe,
  organiza, aprova e distribui. É o coração do sistema.
- **Camada 2 — Fontes de informação:** os canais oficiais de onde vêm as notícias
  (ver [`03-fontes.md`](03-fontes.md)).
- **Camada 3 — Distribuição:** os destinos onde a curada chega (AGETACO, Raízes do
  Cerrado, redes sociais, Rede Cultura Viva).

---

## 2. Fluxo editorial (o coração do sistema)

O fluxo transforma uma publicação de uma fonte em um item curado, aprovado e distribuído.

```
 1. DETECTAR        2. IMPORTAR        3. IDENTIFICAR      4. CLASSIFICAR
  novidade na        título, resumo,   de qual fonte       por categoria
  fonte              data, imagem e    veio o item         (Cultura Viva,
                    endereço original                      Audiovisual, …)
      │                  │                │                    │
      ▼                  ▼                ▼                    ▼
 5. APROVAR         6. PUBLICAR E DISTRIBUIR
  fila editorial   site + redes + AGETACO + Raízes do Cerrado + Rede Cultura Viva
```

| Etapa | O que acontece | Onde (WordPress) |
|---|---|---|
| **1. Detectar** | O sistema verifica as fontes e encontra publicações novas. | **RSS Import** (cron) |
| **2. Importar** | Traz **título, resumo, data, imagem e o endereço original** — *não* o texto integral. | **RSS Import** |
| **3. Identificar** | Marca **a fonte** (MinC, MMA, SAV/FSA, …). | campo "fonte" |
| **4. Classificar** | Atribui a **categoria** (ver [`02-categorias.md`](02-categorias.md)). | **RSS Import** (regra por fonte) |
| **5. Aprovar** | Um editor **revisa e aprova** antes de publicar. | **RP PublishPress** / fila |
| **6. Distribuir** | Publica no portal e **distribui** nas redes e na rede. | plugin social + API |

> A **fila de aprovação** (etapa 5) é o que diferencia uma *curadoria* de um *espelho automático*.
> Ela evita que o portal repita conteúdo de péssima qualidade, desatualizado ou que fira
> a ética da republicação.

---

## 3. Monitoramento de notícias e editais

- O sistema **verifica periodicamente** as fontes cadastradas (via **cron** + **RSS Import**).
- Identifica **novas publicações** e as apresenta em uma **fila para aprovação**.
- **Editais** têm prioridade: quando uma fonte publica edital, o item entra na fila marcado
  com a **data-limite de inscrição** (se disponível), para não passar da janela.

**Fonte de RSS universal:** para fontes que **não têm feed próprio**, use o
**Google News RSS** (qualquer assunto vira feed). Exemplo:
`https://news.google.com/rss/search?q=Minist%C3%A9rio+da+Cultura&hl=pt-BR&gl=BR&ceid=BR:pt-419`
(ver exemplos prontos em [`03-fontes.md`](03-fontes.md) e [`04-guia-wordpress.md`](04-guia-wordpress.md)).

---

## 4. Ética da republicação

- **Republicar ≠ copiar.** Cada item traz **título + resumo + crédito + link original**.
- **Crédito:** nome da fonte e, quando houver, do autor.
- **Direitos autorais:** respeite as condições de cada fonte. Conteúdo livre/aberto (Creative
  Commons, domínio público) pode ser reutilizado com mais liberdade.
- **Link sempre para a original**, com data de acesso.

---

## 5. Papéis editoriais

| Papel | Responsabilidade |
|---|---|
| **Administrador** | Configura fontes, categorias, plugins e o cron. |
| **Editor** | Aprova/retira itens; define a curadoria. |
| **Revisor** | Revisa antes da aprovação final (segundo par de olhos). |
| **Autor** | Cria itens manuais (curadoria própria, notas, reportagens). |
| **Contribuidor** | Sugere itens (Pontos e Pontões podem enviar — ver roadmap). |
