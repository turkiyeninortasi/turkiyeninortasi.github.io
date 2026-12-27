
function ilPopupPaylasim(ilAdi, lat, lon, gm) {
  var metin = ilAdi + ' — ' + lat.toFixed(6) + '\u00b0N, ' + lon.toFixed(6) + '\u00b0E | Türkiye\'nin Ortası';
  var url = encodeURIComponent('https://turkiyeninortasi.github.io/iller.html');
  var text = encodeURIComponent(metin);
  return '<div style="margin-top:.7rem;padding-top:.6rem;border-top:1px solid #281010">' +
    '<div style="font-size:.7rem;color:#9a8878;margin-bottom:.45rem">Paylaş / Share</div>' +
    '<div style="display:flex;gap:.4rem;flex-wrap:wrap">' +
    '<a href="https://wa.me/?text=' + text + '%20' + url + '" target="_blank" style="background:#25D366;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">WhatsApp</a>' +
    '<a href="https://twitter.com/intent/tweet?text=' + text + '&url=' + url + '" target="_blank" style="background:#000;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">X</a>' +
    '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '" target="_blank" style="background:#0A66C2;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">LinkedIn</a>' +
    '<a href="mailto:?subject=' + encodeURIComponent(ilAdi) + '&body=' + text + '" style="background:#EA4335;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">Mail</a>' +
    '<button onclick="navigator.clipboard.writeText(\'' + metin.replace(/'/g, "\\'") + '\').then(function(){this.textContent=\'Kopyalandı ✓\';var b=this;setTimeout(function(){b.textContent=\'Kopyala\';},2000)}.bind(this))" style="background:rgba(245,200,66,.15);color:#F5C842;border:1px solid rgba(245,200,66,.3);padding:.28rem .6rem;border-radius:5px;font-size:.7rem;cursor:pointer;font-weight:600">Kopyala</button>' +
    '</div></div>';
}


function ilPopupPaylasim(ilAdi, lat, lon, gm) {
  var metin = ilAdi + ' — ' + lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E | Türkiye\'nin Ortası';
  var url   = encodeURIComponent('https://turkiyeninortasi.github.io/iller.html');
  var text  = encodeURIComponent(metin);
  return '<div style="margin-top:.7rem;padding-top:.6rem;border-top:1px solid #281010">' +
    '<div style="font-size:.7rem;color:#9a8878;margin-bottom:.45rem">Paylaş / Share</div>' +
    '<div style="display:flex;gap:.4rem;flex-wrap:wrap">' +
    '<a href="https://wa.me/?text=' + text + '%20' + url + '" target="_blank" style="display:inline-flex;align-items:center;gap:.25rem;background:#25D366;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">WhatsApp</a>' +
    '<a href="https://twitter.com/intent/tweet?text=' + text + '&url=' + url + '" target="_blank" style="display:inline-flex;align-items:center;gap:.25rem;background:#000;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">X</a>' +
    '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + url + '" target="_blank" style="display:inline-flex;align-items:center;gap:.25rem;background:#0A66C2;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">LinkedIn</a>' +
    '<a href="mailto:?subject=' + encodeURIComponent(ilAdi) + '&body=' + text + '" style="display:inline-flex;align-items:center;gap:.25rem;background:#EA4335;color:#fff;padding:.28rem .6rem;border-radius:5px;font-size:.7rem;text-decoration:none;font-weight:600">Mail</a>' +
    '<button onclick="navigator.clipboard.writeText(\'' + metin.replace(/'/g,"\\'") + '\').then(function(){this.textContent=\'Kopyalandı ✓\';var b=this;setTimeout(function(){b.textContent=\'Kopyala\';},2000)}.bind(this))" style="display:inline-flex;align-items:center;gap:.25rem;background:rgba(245,200,66,.15);color:#F5C842;border:1px solid rgba(245,200,66,.3);padding:.28rem .6rem;border-radius:5px;font-size:.7rem;cursor:pointer;font-weight:600">Kopyala</button>' +
    '</div></div>';
}
// map-il.js — iller.html harita kodu
// ILLER_VERI, ILCELER_VERI, GJ_IL_URL, GJ_ILCE_URL parent sayfada tanımlı
// Leaflet de parent sayfada yüklendi

(function() {
  // Güvenlik kontrolü
  if (typeof L === 'undefined') {
    console.error('Leaflet yüklenemedi!');
    return;
  }
  if (!document.getElementById('map')) {
    console.error('#map elementi bulunamadı!');
    return;
  }

  var map = L.map('map', {center: [39.1, 35.5], zoom: 6, scrollWheelZoom: true});
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://openstreetmap.org">OSM</a>',
    maxZoom: 19
  }).addTo(map);

  // Merkez pin
  var mIkon = L.divIcon({className: '', iconSize: [22, 22], iconAnchor: [11, 11],
    html: '<div style="width:22px;height:22px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;animation:merkez-pulse 2s infinite"></div>'});
  L.marker([39.245472, 35.487361], {icon: mIkon}).addTo(map)
    .bindPopup('<div style="min-width:200px"><b style="color:#F5C842;font-size:.9rem">Türkiye\'nin Tam Ortası</b><br>' +
      'Eşrefpaşa, Yozgat<br>' +
      '<span style="font-size:.78rem;color:#9a8878">Yakın köy: Çandır, Yozgat</span><br>' +
      '<span style="font-family:monospace;font-size:.86rem">39.245472°N &nbsp;35.487361°E</span><br>' +
      '<a href="https://www.google.com/maps?q=39.245472,35.487361" target="_blank" style="color:#E8192C;font-size:.75rem">Google Maps ↗</a></div>');

  var gjIL = null, gjILCE = null;
  var aktifIlLayer = null, aktifIlceLayer = null, aktifPin = null, aktifIl = null;

  // GeoJSON yükle
  fetch(GJ_IL_URL)
    .then(function(r) { return r.json(); })
    .then(function(gj) {
      gjIL = gj;
    var ldEl=document.getElementById('map-loading');if(ldEl)ldEl.classList.add('gizli');
      L.geoJSON(gj, {
        style: function() { return {color: '#FF6B2B', weight: 1, fillColor: '#2a1200', fillOpacity: 0.12}; },
        onEachFeature: function(feat, layer) {
          layer.on('click', function() { window.ilSec(feat.properties.il); });
          layer.on('mouseover', function() {
            if (aktifIl === feat.properties.il) return;
            layer.setStyle({color: '#FF8C42', weight: 1.8, fillOpacity: 0.2});
          });
          layer.on('mouseout', function() {
            if (aktifIl === feat.properties.il) return;
            layer.setStyle({color: '#FF6B2B', weight: 1, fillOpacity: 0.12});
          });
        }
      }).addTo(map);
    })
    .catch(function(e) { console.error('IL GJ:', e); });

  fetch(GJ_ILCE_URL)
    .then(function(r) { return r.json(); })
    .then(function(gj) { gjILCE = gj; })
    .catch(function(e) { console.error('ILCE GJ:', e); });

  window.ilSec = function(ilAdi) {
    aktifIl = ilAdi;
    if (aktifIlLayer)   { map.removeLayer(aktifIlLayer);   aktifIlLayer = null; }
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }

    var il = ILLER_VERI.find(function(x) { return x.il === ilAdi; });

    if (gjIL) {
      var ilFeat = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (ilFeat) {
        aktifIlLayer = L.geoJSON(ilFeat, {
          style: {color: '#FF6B2B', weight: 2.5, fillColor: '#FF6B2B', fillOpacity: 0.14}
        }).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding: [30, 30], animate: true, duration: 0.6});
      }
    }

    if (gjILCE) {
      var ilceFeat = gjILCE.features.filter(function(f) { return f.properties.il === ilAdi; });
      if (ilceFeat.length > 0) {
        aktifIlceLayer = L.geoJSON({type: 'FeatureCollection', features: ilceFeat}, {
          style: {color: '#F5C842', weight: 1.5, fillColor: 'transparent', fillOpacity: 0, opacity: 0.7},
          onEachFeature: function(feat, layer) {
            layer.on('click', function(e) {
              L.DomEvent.stopPropagation(e);
              window.ilceSec(feat.properties.ilce, ilAdi);
            });
            layer.on('mouseover', function() { layer.setStyle({fillColor: '#F5C842', fillOpacity: 0.15, weight: 2}); });
            layer.on('mouseout',  function() { layer.setStyle({fillColor: 'transparent', fillOpacity: 0, weight: 1.5}); });
          }
        }).addTo(map);
      }
    }

    if (il) {
      var pinIkon = L.divIcon({className: '', iconSize: [16, 16], iconAnchor: [8, 8],
        html: '<div style="width:16px;height:16px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;animation:merkez-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([il.lat, il.lon], {icon: pinIkon}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilAdi + '</b><br>' +
          '<span style="font-family:monospace;font-size:.85em">' + il.lat.toFixed(6) + '°N, ' + il.lon.toFixed(6) + '°E</span><br>' +
          '<i style="font-size:.78em;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>' +
          '<a href="' + il.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>&nbsp;&nbsp;' +
          '<a href="ilceler.html#' + encodeURIComponent(ilAdi) + '" style="color:#F5C842;font-size:.78em">İlçeler →</a>' +
          ilPopupPaylasim(ilAdi, il.lat, il.lon, il.gm),
          {autoPan: true}).openPopup();

      document.getElementById('mi-adi').textContent = ilAdi;
      document.getElementById('mi-koord').textContent = il.lat.toFixed(6) + '°N, ' + il.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }

    document.querySelectorAll('.ik').forEach(function(el) {
      el.classList.toggle('aktif', el.dataset.il === ilAdi);
    });
    document.querySelector('.mw').scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  window.ilceSec = function(ilceAdi, ilAdi) {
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
        map.fitBounds(aktifIlceLayer.getBounds(), {padding: [40, 40], animate: true, duration: 0.5});
      }
    }

    var ilce = ILCELER_VERI.find(function(x) { return x.ilce === ilceAdi && x.il === ilAdi; });
    if (ilce) {
      var ico = L.divIcon({className: '', iconSize: [14, 14], iconAnchor: [7, 7],
        html: '<div style="width:14px;height:14px;background:#F5C842;border:2.5px solid #E8192C;border-radius:50%;animation:ilce-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([ilce.lat, ilce.lon], {icon: ico}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilceAdi + '</b><br>' +
          '<small style="color:#9a8878">' + ilAdi + '</small><br>' +
          '<span style="font-family:monospace;font-size:.85em">' + ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E</span><br>' +
          '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>')
        .openPopup();
      document.getElementById('mi-adi').textContent = ilceAdi + ' (' + ilAdi + ')';
      document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }
  };

  // Grid render
  function render(lst) {
    document.getElementById('sayi').textContent = lst.length + ' il';
    document.getElementById('grid').innerHTML = lst.map(function(il) {
      return '<div class="ik" data-il="' + il.il + '" onclick="ilSec(\'' + il.il.replace(/'/g, "\\'") + '\')">' +
        '<div class="ik-ad">' + il.il + '</div>' +
        '<div class="ik-kr">' + il.lat.toFixed(5) + '°N &nbsp;' + il.lon.toFixed(5) + '°E</div>' +
        '<div class="ik-lnk">' +
        '<a href="' + il.gm + '" target="_blank" onclick="event.stopPropagation()">Google Maps</a>' +
        '<span class="sp">·</span>' +
        '<a href="ilceler.html#' + encodeURIComponent(il.il) + '" style="color:var(--a)" onclick="event.stopPropagation()">İlçeler</a>' +
        '</div></div>';
    }).join('');
    document.getElementById('tbl').innerHTML = lst.map(function(il, i) {
      return '<tr><td style="color:#444">' + (i+1) + '</td>' +
        '<td class="nm" style="cursor:pointer" onclick="ilSec(\'' + il.il.replace(/'/g, "\\'") + '\')">' + il.il + '</td>' +
        '<td class="mn">' + il.lat.toFixed(6) + '</td>' +
        '<td class="mn">' + il.lon.toFixed(6) + '</td>' +
        '<td><a href="' + il.gm + '" target="_blank">Harita</a>&nbsp;' +
        '<a href="ilceler.html#' + encodeURIComponent(il.il) + '" style="color:var(--a)">İlçeler</a></td></tr>';
    }).join('');
  }
  render(ILLER_VERI);

  window.filtrele = function(q) {
    render(q ? ILLER_VERI.filter(function(il) {
      return il.il.toLowerCase().indexOf(q.toLowerCase()) > -1;
    }) : ILLER_VERI);
  };
})();
