// static/js/animacoes.js
// Animação de entrada dos cards de notícia ao rolar (fade + subida de 20px),
// com atraso escalonado de 60ms, usando IntersectionObserver.
// - apenas transform + opacity, transições de 250ms (no CSS)
// - sem bibliotecas externas
// - desligado quando o usuário prefere menos movimento (prefers-reduced-motion)
// - NÃO altera o conteúdo dos cards: apenas adiciona classes/estados de animação
//
// Cards criados em runtime (ex.: regiao.js reescrevendo #lista-curadas) são
// detectados por um MutationObserver, que re-registra os .card novos no mesmo
// IntersectionObserver. A função window.observarCards(container) faz esse
// registro e pode ser chamada manualmente fora do fluxo automático.

(function () {
  "use strict";

  // Marca o estado "oculto" só quando há suporte a IntersectionObserver.
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("animacao-ligada");
  }

  var reduzido =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var suportaIO = "IntersectionObserver" in window;

  // Sem suporte a IntersectionObserver ou com movimento reduzido, não fazemos
  // animação: o card é revelado na hora em que é registrado.
  var observador = null;
  var observados = new WeakSet(); // .card já registrados, para não repetir

  if (suportaIO && !reduzido) {
    // 2) Revela cada card quando ele entra na viewport (anima uma vez só).
    observador = new IntersectionObserver(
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
  }

  // 1) Registra no observador todos os .card ainda não observados dentro do
  //    container (document por padrão). Atribui o atraso escalonado de 60ms,
  //    reiniciando por lista. Sem IO (ou movimento reduzido), revela o card
  //    na hora, sem animar.
  window.observarCards = function (container) {
    var raiz = container || document;
    var cards = Array.prototype.slice.call(raiz.querySelectorAll(".card"));
    cards.forEach(function (card) {
      if (observados.has(card)) {
        return; // já registrado
      }
      observados.add(card);

      var lista = card.closest(".lista") || document;
      var indice = Array.prototype.indexOf.call(
        lista.querySelectorAll(".card"),
        card
      );
      card.style.setProperty("--atraso", indice * 60 + "ms");

      if (observador) {
        observador.observe(card);
      } else {
        card.classList.add("is-animado");
      }
    });
  };

  // Passa primeiro pelos cards que já existem no carregamento.
  window.observarCards(document);

  // Passo 2: re-registra .card criados em runtime por regiao.js.
  var lista = document.getElementById("lista-curadas");
  if (lista && "MutationObserver" in window) {
    new MutationObserver(function () {
      window.observarCards(lista);
    }).observe(lista, { childList: true, subtree: true });
  }
})();
