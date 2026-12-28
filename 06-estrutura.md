# 06 — Estrutura de comunicação do site

Como o **Comunica Cultura Viva** se organiza como **site**: o mapa de páginas, o menu de
navegação, as zonas de cada tela e a **anatomia de um item** republicado. É a tradução em
telas do fluxo editorial de [`01-arquitetura.md`](01-arquitetura.md), usando as categorias
de [`02-categorias.md`](02-categorias.md) e as fontes de [`03-fontes.md`](03-fontes.md).

> Regra central do site: **mostrar a curadoria, não ser espelho.** Cada item é
> **título + resumo + crédito + link para a original** (ver ética da republicação).

---

## 1. Mapa do site (sitemap)

```
/  Início (home)
├── Cultura Viva
│   ├── Pontos de Cultura
│   ├── Pontões de Cultura
│   └── Teias / Encontros
├── Editais e oportunidades
├── Audiovisual
│   ├── SAV / FSA
│   └── ANCINE
├── Políticas culturais
├── Meio ambiente
├── Turismo e cultura
├── Cultura Digital
│   ├── Mídia livre
│   └── Software livre
├── Goiás e Centro-Oeste
├── Fontes                (quem são e como são monitoradas)
├── Como republicar       (ética + campo de crédito)
├── Participar / Contato  (Pontos, Pontões, rede)
└── Busca
```

- **Seções de conteúdo** = categorias de [`02-categorias.md`](02-categorias.md).
- **Páginas institucionais** (Fontes, Como republicar, Participar/Contato) são fixas: não
  viram itens de newsfeed.
- **Busca** deve filtrar por categoria, fonte, data e termo.

---

## 2. Menu de navegação

O menu principal deve ter **6 a 7 itens**; o resto vai em submenus, para a barra não estourar.

```
[ Início ]  [ Cultura Viva ▾ ]  [ Editais ]  [ Audiovisual ]  [ Mais ▾ ]  [ Fontes ]  [ Participar ]  [ 🔍 ]
```

| Menu principal | Submenu / conteúdo |
|---|---|
| **Início** | home |
| **Cultura Viva ▾** | Pontos · Pontões · Teias |
| **Editais** | seção Editais e oportunidades |
| **Audiovisual** | SAV/FSA · ANCINE |
| **Mais ▾** | Políticas · Meio ambiente · Turismo · Cultura Digital · Centro-Oeste |
| **Fontes** | página de fontes + feeds |
| **Participar** | enviar item / contato / sobre a rede |
| **🔍** | busca |

- **Cultura Viva** e **Goiás e Centro-Oeste** ganham **prioridade de destaque** na home
  (regra de [`02-categorias.md`](02-categorias.md)).
- **Menu mobile:** vira lista/hambrúrguer; a busca fica acessível por botão.

---

## 3. Zonas da home

```
┌──────────────────────────────────────────────────────────────┐
│ CABEÇALHO  logo · menu principal · busca                       │
├──────────────────────────────────────────────────────────────┤
│ DESTAQUE (1 item)  item da vez — prioridade: Goiás/Centro-Oeste│
├───────────────────────────────────────┬──────────────────────┤
│ ÚLTIMAS CURADAS (lista recente)        │ LATERAL:              │
│  • item · resumo · fonte · data        │  • Editais com prazo  │
│  • item · resumo · fonte · data        │  • Navegue por fonte  │
│  • item · resumo · fonte · data        │  • Redes / participe   │
├───────────────────────────────────────┴──────────────────────┤
│ EDITAIS COM PRAZO  (lista ordenada por data-limite)           │
├──────────────────────────────────────────────────────────────┤
│ RODAPÉ  sobre · fontes · como republicar · contato · redes     │
└──────────────────────────────────────────────────────────────┘
```

- **Destaque** e **Últimas curadas** puxam itens **aprovados** (só o status *publicado*).
- **Editais com prazo** é a zona de maior valor de rede: ordena por **data-limite**,
  destacando as que encerram em breve (evita passar da janela — ver fluxo, etapa 3).
- **Lateral** dá acesso rápido às fontes e à rede (camada 3 de [`01-arquitetura.md`](01-arquitetura.md)).

---

## 4. Anatomia de um item republicado

Toda tela de item segue este esqueleto — a base da republicação ética:

