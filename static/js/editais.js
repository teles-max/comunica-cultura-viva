// static/js/editais.js
// Contadores + filtros da página de Editais (templates/editais.html).
// - JS puro, sem biblioteca.
// - Classificação pela data de HOJE x data-prazo (AAAA-MM-DD) de cada cartão.
// - Progressivo: sem JS, todos os cartões ficam visíveis e os contadores
//   mantêm o "—" que já vem no HTML.
//
// Buckets:
//   abertos agora   -> prazo >= hoje                 (total aberto)
//   encerrando 7d   -> 0 <= (prazo - hoje) <= 7 dias (subconjunto dos abertos)
//   histórico        -> prazo < hoje
// Filtros: "abertos" mostra prazo >= hoje; "encerrando" mostra o subconjunto;
// "todos" mostra tudo.

(function () {
  "use strict";

  var SETE_DIAS = 7;
  var DIA_MS = 24 * 60 * 60 * 1000;

  // Meia-noite local de uma Data, para comparar só o dia (ignora a hora).
  function inicioDe(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  // "AAAA-MM-DD" -> Data local (meia-noite); null se ausente/inválido.
  function prazoLocal(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }

  // Dias (inteiro) entre hoje e o prazo. Negativo = já passou; null = sem data.
  function diasRestantes(card, base) {
    var p = prazoLocal(card.getAttribute("data-prazo"));
    if (!p) return null;
    return Math.round((p - base) / DIA_MS);
  }

  function aberto(dias)      { return dias !== null && dias >= 0; }
  function encerrando(dias)  { return dias !== null && dias >= 0 && dias <= SETE_DIAS; }

  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function preencherContador(chave, n) {
    var el = document.querySelector('[data-contador="' + chave + '"]');
    if (el) el.textContent = String(n);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var lista = document.getElementById("lista-editais");
    if (!lista) return;

    var cards = $all(".card.edital", lista);
    var base = inicioDe(new Date());

    // ---- 1) Contadores ----
    var abertos = 0, encerr = 0, historico = 0;
    cards.forEach(function (c) {
      var d = diasRestantes(c, base);
      if (d === null) return;                 // sem data-prazo: não conta
      if (d < 0) {
        historico++;
      } else {
        abertos++;
        if (d <= SETE_DIAS) encerr++;         // subconjunto dos abertos
      }
    });
    preencherContador("abertos", abertos);
    preencherContador("encerrando", encerr);
    preencherContador("historico", historico);

    // ---- 2) Filtros ----
    var botoes = $all(".filtro-edital");
    var vazio = document.getElementById("editais-vazio");

    function aplicar(filtro) {
      var visiveis = 0;
      cards.forEach(function (c) {
        var d = diasRestantes(c, base);
        var mostrar =
          filtro === "todos"     ? true :
          filtro === "abertos"   ? aberto(d) :
                                   encerrando(d); // "encerrando"
        // Esconde o <li> pai do cartão, preservando a ordem da grade.
        (c.parentElement || c).hidden = !mostrar;
        if (mostrar) visiveis++;
      });
      if (vazio) vazio.hidden = visiveis > 0;

      botoes.forEach(function (b) {
        var on = b.getAttribute("data-filtro") === filtro;
        b.classList.toggle("is-ativa", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    botoes.forEach(function (b) {
      b.addEventListener("click", function () {
        aplicar(b.getAttribute("data-filtro"));
      });
    });

    // Filtro inicial: o botão .is-ativa do HTML (default "todos").
    var inicial = document.querySelector(".filtro-edital.is-ativa");
    aplicar(inicial ? inicial.getAttribute("data-filtro") : "todos");
  });
})();
