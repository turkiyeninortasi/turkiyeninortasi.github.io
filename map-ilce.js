// map-ilce.js — ilceler.html harita kodu
(function() {
  if (typeof L === 'undefined') { console.error('Leaflet yok!'); return; }

  var map = L.map('map', {center: [39.1, 35.5], zoom: 6, scrollWheelZoom: true});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://openstreetmap.org">OSM</a>', maxZoom: 19
  }).addTo(map);

  var gjIL = null, gjILCE = null;
  var aktifIlLayer = null, aktifIlceLayer = null, aktifPin = null, digerPinler = [];

  fetch(GJ_IL_URL).then(function(r) { return r.json(); })
    .then(function(gj) { gjIL = gj; })
    .catch(function(e) { console.error('IL GJ:', e); });

  fetch(GJ_ILCE_URL).then(function(r) { return r.json(); })
    .then(function(gj) {
      gjILCE = gj;
      var hash = decodeURIComponent(window.location.hash.replace('#', ''));
      if (hash) { document.getElementById('il-sec').value = hash; window.ilSec(hash); }
    })
    .catch(function(e) { console.error('ILCE GJ:', e); });

  function temizle() {
    if (aktifIlLayer)   { map.removeLayer(aktifIlLayer);   aktifIlLayer = null; }
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }
    digerPinler.forEach(function(m) { map.removeLayer(m); });
    digerPinler = [];
  }

  window.ilSec = function(ilAdi) {
    if (!gjILCE) { setTimeout(function() { window.ilSec(ilAdi); }, 400); return; }
    temizle();
    if (!ilAdi) return;

    if (gjIL) {
      var ilFeat = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (ilFeat) {
        aktifIlLayer = L.geoJSON(ilFeat, {
          style: {color: '#FF6B2B', weight: 2.5, fillColor: '#FF6B2B', fillOpacity: 0.08}
        }).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding: [30, 30], animate: true, duration: 0.6});
      }
    }

    var ilceler = gjILCE.features.filter(function(f) { return f.properties.il === ilAdi; });
    aktifIlceLayer = L.geoJSON({type: 'FeatureCollection', features: ilceler}, {
      style: {color: '#3a8a3a', weight: 1.5, fillColor: 'transparent', fillOpacity: 0},
      onEachFeature: function(feat, layer) {
        layer.on('click', function(e) {
          L.DomEvent.stopPropagation(e);
          window.ilceTikla(feat.properties.ilce, ilAdi);
        });
        layer.on('mouseover', function() { layer.setStyle({fillColor: '#3a8a3a', fillOpacity: 0.18, color: '#5aaa5a', weight: 2}); });
        layer.on('mouseout',  function() { layer.setStyle({fillColor: 'transparent', fillOpacity: 0, color: '#3a8a3a', weight: 1.5}); });
      }
    }).addTo(map);

    ILCELER_VERI.filter(function(x) { return x.il === ilAdi; }).forEach(function(ilce) {
      var ico = L.divIcon({className: '', iconSize: [8, 8], iconAnchor: [4, 4],
        html: '<div style="width:8px;height:8px;background:#F5C842;border:1.5px solid #E8192C;border-radius:50%;opacity:.85"></div>'});
      var m = L.marker([ilce.lat, ilce.lon], {icon: ico, title: ilce.ilce}).addTo(map);
      m.bindTooltip(ilce.ilce, {permanent: false, direction: 'top', offset: [0, -6]});
      digerPinler.push(m);
    });

    renderGrid(ILCELER_VERI.filter(function(x) { return x.il === ilAdi; }));
  };

  window.ilceTikla = function(ilceAdi, ilAdi) {
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }

    if (gjILCE) {
      var feat = gjILCE.features.find(function(f) {
        return f.properties.ilce === ilceAdi && f.properties.il === ilAdi;
      });
      if (feat) {
        aktifIlceLayer = L.geoJSON(feat, {
          style: {color: '#F5C842', weight: 2.5, fillColor: '#F5C842', fillOpacity: 0.18}
        }).addTo(map);
        map.fitBounds(aktifIlceLayer.getBounds(), {padding: [50, 50], animate: true, duration: 0.5});
      }
    }

    var ilce = ILCELER_VERI.find(function(x) { return x.ilce === ilceAdi && x.il === ilAdi; });
    if (ilce) {
      var ico = L.divIcon({className: '', iconSize: [16, 16], iconAnchor: [8, 8],
        html: '<div style="width:16px;height:16px;background:#F5C842;border:3px solid #E8192C;border-radius:50%;animation:ilce-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([ilce.lat, ilce.lon], {icon: ico}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilceAdi + '</b><br>' +
          '<small style="color:#9a8878">' + ilAdi + '</small><br>' +
          '<span style="font-family:monospace;font-size:.85em">' + ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E</span><br>' +
          '<i style="font-size:.78em;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>' +
          '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>')
        .openPopup();
      document.getElementById('mi-adi').textContent = ilceAdi + ' — ' + ilAdi;
      document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }

    document.querySelectorAll('.ik').forEach(function(el) {
      el.classList.toggle('aktif', el.dataset.ilce === ilceAdi);
    });
    document.querySelector('.mw').scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  function renderGrid(lst) {
    document.getElementById('sayi').textContent = lst.length + ' ilçe';
    document.getElementById('grid').innerHTML = lst.map(function(ilce) {
      var il = ilce.il.replace(/'/g, "\'"), ilcen = ilce.ilce.replace(/'/g, "\'");
      return '<div class="ik" data-ilce="' + ilce.ilce + '" onclick="ilceTikla(\'' + ilcen + '\',\'' + il + '\')">' +
        '<div class="ik-ad">' + ilce.ilce + '</div>' +
        '<div style="font-size:.66rem;color:var(--mu);margin-bottom:.12rem">' + ilce.il + '</div>' +
        '<div class="ik-kr">' + ilce.lat.toFixed(5) + '°N &nbsp;' + ilce.lon.toFixed(5) + '°E</div>' +
        '<div class="ik-lnk"><a href="' + ilce.gm + '" target="_blank" onclick="event.stopPropagation()">Google Maps</a></div>' +
        '</div>';
    }).join('');
  }

  window.araIlce = function(q) {
    var il = document.getElementById('il-sec').value;
    var src = il ? ILCELER_VERI.filter(function(x) { return x.il === il; }) : ILCELER_VERI;
    renderGrid(q ? src.filter(function(x) {
      return x.ilce.toLowerCase().indexOf(q.toLowerCase()) > -1;
    }) : src);
  };
})();
