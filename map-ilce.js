// map-ilce.js — ilceler.html harita kodu
// ILCELER_VERI, GJ_IL_URL, GJ_ILCE_URL parent sayfada tanımlı
// Leaflet de parent sayfada yüklendi — L garantili

(function() {
  if (typeof L === 'undefined') { console.error('Leaflet yok!'); return; }
  var mapEl = document.getElementById('map');
  if (!mapEl) { console.error('#map yok!'); return; }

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
      if (hash) {
        var sel = document.getElementById('il-sec');
        if (sel) sel.value = hash;
        secIl(hash);
      }
    })
    .catch(function(e) { console.error('ILCE GJ:', e); });

  function temizle() {
    if (aktifIlLayer)   { map.removeLayer(aktifIlLayer);   aktifIlLayer = null; }
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }
    digerPinler.forEach(function(m) { map.removeLayer(m); });
    digerPinler = [];
  }

  function secIl(ilAdi) {
    if (!gjILCE) { setTimeout(function() { secIl(ilAdi); }, 400); return; }
    temizle();
    if (!ilAdi) return;

    // İl sınırı — turuncu
    if (gjIL) {
      var ilFeat = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (ilFeat) {
        aktifIlLayer = L.geoJSON(ilFeat, {
          style: {color: '#FF6B2B', weight: 2.5, fillColor: '#FF6B2B', fillOpacity: 0.08}
        }).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding: [30, 30], animate: true, duration: 0.6});
      }
    }

    // İlçe sınırları — sarı, tooltip + tıklanabilir
    var ilceFeatler = gjILCE.features.filter(function(f) { return f.properties.il === ilAdi; });
    if (ilceFeatler.length > 0) {
      aktifIlceLayer = L.geoJSON({type: 'FeatureCollection', features: ilceFeatler}, {
        style: {color: '#F5C842', weight: 1.5, fillColor: 'transparent', fillOpacity: 0, opacity: 0.7},
        onEachFeature: function(feat, layer) {
          var ilceAdi = feat.properties.ilce;
          var ilce = ILCELER_VERI.find(function(x) { return x.ilce === ilceAdi && x.il === ilAdi; });

          // Tooltip — üzerine gelince ilçe adı
          layer.bindTooltip(ilceAdi, {
            permanent: false,
            direction: 'center',
            className: 'leaflet-tooltip-ilce',
            opacity: 1
          });

          layer.on('click', function(e) {
            L.DomEvent.stopPropagation(e);
            if (aktifPin) { map.removeLayer(aktifPin); aktifPin = null; }
            if (ilce) {
              var ico = L.divIcon({className: '', iconSize: [14, 14], iconAnchor: [7, 7],
                html: '<div style="width:14px;height:14px;background:#F5C842;border:2.5px solid #E8192C;border-radius:50%;box-shadow:0 0 10px rgba(245,200,66,.8)"></div>'});
              aktifPin = L.marker([ilce.lat, ilce.lon], {icon: ico}).addTo(map)
                .bindPopup(
                  '<b style="color:#F5C842;font-size:.9rem">' + ilceAdi + '</b><br>' +
                  '<span style="color:#9a8878;font-size:.8rem">' + ilAdi + '</span><br>' +
                  '<span style="font-family:monospace;font-size:.86rem">' + ilce.lat.toFixed(6) + '&deg;N, ' + ilce.lon.toFixed(6) + '&deg;E</span><br>' +
                  '<i style="font-size:.78rem;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>' +
                  '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78rem">Google Maps &#x2197;</a>',
                  {autoPan: true}
                ).openPopup();
              document.getElementById('mi-adi').textContent = ilceAdi + ' (' + ilAdi + ')';
              document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
              document.getElementById('map-info').classList.remove('gizli');
            }
            aktifIlceLayer.eachLayer(function(l) {
              if (l === layer) {
                l.setStyle({color: '#F5C842', weight: 2.5, fillColor: '#F5C842', fillOpacity: 0.18});
              } else {
                l.setStyle({color: '#F5C842', weight: 1.5, fillColor: 'transparent', fillOpacity: 0, opacity: 0.7});
              }
            });
          });

          layer.on('mouseover', function() {
            layer.setStyle({fillColor: '#F5C842', fillOpacity: 0.1, weight: 2, opacity: 1});
          });
          layer.on('mouseout', function() {
            layer.setStyle({fillColor: 'transparent', fillOpacity: 0, color: '#F5C842', weight: 1.5, opacity: 0.7});
          });
        }
      }).addTo(map);
    }

    // Küçük centroid pinleri
    ILCELER_VERI.filter(function(x) { return x.il === ilAdi; }).forEach(function(ilce) {
      var ico = L.divIcon({className: '', iconSize: [8, 8], iconAnchor: [4, 4],
        html: '<div style="width:8px;height:8px;background:#F5C842;border:1.5px solid #E8192C;border-radius:50%;opacity:.85"></div>'});
      var m = L.marker([ilce.lat, ilce.lon], {icon: ico, title: ilce.ilce}).addTo(map);
      digerPinler.push(m);
    });

    renderGrid(ILCELER_VERI.filter(function(x) { return x.il === ilAdi; }));
  }

  function renderGrid(lst) {
    document.getElementById('sayi').textContent = lst.length + ' ilçe';
    document.getElementById('grid').innerHTML = lst.map(function(ilce) {
      var lat = ilce.lat, lon = ilce.lon;
      return '<div class="ik" onclick="kartTikla(\'' + ilce.ilce.replace(/'/g, "\\'") + '\',\'' + ilce.il.replace(/'/g, "\\'") + '\',' + lat + ',' + lon + ',\'' + ilce.gm + '\')">' +
        '<div class="ik-ad">' + ilce.ilce + '</div>' +
        '<div style="font-size:.66rem;color:var(--mu);margin-bottom:.12rem">' + ilce.il + '</div>' +
        '<div class="ik-kr">' + lat.toFixed(5) + '&deg;N &nbsp;' + lon.toFixed(5) + '&deg;E</div>' +
        '<div class="ik-lnk"><a href="' + ilce.gm + '" target="_blank" onclick="event.stopPropagation()">Google Maps</a></div>' +
        '</div>';
    }).join('');
  }

  window.kartTikla = function(ilceAdi, ilAdi, lat, lon, gm) {
    if (aktifPin) { map.removeLayer(aktifPin); aktifPin = null; }
    var ico = L.divIcon({className: '', iconSize: [14, 14], iconAnchor: [7, 7],
      html: '<div style="width:14px;height:14px;background:#F5C842;border:2.5px solid #E8192C;border-radius:50%;box-shadow:0 0 10px rgba(245,200,66,.8)"></div>'});
    aktifPin = L.marker([lat, lon], {icon: ico}).addTo(map)
      .bindPopup(
        '<b style="color:#F5C842;font-size:.9rem">' + ilceAdi + '</b><br>' +
        '<span style="color:#9a8878;font-size:.8rem">' + ilAdi + '</span><br>' +
        '<span style="font-family:monospace;font-size:.86rem">' + lat.toFixed(6) + '&deg;N, ' + lon.toFixed(6) + '&deg;E</span><br>' +
        '<a href="' + gm + '" target="_blank" style="color:#E8192C;font-size:.78rem">Google Maps &#x2197;</a>',
        {autoPan: true}
      ).openPopup();
    map.setView([lat, lon], 11, {animate: true, duration: 0.5});
    document.getElementById('mi-adi').textContent = ilceAdi + ' (' + ilAdi + ')';
    document.getElementById('mi-koord').textContent = lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E';
    document.getElementById('map-info').classList.remove('gizli');
    document.querySelector('.mw').scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  // Dropdown
  // Dropdown — hem addEventListener hem global (onchange için)
  window.ilcelerSecIl = secIl;
  var selEl = document.getElementById('il-sec');
  if (selEl) {
    selEl.addEventListener('change', function() { secIl(this.value); });
  }

  // Arama
  document.getElementById('ilce-ara').addEventListener('input', function() {
    var q = this.value;
    var il = document.getElementById('il-sec').value;
    var src = il ? ILCELER_VERI.filter(function(x) { return x.il === il; }) : ILCELER_VERI;
    renderGrid(q ? src.filter(function(x) {
      return x.ilce.toLowerCase().indexOf(q.toLowerCase()) > -1;
    }) : src);
  });

})();
