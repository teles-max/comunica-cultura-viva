# Comunica Cultura Viva

**Central de comunicação, curadoria e circulação de notícias culturais da Rede Cultura Viva.**

O **Comunica Cultura Viva** é a peça que *republica, organiza e distribui* notícias, editais,
políticas públicas, oportunidades e informações da cultura brasileira — em rede, a serviço dos
Pontos e Pontões de Cultura.

Ele é **distinto da AGETACO**: a AGETACO mantém o **site institucional**; o Comunica Cultura Viva
é o **portal de conteúdo**. Separar as duas funções mantém a identidade institucional da AGETACO
intocada e evita que ela vire um portal genérico de notícias.

---

## As três camadas

1. **Central de comunicação** — *Comunica Cultura Viva*.
   Portal de notícias, editais, políticas públicas, oportunidades e informações da cultura brasileira.
   **Agregação, curadoria editorial e distribuição** de conteúdo.

2. **Fontes de informação** — de onde vêm as notícias:
   Ministério da Cultura (MinC), gov.br, Ministério do Meio Ambiente (MMA),
   Ministério do Turismo, SAV / FSA, redes de Pontos de Cultura.

3. **Distribuição** — para onde vai:
   AGETACO, Raízes do Cerrado, redes sociais e a Rede Cultura Viva.

---

## Regra de ouro da republicação

> **Republicar não é copiar.** O item republicado traz **título + resumo + crédito (fonte/autor) +
> link para a publicação original**. Cada fonte tem suas condições; respeite-as.

Isso protege a autoria original e mantém o portal como uma **curadoria**, não como espelho.

---

## Tecnologia escolhida

**WordPress** é a base do Comunica Cultura Viva, porque ele entrega o que o fluxo editorial precisa:

- Importação automática de notícias por **RSS**;
- Organização por **fonte, assunto e território**;
- **Múltiplos colaboradores**;
- Publicação **automática ou mediante aprovação editorial**;
- **Distribuição** em redes sociais;
- **API REST** para futuras integrações.

> **Por que não Jekyll neste projeto?** Jekyll é estático (uma "fotografia" no momento do build):
> ele não monitora fontes nem mantém uma fila de aprovação em tempo real. O Jekyll serve bem ao
> **site institucional da AGETACO**; o Comunica Cultura Viva precisa de dinâmica — por isso WordPress.

---

## Documentos

| Arquivo | Conteúdo |
|---|---|
| [`01-arquitetura.md`](01-arquitetura.md) | As três camadas e o **fluxo editorial** (monitoramento → aprovação → distribuição). |
| [`02-categorias.md`](02-categorias.md) | Estrutura de **categorias** do portal. |
| [`03-fontes.md`](03-fontes.md) | Lista de **fontes** com links, feeds RSS e categoria sugerida. |
| [`04-guia-wordpress.md`](04-guia-wordpress.md) | **Guia de implantação** no WordPress (plugins, RSS Import, fila de aprovação, distribuição). |
| [`05-roadmap.md`](05-roadmap.md) | Próximos passos e a evolução para **agência colaborativa de notícias**. |
| [`06-estrutura.md`](06-estrutura.md) | **Arquitetura de informação do site**: mapa do site, menu, zonas, anatomia do item e saída de distribuição. |

---

## Referências

- [Portal Cultura Viva](https://www.gov.br/cultura/pt-br/assuntos/cultura-viva)
- [Ministério da Cultura (MinC)](https://www.gov.br/cultura)

## Histórico
- 2026-12-29 — Cada notícia passa a ter `regiao`/`estado` (`static/noticias.json`, 15 itens nas 5 regiões). A home ganhou **faixa de 5 regiões** (cor própria + contagem), **etiqueta "Região · UF"** em cada card, **destaques em rodízio** (1 por região) e **filtro por região e estado** — sem bibliotecas e respeitando `prefers-reduced-motion` (`regiao.js`, `regiao.css`).
- 2026-12-28 — Adicionada a **arquitetura de informação do site** (`06-estrutura.md`).
- 2026-12-27 — Versão inicial da arquitetura e do guia de WordPress.
