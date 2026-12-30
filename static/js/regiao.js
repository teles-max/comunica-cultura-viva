// static/js/regiao.js
// ---------------------------------------------------------------------------
// Faixa de regiões, destaques em rodízio (1 item por região), etiqueta
// "Região · UF" em cada card e filtro por região + estado.
//
// - Carrega ../static/noticias.json (via fetch). Sem fetch (ex.: file://),
//   mantém os itens de fallback que já vêm no HTML (progressive enhancement).
// - SEM bibliotecas externas (só API do navegador).
// - Respeita prefers-reduced-motion: sem rodízio automático e sem transições
//   (a JS desliga o rodízio; o CSS desliga as transições).
// - O conteúdo dos cards NÃO é inventado: título/resumo/fonte vêm do item;
//   a faixa, os destaques e as etiquetas são derivadas dos campos regiao/estado.
// ---------------------------------------------------------------------------

(function () {
  "use strict";

  // --- 1) Configuração das 5 regiões: nome + cor própria ------------------
  // As cores foram escolhidas para ter contraste >= 4,5:1 com texto branco
  // (verificado para a faixa, os botões e as etiquetas "Região · UF").
  var REGIOES = [
    { nome: "Norte",        cor: "#136d3a" }, // verde (Norte/Amazônia)
    { nome: "Nordeste",     cor: "#a85d0e" }, // âmbar (Nordeste)
    { nome: "Centro-Oeste", cor: "#b5462b" }, // terracota (marca / prioridade)
    { nome: "Sudeste",      cor: "#0f4c66" }, // azul (Sudeste)
    { nome: "Sul",          cor: "#5e3a8c" }, // roxo (Sul)
    { nome: "Nacional",     cor: "#4a453d" }  // cinza (abrangência nacional)
  ];
  var COR_REGIAO = {};
  REGIOES.forEach(function (r) { COR_REGIAO[r.nome] = r.cor; });
  var COR_NEUTRA = "#4a453d"; // botão "Todas"

  var URL_DADOS = "../static/noticias.json";
  var SEG_RODIZIO = 5000; // 5s por destaque

  // --- 2) Detecta preferência de movimento reduzido ----------------------
  var mqReduzido = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  var movimentoReduzido = mqReduzido ? mqReduzido.matches : false;

  // --- 3) Helpers --------------------------------------------------------
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  // Escapa texto para injetar em innerHTML com segurança.
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function corDe(regiao) { return COR_REGIAO[regiao] || COR_NEUTRA; }

  // Data ISO "AAAA-MM-DD" -> "DD/MM/AAAA"
  function dataBR(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }

  // --- 4) Estado global --------------------------------------------------
  var NOTICIAS = [];
  var filtroRegiao = "";  // "" = todas as regiões
  var filtroEstado = "";  // "" = todos os estados
  var indiceRodizio = 0;
  var timerRodizio = null;
  var rodizioPausado = false;

  // Contagem de itens por campo (região, estado).
  function contarPor(chave, lista) {
    var mapa = {};
    (lista || NOTICIAS).forEach(function (n) {
      var k = n[chave] || "";
      mapa[k] = (mapa[k] || 0) + 1;
    });
    return mapa;
  }

  // Itens já filtrados por região + estado, ordenados por data (mais recente).
  function listaFiltrada() {
    var itens = NOTICIAS.filter(function (n) {
      var okRegiao = !filtroRegiao || n.regiao === filtroRegiao;
      var okEstado = !filtroEstado || n.estado === filtroEstado;
      return okRegiao && okEstado;
    });
    return itens.sort(function (a, b) {
      return (a.data || "").localeCompare(b.data || ""); // mais antigo -> mais novo
    }).reverse();
  }

  // --- 5) Etiqueta "Região · UF" ----------------------------------------
  // Usada em TODOS os cards (faixa, rodízio e últimas curadas).
  function etiquetaRegiao(n) {
    var cor = corDe(n.regiao);
    var uf = n.estado || "";
    // O texto visível é "Região · UF"; o nome do estado vai em aria-label/title.
    return (
      '<span class="etiqueta-regiao" style="--cor-regiao:' + cor + '" ' +
      'title="' + esc((n.regiao || "") + " · " + (n.estado_nome || uf)) + '" ' +
      'aria-label="' + esc((n.regiao || "") + ", " + (n.estado_nome || uf)) + '">' +
      esc(n.regiao || "?") + " · " + esc(uf) +
      "</span>"
    );
  }

  // --- 6) Card reutilizável ---------------------------------------------
  // variante "rodizio" (destaque grande, vertical + faixa de cor da região)
  // | "lista" (compacto, imagem à esquerda)
  function cardHTML(n, variante) {
    var cor = corDe(n.regiao);
    var corFaixa = variante === "rodizio"
      ? '<span class="cor-regiao" aria-hidden="true"></span>'
      : "";
    var html =
      '<article class="card ' + (variante === "rodizio" ? "card-rodizio" : "") + '" ' +
      'style="--cor-regiao:' + cor + '" data-regiao="' + esc(n.regiao || "") + '" ' +
      'data-estado="' + esc(n.estado || "") + '">' +
        '<figure>' +
          '<img src="' + esc(n.imagem || "") + '" alt="" loading="lazy">' +
          corFaixa +
        "</figure>" +
        '<div class="corpo">' +
          '<div class="linha-etiqueta">' +
            etiquetaRegiao(n) +
            '<span class="chip">' + esc(n.categoria || "") + "</span>" +
          "</div>" +
          "<h3><a href=\"item.html\">" + esc(n.titulo) + "</a></h3>" +
          '<p class="resumo">' + esc(n.resumo) + "</p>" +
          '<div class="metadados">' +
            '<span class="fonte">Fonte: ' + esc(n.fonte || "") + "</span>" +
            (n.prazo
              ? '<span class="prazo">Prazo: ' + esc(dataBR(n.prazo)) + "</span>"
              : "") +
            "<span><time datetime=\"" + esc(n.data || "") + "\">" +
              esc(dataBR(n.data)) +
            "</time></span>" +
            '<a href="item.html">Leia na original &rarr;</a>' +
          "</div>" +
        "</div>" +
      "</article>";
    return html;
  }

  // --- 7) Faixa de regiões (botões com nome, cor e contagem) ------------
  function botaoRegiao(regiao, label, total, ativo) {
    var cor = regiao ? corDe(regiao) : COR_NEUTRA;
    var ariaSel = ativo ? "true" : "false";
    var classe = "regiao-btn" + (ativo ? " is-ativa" : "") + (regiao ? "" : " regiao-todas");
    return (
      '<button type="button" class="' + classe + '" ' +
      'data-regiao="' + esc(regiao || "") + '" aria-pressed="' + ariaSel + '" ' +
      'style="--cor-regiao:' + cor + '">' +
        '<span class="regiao-nome">' + esc(label) + "</span>" +
        '<span class="regiao-conta">' + total + "</span>" +
      "</button>"
    );
  }

  function renderFaixa() {
    var faixa = $("#faixa-regioes");
    if (!faixa) return;
    var contagem = contarPor("regiao");
    var html = "";

    // Botão "Todas" (reseta o filtro) + uma por região, na ordem canônica.
    html += botaoRegiao("", "Todas", NOTICIAS.length, filtroRegiao === "");
    REGIOES.forEach(function (r) {
      html += botaoRegiao(r.nome, r.nome, contagem[r.nome] || 0, filtroRegiao === r.nome);
    });
    faixa.innerHTML = html;

    $all(".regiao-btn", faixa).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var regiao = btn.getAttribute("data-regiao") || "";
        selecionarRegiao(regiao);
      });
    });
  }

  // Altera o filtro de região, reseta o estado (estados são regionais) e
  // re-renderiza tudo. Também aponta o rodízio para o card da região.
  function selecionarRegiao(regiao) {
    if (filtroRegiao === regiao && regiao !== "") {
      // clicar na região já ativa a desativa (volta para "Todas")
      regiao = "";
    }
    filtroRegiao = regiao;
    filtroEstado = "";
    var sel = $("#estado");
    if (sel) sel.value = "";
    atualizarRodizioParaRegiao(regiao);
    renderFaixa();
    renderEstadoSelect();
    renderLista();
  }

  // --- 8) Filtro por estado (select) ------------------------------------
  // Popula o select com os estados da região selecionada (ou todos).
  function renderEstadoSelect() {
    var sel = $("#estado");
    if (!sel) return;
    var base = filtroRegiao
      ? NOTICIAS.filter(function (n) { return n.regiao === filtroRegiao; })
      : NOTICIAS;
    var mapa = {};
    base.forEach(function (n) {
      if (!n.estado) return;
      mapa[n.estado] = n.estado_nome || n.estado;
    });
    var uf = Object.keys(mapa).sort();
    var html = '<option value="">Todos os estados' +
      (filtroRegiao ? " (" + esc(filtroRegiao) + ")" : "") + "</option>";
    uf.forEach(function (code) {
      html += '<option value="' + esc(code) + '" ' +
        (code === filtroEstado ? "selected" : "") + ">" +
        esc(mapa[code]) + " (" + esc(code) + ")</option>";
    });
    sel.innerHTML = html;
  }

  function selecionarEstado(estado) {
    filtroEstado = estado || "";
    renderLista();
  }

  // --- 9) Lista "Últimas curadas" (filtrável) ---------------------------
  function renderLista() {
    var lista = $("#lista-curadas");
    if (!lista) return;
    var itens = listaFiltrada();

    if (itens.length === 0) {
      lista.innerHTML =
        '<li class="vazio">Nenhum item encontrado para o filtro atual. ' +
        '<button type="button" class="limpar-filtro">Limpar filtros</button></li>';
      var limpar = $(".limpar-filtro", lista);
      if (limpar) {
        limpar.addEventListener("click", function () {
          var sel = $("#estado");
          if (sel) sel.value = "";
          selecionarRegiao(filtroRegiao); // volta para "Todas"
        });
      }
    } else {
      lista.innerHTML = itens.map(function (n) {
        return "<li>" + cardHTML(n, "lista") + "</li>";
      }).join("");
    }
    atualizarContador(itens.length);
    marcarRodizio();
  }

  function atualizarContador(qtd) {
    var el = $("#contador-itens");
    if (!el) return;
    var base = filtroRegiao ? esc(filtroRegiao) : "todas as regiões";
    var extra = filtroEstado ? " em " + esc(filtroEstado) : "";
    el.textContent =
      qtd === 1
        ? qtd + " item · " + base + extra
        : qtd + " itens · " + base + extra;
  }

  // --- 10) Destaques em rodízio (1 item por região) ---------------------
  // Um card por região; o "ativo" é realçado e avança sozinho a cada SEG_RODIZIO,
  // exceto quando o usuário prefere movimento reduzido ou pausou por hover/foco.
  var DESTAQUES = []; // um item (o mais recente) por região

  function montarDestaques() {
    DESTAQUES = REGIOES.map(function (r) {
      var daRegiao = NOTICIAS
        .filter(function (n) { return n.regiao === r.nome; })
        .sort(function (a, b) { return (b.data || "").localeCompare(a.data || ""); });
      return daRegiao[0] || null; // mais recente da região (ou null)
    }).filter(Boolean);
  }

  function renderRodizio() {
    var rod = $("#rodizio");
    if (!rod) return;
    if (DESTAQUES.length === 0) {
      rod.innerHTML =
        '<p class="vazio">Sem destaques regionais disponíveis.</p>';
      return;
    }
    rod.innerHTML = DESTAQUES.map(function (n) {
      return cardHTML(n, "rodizio");
    }).join("");

    // Os cards do rodízio são apenas de exibição (com link para o item); o
    // controle de "qual região está em destaque" fica na faixa de regiões,
    // evitando um botão que engloba um link (anti-prática de acessibilidade).
    // Pausa o rodízio ao passar/focar no conjunto (conteúdo em movimento).
    rod.addEventListener("mouseenter", function () { rodizioPausado = true; });
    rod.addEventListener("mouseleave", function () { rodizioPausado = false; });
    rod.addEventListener("focusin", function () { rodizioPausado = true; });
    rod.addEventListener("focusout", function () { rodizioPausado = false; });

    marcarRodizio();
    ativarRodizio();
  }

  // Marca o card ativo (realce visual) conforme indiceRodizio.
  // Não usa aria-current nem aria-live: o rodízio é uma exibição decorativa
  // (o contêiner tem aria-live="off") para não poluir o leitor de tela.
  function marcarRodizio() {
    var cards = $all(".card-rodizio", $("#rodizio"));
    if (!cards.length) return;
    indiceRodizio = Math.max(0, Math.min(indiceRodizio, cards.length - 1));
    cards.forEach(function (c, i) {
      c.classList.toggle("is-ativa", i === indiceRodizio);
    });
  }

  // Liga/desliga o avanço automático, respeitando prefers-reduced-motion.
  function ativarRodizio() {
    if (timerRodizio) {
      clearInterval(timerRodizio);
      timerRodizio = null;
    }
    if (movimentoReduzido || DESTAQUES.length <= 1) return; // sem auto-rotação
    timerRodizio = setInterval(function () {
      if (rodizioPausado) return;
      indiceRodizio = (indiceRodizio + 1) % DESTAQUES.length;
      marcarRodizio();
    }, SEG_RODIZIO);
  }

  // Aponta o rodízio para o card da região escolhida (ou 0 para "Todas").
  function atualizarRodizioParaRegiao(regiao) {
    var alvo = 0;
    if (regiao) {
      for (var i = 0; i < DESTAQUES.length; i++) {
        if (DESTAQUES[i] && DESTAQUES[i].regiao === regiao) {
          alvo = i;
          break;
        }
      }
    }
    indiceRodizio = alvo;
    marcarRodizio();
  }

  // --- 11) Carrega os dados e monta tudo --------------------------------
  function iniciar() {
    renderFaixa();
    renderEstadoSelect();
    montarDestaques();
    renderRodizio();
    renderLista();

    var sel = $("#estado");
    if (sel) {
      sel.addEventListener("change", function () {
        selecionarEstado(sel.value);
      });
    }
  }

  function carregar() {
    if (!("fetch" in window)) return; // sem fetch: mantém os fallbacks estáticos
    fetch(URL_DADOS)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (dados) {
        NOTICIAS = Array.isArray(dados) ? dados : (dados.noticias || []);
        if (!NOTICIAS.length) throw new Error("Sem itens em noticias.json");
        iniciar();
      })
      .catch(function (err) {
        // Falha (ex.: file:// ou rede): os itens de fallback do HTML ficam no lugar.
        if (window.console && console.warn) {
          console.warn("[regiao.js] não foi possível carregar " +
            URL_DADOS + " — " + err.message);
        }
      });
  }

  // --- 12) Ponto de entrada ---------------------------------------------
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", carregar);
  } else {
    carregar();
  }
})();
