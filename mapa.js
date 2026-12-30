const mapa = L.map('mapa').setView([-14.2, -51.9], 4);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; Colaboradores do OpenStreetMap'
}).addTo(mapa);

const icone = L.divIcon({
  className: '',
  html: '<div style="width:16px;height:16px;border-radius:50%;background:#D62828;border:2px solid #fff;box-shadow:0 0 4px rgba(0,0,0,.5)"></div>',
  iconSize: [16, 16]
});

const API = 'https://mapa.cultura.gov.br/api/space/find?@select=id,name,location,shortDescription&@limit=300&@order=id%20DESC'\;

fetch(API)
  .then(r => r.json())
  .then(lista => {
    lista.forEach(p => {
      const lat = parseFloat(p.location && p.location.latitude);
      const lng = parseFloat(p.location && p.location.longitude);
      if (isNaN(lat) || isNaN(lng)) return;
      L.marker([lat, lng], { icon: icone })
        .addTo(mapa)
        .bindPopup('<strong>' + p.name + '</strong><br>' + (p.shortDescription || ''));
    });
  })
  .catch(e => console.error('Erro ao carregar os pontos:', e));