| Parte | Conteúdo | Origem |
|---|---|---|
| **Título** | título original | item do feed |
| **Imagem de destaque** | imagem original (quando houver) | item do feed |
| **Resumo** | resumo/descrição — **não o texto integral** | campo `description` |
| **Nota do curador** *(opcional)* | 1-2 linhas de contexto/por que curamos | curadoria |
| **Fonte (crédito)** | nome da fonte e, quando houver, do autor | campo `fonte` |
| **Link "leia na original"** | URL original + **data de acesso** | campo `fonte_url` |
| **Categoria principal** | uma, para filtro limpo | [`02-categorias.md`](02-categorias.md) |
| **Tags** | cruzamentos (`cerrado`, `pcd`, `indígena`, `região`) | tags |
| **Data da publicação** | data original da fonte | item do feed |
| **Data-limite** *(só editais)* | prazo de inscrição, em destaque | item do feed |
| **Status** | rascunho → em revisão → aprovado → publicado | fluxo editorial |

> No WordPress, `fonte` e `fonte_url` viram **campos customizados** (ver
> [`04-guia-wordpress.md`](04-guia-wordpress.md), seção 4). Assim **todo** item carrega
> crédito + link original automaticamente.

---

## 5. Tipos de tela (templates)

| Tela | Tipo (WordPress) | Para quê |
|---|---|---|
| **Home** | página | vitrine da curadoria |
| **Seção por categoria** | arquivo de categoria | lista + filtro de uma categoria |
| **Item / post** | post | um item republicado |
| **Fontes** | página | quem são as fontes e seus feeds |
| **Como republicar** | página | ética + campo de crédito |
| **Participar / Contato** | página + formulário | receber itens de Pontos/Pontões (roadmap) |
| **Busca** | resultado de busca | busca por termo/categoria/fonte/data |

- **Recomenda-se NÃO criar tipo de conteúdo (CPT) para "Edital":** usar **post + campo
  `data_limite`** mantém a arquitetura simples e o fluxo uniforme. (Critério de arquitetura
  limpa — sem dependência extra.)
- **Participar** começa como formulário de sugestão; vira conta de *Contribuidor* na Fase 2
  (ver [`05-roadmap.md`](05-roadmap.md)).

---

## 6. Nomenclatura e URLs

- **URLs limpas:** `/categoria/slug-do-item/` (ex.: `/editais-educação/edital-xxx/`).
- **Slug do item** = slug do **título original** (sem acento, com hífen).
- **Slug de categoria** = nome curto da categoria (ex.: `cultura-viva`, `editais`, `audiovisual`).
- **Redirecionamento:** cada item aponta **sempre** para a original, com "leia na original".
- **Tags** em minúsculas, com hífen, sem acento (`cerrado`, `pcd`, `indigena`).

---

## 7. Saída de distribuição (camada 3)

A partir da tela publicada, o item **distribui** — etapa 6 do fluxo:

```
  ITEM PUBLICADO  ──►  Comunica Cultura Viva (portal)
        │
        ├─► Redes sociais (Facebook, Instagram, X)   via Publicize
        ├─► AGETACO (site institucional, via API REST)
        ├─► Raízes do Cerrado
        └─► Rede Cultura Viva
```

- **API REST** (`/wp-json/wp/v2/posts`) é a base para alimentar AGETACO e a Rede (ver
  [`04-guia-wordpress.md`](04-guia-wordpress.md), seção 7).
- **ActivityPub** é a integração futura com o Fediverso (ver [`05-roadmap.md`](05-roadmap.md)).

---

## 8. Checklist de estrutura

- [ ] Mapa do site (seções + páginas institucionais) definido
- [ ] Menu principal (6–7 itens) montado, com submenu em mobile
- [ ] Home com 5 zonas (destaque · últimas · editais com prazo · fontes · rodapé)
- [ ] Template de item com crédito + link original + data de acesso
- [ ] Campos `fonte` e `fonte_url` ativos em todos os itens
- [ ] URLs limpas com slug por categoria
- [ ] Busca filtrando por categoria, fonte e data
- [ ] Saída de distribuição conectada (redes + API para AGETACO/Rede)

---

## Próximos passos

1. Traduzir o **mapa do site** em páginas e categorias no WordPress (seção 2–3).
2. Montar o **template de item** com os campos `fonte` e `fonte_url` (seção 4).
3. Definir a **home** com as 5 zonas e a prioridade de Goiás/Centro-Oeste.

> Documentos vizinhos:
> [`01-arquitetura`](01-arquitetura.md) ·
> [`02-categorias`](02-categorias.md) ·
> [`03-fontes`](03-fontes.md) ·
> [`04-guia-wordpress`](04-guia-wordpress.md) ·
> [`05-roadmap`](05-roadmap.md)
