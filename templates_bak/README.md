# Templates do Comunica Cultura Viva

Estrutura de telas em **HTML5 + CSS nativo** (sem dependências), espelhando a
**arquitetura de informação** de [`../06-estrutura.md`](../06-estrutura.md).

Servem como **referência de design** e como base para o tema do WordPress
(cada arquivo vira um template de tema).

## Arquivos

| Arquivo | Tela | Correspondente (06-estrutura.md) | Template WordPress |
|---|---|---|---|
| `home.html` | Home (5 zonas) | § 3 | `front-page.php` |
| `secao.html` | Arquivo de categoria (filtro + lista) | § 5 | `archive.php` / `category.php` |
| `item.html` | Item republicado (anatomia completa) | § 4 | `single.php` |
| `fontes.html` | Fontes monitoradas + feeds + ética | `03-fontes.md` | `page-fontes.php` |
| `participar.html` | Envio de item + "como republicar" + contato | `05-roadmap.md` § 2 | `page-participar.php` |
| `style.css` | Estilo compartilhado | — | `style.css` do tema |

## Como visualizar

Abra direto no navegador (clicar nos links), ou sirva localmente:

```bash
cd comunica-cultura-viva/templates
python3 -m http.server 8000
# depois abra http://localhost:8000/home.html
```

## Regras de projeto

- **HTML5 semântico:** `header`, `nav`, `main`, `article`, `section`, `aside`,
  `footer`, `figure`, `time`, `cite`.
- **Acessibilidade:** skip link, `aria-label`, `alt` em imagens, foco nos submenus.
- **Republicação ética (base do `item.html`):** cada item traz **título + resumo
  (não o texto integral) + crédito/fonte + link para a original com data de acesso**.
- **Imagens** usam `picsum.photos` como placeholder — troque pelas originais.
- **Cabeçalho e rodapé** se repetem nos três arquivos: no WordPress viram
  `get_header()` e `get_footer()`.

## Mapeamento para o WordPress

- **Categorias** → `02-categorias.md` (viram *category* em `secao.html`).
- **Fontes** → `03-fontes.md` (alimentam o filtro e o bloco "Navegue por fonte").
- **Campos `fonte` e `fonte_url`** → `04-guia-wordpress.md` § 4
  (no `item.html`, são o bloco "Crédito / fonte" e "Leia na original").
- **Status** (rascunho → revisão → aprovado → publicado) é **interno**, não aparece no `item.html` público.
