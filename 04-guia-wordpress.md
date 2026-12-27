# 04 — Guia de implantação no WordPress

Guia prático para colocar o **Comunica Cultura Viva** no ar. O WordPress é a base porque entrega
importação por RSS, múltiplos colaboradores, fila de aprovação e distribuição — o que o fluxo
editorial exige.

> **Nota de hospedagem:** o WordPress precisa de um host com **PHP + MySQL**. Não é possível
> hospedar um WordPress dentro do GitHub Pages (estático, como o AGETACO). Escolha um host
> (ver opções abaixo) e siga os passos.

---

## 1. Hospedagem (escolha uma)

| Opção | Quando usar |
|---|---|
| **Hostings nacionais** (HostGator, Locaweb, KingHost, etc.) | Simples, com suporte em pt-BR. |
| **VPS / cloud** (DigitalOcean, Hetzner) + **Managed WordPress** (Cloudways, Pantheon) | Mais controle e escala. |
| **WordPress.org (self-host)** | Instalação manual do WordPress. |

Recomenda-se **Managed WordPress** (ex.: Cloudways) para não gerenciar servidor.

**Domínio/URL sugerida:** `comunica.cultura-viva.org` (ou um subdomínio da Rede Cultura Viva).

---

## 2. Instalação

1. Instale o **WordPress** (a hospedagem costuma trazer "instalar com 1 clique").
2. Configure: **título = "Comunica Cultura Viva"**, **tagline = "Notícias, editais e cultura em rede"**.
3. Crie as **categorias** de [`02-categorias.md`](02-categorias.md).
4. Instale os **plugins** da seção 3.

---

## 3. Plugins essenciais

### 3.1 Importação por RSS — **RSS Import** (gratuito)
- Puxa os feeds de [`03-fontes.md`](03-fontes.md) e cria rascunhos.
- Configure **um "Import" por fonte**, cada um com sua **categoria** (ex.: feed do MinC →
  categoria *Políticas culturais*).
- **Regras de importação (importante para a ética):**
  - **Título:** o título original.
  - **Resumo:** use o *description/summary* do item — **não** o conteúdo integral.
  - **Crédito/autor:** defina um autor "Fonte: <nome>" e um **campo customizado** `fonte`.
  - **Link original:** guarde a URL no campo customizado `fonte_url` (e a **data de acesso**).
  - **Imagem:** puxe a imagem original do item (feature image).
- **Frequência:** defina o **cron** (ex.: a cada 6h ou 12h).

### 3.2 Fila de aprovação — **RP PublishPress** (freemium)
- Cria um **fluxo de publicação**: `Rascunho → Em revisão → Aprovado → Publicado`.
- Permite **múltiplos revisores** e aprovação **antes da publicação** (etapa 5 do fluxo).
- Alternativas: **Edit Flow** + **Publish Review** (100% gratuito), ou o próprio fluxo de
  papéis do WordPress (rascunho + revisão).

### 3.3 Distribuição em redes — **Publicize (Jetpack)** ou **Social Media Auto-Post**
- Ao **publicar**, distribui automaticamente para **Facebook, Instagram, X, etc.**
- (Etapa 6 do fluxo: distribuir.)

### 3.4 Apoio
- **Otimização de imagens:** **ShortPixel** (reduz peso das imagens).
- **SEO:** **RankMath** ou **Yoast**.
- **Segurança:** **Wordfence** + **Limit Login Attempts**.
- **Backup:** **UpdraftPlus** (backup automático).
- **Arquivos/documentos:** **Nextcloud** (ver roadmap) ou um plugin de biblioteca de mídia.

---

## 4. Campos customizados (para a republicação ética)

Adicione dois campos por item (via **ACF** ou **Custom Fields**):

| Campo | Conteúdo | Exemplo |
|---|---|---|
| `fonte` | Nome da fonte + crédito | `MinC · Agência Brasil` |
| `fonte_url` | Link para a original + data de acesso | `https://… (acesso em 27/12/2026)` |

Assim, **todo** item republicado carrega **crédito + link original** automaticamente.

---

## 5. Configuração por fonte (exemplo)

| Fonte (feed) | RSS | Categoria | Autor no item |
|---|---|---|---|
| MinC | `…/rss/search?q=Ministério da Cultura…` | Políticas culturais | `Fonte: MinC` |
| MMA | `…/rss/search?q=Ministério do Meio Ambiente…` | Meio ambiente | `Fonte: MMA` |
| Turismo | `…/rss/search?q=Ministério do Turismo…` | Turismo e cultura | `Fonte: Ministério do Turismo` |
| SAV/FSA | `…/rss/search?q=SAV produção audiovisual ANCINE…` | Audiovisual | `Fonte: SAV/FSA` |
| Cultura Viva | `…/rss/search?q=Cultura Viva Pontos de Cultura…` | Cultura Viva | `Fonte: Cultura Viva` |

*(Copie os feeds prontos da tabela em [`03-fontes.md`](03-fontes.md).)*

---

## 6. Colaboradores e papéis

| Papel | Quem | Acesso |
|---|---|---|
| **Administrador** | gestão do portal | configura fontes, categorias, plugins, cron |
| **Editor** | curadoria | aprova/retira itens |
| **Revisor** | segundo par de olhos | revisa antes de publicar |
| **Autor** | produção | cria itens manuais |
| **Contribuidor** | Pontos e Pontões | sugerem itens (roadmap) |

---

## 7. API REST e integrações

- O **WordPress expõe API REST** nativamente (`/wp-json/wp/v2/posts`), base para:
  - distribuir para o **site institucional da AGETACO** (puxar itens aprovados);
  - alimentar a **Rede Cultura Viva**;
  - futura integração com **ActivityPub** (Fediverso).

---

## 8. Checklist de go-live

- [ ] WordPress instalado e categorias criadas
- [ ] Plugins de RSS, fila e distribuição instalados
- [ ] Um "Import" RSS por fonte, cada um na categoria certa
- [ ] Campos `fonte` e `fonte_url` configurados
- [ ] Cron de importação definido
- [ ] Fluxo de aprovação (rascunho → revisão → aprovado → publicado)
- [ ] Distribuição em redes conectada
- [ ] Backup automático ativo
- [ ] Domínio/URL definido
- [ ] Primeiros itens importados e aprovados
