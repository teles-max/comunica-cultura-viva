// static/js/animacoes.js
// Animação de entrada dos cards de notícia ao rolar (fade + subida de 20px),
// com atraso escalonado de 60ms, usando IntersectionObserver.
// - apenas transform + opacity, transições de 250ms (no CSS)
// - sem bibliotecas externas
// - desligado quando o usuário prefere menos movimento (prefers-reduced-motion)
// - NÃO altera o conteúdo dos cards: apenas adiciona classes/estados de animação

(function () {
  "use strict";

  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  if (cards.length === 0) {
    return;
  }

  var reduzido =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sem suporte a IntersectionObserver ou com movimento reduzido:
  // mostra tudo imediatamente, sem animar.
  if (reduzido || !("IntersectionObserver" in window)) {
    cards.forEach(function (c) {
      c.classList.add("is-animado");
    });
    return;
  }

  // 1) Atribui o atraso escalonado de 60ms, reiniciando em cada lista.
  var listas = document.querySelectorAll(".lista");
  listas.forEach(function (lista) {
    var doLista = lista.querySelectorAll(".card");
    doLista.forEach(function (card, i) {
      card.style.setProperty("--atraso", i * 60 + "ms");
    });
  });

  // 2) Revela cada card quando ele entra na viewport (anima uma vez só).
  var observador = new IntersectionObserver(
    function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) {
          return;
        }
        var card = entrada.target;
        card.classList.add("is-animado");
        // Depois da entrada, zera o atraso para o hover ficar imediato.
        card.addEventListener(
          "transitionend",
          function () {
            card.style.setProperty("--atraso", "0ms");
          },
          { once: true }
        );
        obs.unobserve(card);
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach(function (c) {
    observador.observe(c);
  });
})();
