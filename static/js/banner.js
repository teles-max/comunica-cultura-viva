(function(){
  var b=document.querySelector('.banner'); if(!b) return;
  var slides=b.querySelectorAll('.banner-slide'), pontos=b.querySelector('.banner-pontos');
  var i=0, t;
  slides.forEach(function(_,n){
    var p=document.createElement('button');
    p.setAttribute('aria-label','Ir para a imagem '+(n+1));
    p.onclick=function(){ir(n)}; pontos.appendChild(p);
  });
  function ir(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){s.classList.toggle('ativo',k===i)});
    pontos.querySelectorAll('button').forEach(function(p,k){p.classList.toggle('ativo',k===i)});
  }
  function inicia(){ clearInterval(t); t=setInterval(function(){ir(i+1)},5000) }
  function para(){ clearInterval(t) }
  b.querySelector('.ant').onclick=function(){ir(i-1)};
  b.querySelector('.prox').onclick=function(){ir(i+1)};
  b.addEventListener('mouseenter',para); b.addEventListener('mouseleave',inicia);
  ir(0); inicia();
})();
