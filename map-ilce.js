
// Paylaşım fonksiyonu
function paylasimHTML(ilceAdi, ilAdi, lat, lon, gm) {
  var metin = ilceAdi + ' (' + ilAdi + ') — ' + lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E | Türkiye\'nin Ortası';
  var url   = encodeURIComponent('https://turkiyeninortasi.github.io/ilceler.html');
  var text  = encodeURIComponent(metin);
  var gmEnc = encodeURIComponent(gm);

  return '<div style="margin-top:.7rem;padding-top:.6rem;border-top:1px solid #281010">' +
    '<div style="font-size:.7rem;color:#9a8878;margin-bottom:.45rem">Paylaş / Share</div>' +
    '<div style="display:flex;gap:.4rem;flex-wrap:wrap">' +
    // WhatsApp
    '<a href="https://wa.me/?text=' + text + '%20' + url + '" target="_blank" ' +
      'style="display:inline-flex;align-items:center;gap:.25rem;background:#25D366;color:#fff;' +
      'padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.374 0 0 5.374 0 12c0 2.124.555 4.118 1.528 5.845L0 24l6.335-1.508A11.954 11.954 0 0012 24c6.626 0 12-5.374 12-12S18.626 0 12 0zm0 21.818a9.818 9.818 0 01-5.001-1.368l-.36-.213-3.72.885.916-3.619-.234-.372A9.818 9.818 0 1112 21.818z"/></svg>' +
      'WhatsApp</a>' +
    // X (Twitter)
    '<a href="https://twitter.com/intent/tweet?text=' + text + '&url=' + url + '" target="_blank" ' +
      'style="display:inline-flex;align-items:center;gap:.25rem;background:#000;color:#fff;' +
      'padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' +
      'X</a>' +
    // LinkedIn
    '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '" target="_blank" ' +
      'style="display:inline-flex;align-items:center;gap:.25rem;background:#0A66C2;color:#fff;' +
      'padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>' +
      'LinkedIn</a>' +
    // Mail
    '<a href="mailto:?subject=' + encodeURIComponent(ilceAdi + ' Koordinatı') + '&body=' + text + '%0A' + gmEnc + '" ' +
      'style="display:inline-flex;align-items:center;gap:.25rem;background:#EA4335;color:#fff;' +
      'padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' +
      'Mail</a>' +
    // Kopyala
    '<button onclick="navigator.clipboard.writeText(\'' + metin.replace(/'/g,"\\'") + '\').then(function(){this.textContent=\'Kopyalandı ✓\';var b=this;setTimeout(function(){b.textContent=\'Kopyala\';},2000)}.bind(this))" ' +
      'style="display:inline-flex;align-items:center;gap:.25rem;background:rgba(245,200,66,.15);color:#F5C842;' +
      'border:1px solid rgba(245,200,66,.3);padding:.28rem .6rem;border-radius:5px;font-size:.7rem;cursor:pointer;font-weight:600">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
      'Kopyala</button>' +
    '</div></div>';
}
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

  // Türkiye'nin Ortası merkez pini
  var merkezIkon = L.divIcon({className: '', iconSize: [22,22], iconAnchor: [11,11],
    html: '<div style="width:22px;height:22px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;box-shadow:0 0 0 4px rgba(232,25,44,.25),0 0 18px rgba(232,25,44,.7);animation:merkez-pulse 2s infinite"></div>'});
  L.marker([39.245472, 35.487361], {icon: merkezIkon, zIndexOffset: 1000}).addTo(map)
    .bindPopup('<div style="min-width:200px"><b style="color:#F5C842;font-size:.9rem">Türkiye'nin Tam Ortası</b><br>' +
      '<span style="font-size:.82rem">Eşrefpaşa, Yozgat</span><br>' +
      '<span style="font-size:.78rem;color:#9a8878">Yakın köy: Çandır, Yozgat</span><br>' +
      '<span style="font-family:monospace;font-size:.86rem">39.245472°N &nbsp;35.487361°E</span><br>' +
      '<a href="https://www.google.com/maps?q=39.245472,35.487361" target="_blank" style="color:#E8192C;font-size:.75rem">Google Maps ↗</a></div>',
      {autoPan:true});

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
                '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78rem">Google Maps &#x2197;</a>' +
                paylasimHTML(ilceAdi, ilAdi, ilce.lat, ilce.lon, ilce.gm),
                {autoPan: true, maxWidth: 300}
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
      var ldEl = document.getElementById('map-loading');
      if (ldEl) ldEl.classList.add('gizli');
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
        '<a href="' + gm + '" target="_blank" style="color:#E8192C;font-size:.78rem">Google Maps &#x2197;</a>' +
        paylasimHTML(ilceAdi, ilAdi, lat, lon, gm),
        {autoPan: true, maxWidth: 300}
      ).openPopup();
    map.setView([lat, lon], 11, {animate: true, duration: 0.5});
    document.getElementById('mi-adi').textContent = ilceAdi + ' (' + ilAdi + ')';
    document.getElementById('mi-koord').textContent = lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E';
    document.getElementById('map-info').classList.remove('gizli');
    document.querySelector('.mw').scrollIntoView({behavior: 'smooth', block: 'start'});
  };

})();
