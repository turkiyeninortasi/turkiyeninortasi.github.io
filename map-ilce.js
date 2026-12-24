// map-ilce.js
// Sayfa açılır → tüm ilçe sınırları yüklenir (rodostoteknoloji gibi)
// Üzerine gelince tooltip: ilçe adı + il adı
// Tıklayınca popup: ilçe, il, koordinat, Google Maps
// Dropdown: il seçince o ile zoom + highlight

(function() {
  if (typeof L === 'undefined') { console.error('Leaflet yok!'); return; }

  var map = L.map('map', {center: [39.1, 35.5], zoom: 6, scrollWheelZoom: true});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://openstreetmap.org">OSM</a>', maxZoom: 19
  }).addTo(map);

  var gjIL = null, gjILCE = null;
  var tumIlceler = null;        // tüm ilçe layer
  var aktifIlLayer = null;      // seçili il sınırı
  var aktifIlceLayer = null;    // highlight edilmiş ilçe
  var aktifPin = null;
  var aktifIl = '';

  // Stil fonksiyonları
  function stilNormal(il) {
    return {
      color: '#F5C842',
      weight: 1,
      fillColor: il ? '#1a0d00' : '#160808',
      fillOpacity: il ? 0.3 : 0.15,
      opacity: 0.6
    };
  }
  function stilHover() {
    return {color: '#F5C842', weight: 2, fillColor: '#F5C842', fillOpacity: 0.2, opacity: 1};
  }
  function stilSecili() {
    return {color: '#F5C842', weight: 2.5, fillColor: '#F5C842', fillOpacity: 0.3, opacity: 1};
  }

  var aktifLayer = null; // hover'da olan layer

  function ilceSinirlariniYukle(gj) {
    if (tumIlceler) { map.removeLayer(tumIlceler); tumIlceler = null; }

    tumIlceler = L.geoJSON(gj, {
      style: function() { return stilNormal(); },
      onEachFeature: function(feat, layer) {
        var ilceAdi = feat.properties.ilce;
        var ilAdi   = feat.properties.il;
        var ilce    = ILCELER_VERI.find(function(x) {
          return x.ilce === ilceAdi && x.il === ilAdi;
        });

        // Tooltip — üzerine gelince ilçe + il adı
        layer.bindTooltip(
          '<span style="font-weight:700">' + ilceAdi + '</span>' +
          '<br><span style="font-size:.72rem;opacity:.8">' + ilAdi + '</span>',
          {
            permanent: false,
            sticky: true,
            className: 'leaflet-tooltip-ilce',
            offset: [10, 0]
          }
        );

        layer.on('mouseover', function(e) {
          if (aktifLayer && aktifLayer !== layer) {
            var prevIl = aktifLayer.feature.properties.il;
            aktifLayer.setStyle(aktifIl === prevIl ? stilNormal(true) : stilNormal());
          }
          aktifLayer = layer;
          if (layer !== aktifIlceLayer) {
            layer.setStyle(stilHover());
          }
          layer.bringToFront();
        });

        layer.on('mouseout', function() {
          if (layer !== aktifIlceLayer) {
            layer.setStyle(aktifIl === ilAdi ? stilNormal(true) : stilNormal());
          }
        });

        layer.on('click', function(e) {
          L.DomEvent.stopPropagation(e);

          // Önceki highlight
          if (aktifIlceLayer && aktifIlceLayer !== layer) {
            var prevIl2 = aktifIlceLayer.feature.properties.il;
            aktifIlceLayer.setStyle(aktifIl === prevIl2 ? stilNormal(true) : stilNormal());
          }
          aktifIlceLayer = layer;
          layer.setStyle(stilSecili());

          if (aktifPin) { map.removeLayer(aktifPin); aktifPin = null; }

          if (ilce) {
            var ico = L.divIcon({className: '', iconSize: [14, 14], iconAnchor: [7, 7],
              html: '<div style="width:14px;height:14px;background:#F5C842;border:2.5px solid #E8192C;border-radius:50%;box-shadow:0 0 10px rgba(245,200,66,.8)"></div>'});
            aktifPin = L.marker([ilce.lat, ilce.lon], {icon: ico}).addTo(map)
              .bindPopup(
                '<b style="color:#F5C842;font-size:.92rem">' + ilceAdi + '</b><br>' +
                '<span style="color:#9a8878;font-size:.8rem">' + ilAdi + '</span><br>' +
                '<span style="font-family:monospace;font-size:.86rem">' +
                  ilce.lat.toFixed(6) + '&deg;N, ' + ilce.lon.toFixed(6) + '&deg;E' +
                '</span><br>' +
                '<i style="font-size:.75rem;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>' +
                '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78rem">Google Maps &#x2197;</a>',
                {autoPan: true, maxWidth: 240}
              ).openPopup();
            document.getElementById('mi-adi').textContent = ilceAdi + ' — ' + ilAdi;
            document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
            document.getElementById('map-info').classList.remove('gizli');
          }
        });
      }
    }).addTo(map);
  }

  // İL SINIRLARINI yükle (arka planda, daha kalın çizgi)
  fetch(GJ_IL_URL).then(function(r) { return r.json(); })
    .then(function(gj) {
      gjIL = gj;
      L.geoJSON(gj, {
        style: {color: '#FF6B2B', weight: 1.5, fillColor: 'transparent', fillOpacity: 0, opacity: 0.5},
        onEachFeature: function(feat, layer) {
          layer.bindTooltip(feat.properties.il, {
            permanent: false, sticky: true,
            className: 'leaflet-tooltip-il', offset: [10, 0]
          });
        }
      }).addTo(map);
    })
    .catch(function(e) { console.error('IL GJ:', e); });

  // İLÇE SINIRLARINI yükle — hepsini baştan
  fetch(GJ_ILCE_URL).then(function(r) { return r.json(); })
    .then(function(gj) {
      gjILCE = gj;
      ilceSinirlariniYukle(gj);
      // URL hash
      var hash = decodeURIComponent(window.location.hash.replace('#', ''));
      if (hash) {
        var sel = document.getElementById('il-sec');
        if (sel) sel.value = hash;
        window._ilcelerSecIl(hash);
      }
    })
    .catch(function(e) { console.error('ILCE GJ:', e); });

  // İL SEÇ — dropdown
  window._ilcelerSecIl = function(ilAdi) {
    aktifIl = ilAdi;

    // Önceki il highlight kaldır
    if (aktifIlLayer) { map.removeLayer(aktifIlLayer); aktifIlLayer = null; }

    if (!ilAdi) {
      // Tümünü göster, Türkiye zoom
      if (tumIlceler) {
        tumIlceler.eachLayer(function(l) { l.setStyle(stilNormal()); });
      }
      map.setView([39.1, 35.5], 6, {animate: true});
      renderGrid(ILCELER_VERI);
      return;
    }

    // İl sınırını vurgula
    if (gjIL) {
      var ilFeat = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (ilFeat) {
        aktifIlLayer = L.geoJSON(ilFeat, {
          style: {color: '#FF6B2B', weight: 3, fillColor: '#FF6B2B', fillOpacity: 0.05}
        }).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding: [30, 30], animate: true, duration: 0.6});
      }
    }

    // İlçe renkleri güncelle — seçili il = daha parlak
    if (tumIlceler) {
      tumIlceler.eachLayer(function(l) {
        var il = l.feature && l.feature.properties.il;
        l.setStyle(il === ilAdi ? stilNormal(true) : {
          color: '#F5C842', weight: 0.5, fillColor: '#160808', fillOpacity: 0.05, opacity: 0.25
        });
      });
    }

    renderGrid(ILCELER_VERI.filter(function(x) { return x.il === ilAdi; }));
  };

  // ARAMA
  window._ilcelerAra = function(q) {
    var il = document.getElementById('il-sec').value;
    var src = il ? ILCELER_VERI.filter(function(x) { return x.il === il; }) : ILCELER_VERI;
    renderGrid(q ? src.filter(function(x) {
      return x.ilce.toLowerCase().indexOf(q.toLowerCase()) > -1;
    }) : src);
  };

  // GRID
  function renderGrid(lst) {
    document.getElementById('sayi').textContent = lst.length + ' ilçe';
    if (lst.length > 100) {
      // Çok fazla olunca sadece sayıyı göster
      document.getElementById('grid').innerHTML =
        '<div style="color:var(--mu);font-size:.82rem;padding:.5rem 0">İl seçerek veya arama yaparak ilçeleri listeleyin.</div>';
      return;
    }
    document.getElementById('grid').innerHTML = lst.map(function(ilce) {
      return '<div class="ik" onclick="kartTikla(' +
        JSON.stringify(ilce.ilce) + ',' +
        JSON.stringify(ilce.il) + ',' +
        ilce.lat + ',' + ilce.lon + ',' +
        JSON.stringify(ilce.gm) + ')">' +
        '<div class="ik-ad">' + ilce.ilce + '</div>' +
        '<div style="font-size:.66rem;color:var(--mu);margin-bottom:.12rem">' + ilce.il + '</div>' +
        '<div class="ik-kr">' + ilce.lat.toFixed(5) + '&deg;N &nbsp;' + ilce.lon.toFixed(5) + '&deg;E</div>' +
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
        '<b style="color:#F5C842;font-size:.92rem">' + ilceAdi + '</b><br>' +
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

})();
