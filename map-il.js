// map-il.js
// ILLER, ILCELER, GJ_IL_URL, GJ_ILCE_URL, fetchWithCache — parent sayfada tanımlı
(function() {
  if (typeof L === 'undefined') { console.error('Leaflet yok!'); return; }

  var map = L.map('map', {center: [39.1, 35.5], zoom: 6, scrollWheelZoom: true});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://openstreetmap.org">OSM</a>', maxZoom: 19
  }).addTo(map);

  // Merkez pin
  var mI = L.divIcon({className: '', iconSize: [22,22], iconAnchor: [11,11],
    html: '<div style="width:22px;height:22px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;animation:merkez-pulse 2s infinite"></div>'});
  L.marker([39.245472, 35.487361], {icon: mI}).addTo(map)
    .bindPopup('<div style="min-width:200px"><b style="color:#F5C842;font-size:.9rem">Türkiye'nin Tam Ortası</b><br>Eşrefpaşa, Yozgat<br><span style="color:#9a8878;font-size:.78rem">Yakın köy: Çandır</span><br><span style="font-family:monospace;font-size:.86rem">39.245472°N 35.487361°E</span><br><a href="https://www.google.com/maps?q=39.245472,35.487361" target="_blank" style="color:#E8192C;font-size:.75rem">Google Maps ↗</a></div>');

  var gjIL = null, gjILCE = null, aktifIl = null;
  var aktifIlLayer = null, aktifIlceLayer = null, aktifPin = null;

  function hideLoading() {
    var el = document.getElementById('map-loading');
    if (el) el.classList.add('gizli');
  }

  fetchWithCache(GJ_IL_URL, 'gj_il', function(gj) {
    gjIL = gj;
    hideLoading();
    L.geoJSON(gj, {
      style: function() { return {color:'#FF6B2B',weight:1,fillColor:'#2a1200',fillOpacity:.12}; },
      onEachFeature: function(feat, layer) {
        layer.on('click', function() { window.ilSec(feat.properties.il); });
        layer.on('mouseover', function() {
          if (aktifIl === feat.properties.il) return;
          layer.setStyle({color:'#FF8C42',weight:1.8,fillOpacity:.2});
        });
        layer.on('mouseout', function() {
          if (aktifIl === feat.properties.il) return;
          layer.setStyle({color:'#FF6B2B',weight:1,fillOpacity:.12});
        });
      }
    }).addTo(map);
  });

  fetchWithCache(GJ_ILCE_URL, 'gj_ilce', function(gj) { gjILCE = gj; });

  function paylasim(ad, lat, lon, gm, tip) {
    var metin = ad + ' — ' + lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E | Türkiye'nin Ortası';
    var url = encodeURIComponent('https://turkiyeninortasi.github.io/' + (tip === 'il' ? 'iller.html' : 'ilceler.html'));
    var txt = encodeURIComponent(metin);
    return '<div style="margin-top:.6rem;padding-top:.5rem;border-top:1px solid #281010">'
      + '<div style="font-size:.68rem;color:#9a8878;margin-bottom:.4rem">Paylaş / Share</div>'
      + '<div style="display:flex;gap:.35rem;flex-wrap:wrap">'
      + '<a href="https://wa.me/?text=' + txt + '%20' + url + '" target="_blank" style="background:#25D366;color:#fff;padding:.22rem .55rem;border-radius:4px;font-size:.68rem;text-decoration:none">WhatsApp</a>'
      + '<a href="https://twitter.com/intent/tweet?text=' + txt + '&url=' + url + '" target="_blank" style="background:#000;color:#fff;padding:.22rem .55rem;border-radius:4px;font-size:.68rem;text-decoration:none">X</a>'
      + '<a href="mailto:?subject=' + encodeURIComponent(ad) + '&body=' + txt + '" style="background:#EA4335;color:#fff;padding:.22rem .55rem;border-radius:4px;font-size:.68rem;text-decoration:none">Mail</a>'
      + '<button onclick="navigator.clipboard.writeText(\'' + metin.replace(/'/g, "\\'") + '\').then(function(){this.textContent=\'Kopyalandı ✓\';var b=this;setTimeout(function(){b.textContent=\'Kopyala\';},2000);}.bind(this))" style="background:rgba(245,200,66,.15);color:#F5C842;border:1px solid rgba(245,200,66,.3);padding:.22rem .55rem;border-radius:4px;font-size:.68rem;cursor:pointer">Kopyala</button>'
      + '</div></div>';
  }

  window.ilSec = function(ilAdi) {
    aktifIl = ilAdi;
    if (aktifIlLayer)   { map.removeLayer(aktifIlLayer);   aktifIlLayer = null; }
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }

    var il = ILLER.find(function(x) { return x.il === ilAdi; });

    if (gjIL) {
      var f = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (f) {
        aktifIlLayer = L.geoJSON(f, {style: {color:'#FF6B2B',weight:2.5,fillColor:'#FF6B2B',fillOpacity:.14}}).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding:[30,30],animate:true,duration:.6});
      }
    }

    if (gjILCE) {
      var fs = gjILCE.features.filter(function(f) { return f.properties.il === ilAdi; });
      if (fs.length > 0) {
        aktifIlceLayer = L.geoJSON({type:'FeatureCollection',features:fs}, {
          style: {color:'#F5C842',weight:1.5,fillColor:'transparent',fillOpacity:0,opacity:.7},
          onEachFeature: function(feat, layer) {
            layer.bindTooltip(feat.properties.ilce, {permanent:false,direction:'center',opacity:1});
            layer.on('click', function(e) {
              L.DomEvent.stopPropagation(e);
              ilceSec(feat.properties.ilce, ilAdi);
            });
            layer.on('mouseover', function() { layer.setStyle({fillColor:'#F5C842',fillOpacity:.15,weight:2}); });
            layer.on('mouseout',  function() { layer.setStyle({fillColor:'transparent',fillOpacity:0,weight:1.5}); });
          }
        }).addTo(map);
      }
    }

    if (il) {
      var pI = L.divIcon({className:'',iconSize:[16,16],iconAnchor:[8,8],
        html:'<div style="width:16px;height:16px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;animation:merkez-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([il.lat, il.lon], {icon: pI}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilAdi + '</b><br>'
          + '<span style="font-family:monospace;font-size:.85em">' + il.lat.toFixed(6) + '°N, ' + il.lon.toFixed(6) + '°E</span><br>'
          + '<i style="font-size:.78em;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>'
          + '<a href="' + il.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>'
          + '&nbsp;&nbsp;<a href="ilceler.html#' + encodeURIComponent(ilAdi) + '" style="color:#F5C842;font-size:.78em">İlçeler →</a>'
          + paylasim(ilAdi, il.lat, il.lon, il.gm, 'il'),
          {autoPan:true, maxWidth:300}).openPopup();
      document.getElementById('mi-adi').textContent = ilAdi;
      document.getElementById('mi-koord').textContent = il.lat.toFixed(6) + '°N, ' + il.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }
    document.querySelectorAll('.ik').forEach(function(el) { el.classList.toggle('aktif', el.dataset.il === ilAdi); });
    document.querySelector('.mw').scrollIntoView({behavior:'smooth', block:'start'});
  };

  function ilceSec(ilceAdi, ilAdi) {
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }
    if (gjILCE) {
      var f = gjILCE.features.find(function(f) { return f.properties.ilce === ilceAdi && f.properties.il === ilAdi; });
      if (f) {
        aktifIlceLayer = L.geoJSON(f, {style: {color:'#F5C842',weight:2.5,fillColor:'#F5C842',fillOpacity:.18}}).addTo(map);
        map.fitBounds(aktifIlceLayer.getBounds(), {padding:[40,40],animate:true,duration:.5});
      }
    }
    var ilce = ILCELER.find(function(x) { return x.ilce === ilceAdi && x.il === ilAdi; });
    if (ilce) {
      var ico = L.divIcon({className:'',iconSize:[14,14],iconAnchor:[7,7],
        html:'<div style="width:14px;height:14px;background:#F5C842;border:2.5px solid #E8192C;border-radius:50%;animation:ilce-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([ilce.lat, ilce.lon], {icon: ico}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilceAdi + '</b><br>'
          + '<small style="color:#9a8878">' + ilAdi + '</small><br>'
          + '<span style="font-family:monospace;font-size:.85em">' + ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E</span><br>'
          + '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>'
          + paylasim(ilceAdi + '(' + ilAdi + ')', ilce.lat, ilce.lon, ilce.gm, 'ilce'),
          {autoPan:true, maxWidth:300}).openPopup();
      document.getElementById('mi-adi').textContent = ilceAdi + ' (' + ilAdi + ')';
      document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }
  }

  function render(lst) {
    document.getElementById('sayi').textContent = lst.length + ' il';
    document.getElementById('grid').innerHTML = lst.map(function(il) {
      return '<div class="ik" data-il="' + il.il + '" onclick="ilSec(\'' + il.il.replace(/'/g, "\\'") + '\')">'
        + '<div class="ik-ad">' + il.il + '</div>'
        + '<div class="ik-kr">' + il.lat.toFixed(5) + '°N &nbsp;' + il.lon.toFixed(5) + '°E</div>'
        + '<div class="ik-lnk">'
        + '<a href="' + il.gm + '" target="_blank" onclick="event.stopPropagation()">Google Maps</a>'
        + '<span class="sp">·</span>'
        + '<a href="ilceler.html#' + encodeURIComponent(il.il) + '" style="color:var(--a)" onclick="event.stopPropagation()">İlçeler →</a>'
        + '</div></div>';
    }).join('');
    document.getElementById('tbl').innerHTML = lst.map(function(il, i) {
      return '<tr><td style="color:#444">' + (i+1) + '</td>'
        + '<td class="nm" style="cursor:pointer" onclick="ilSec(\'' + il.il.replace(/'/g, "\\'") + '\')">' + il.il + '</td>'
        + '<td class="mn">' + il.lat.toFixed(6) + '</td>'
        + '<td class="mn">' + il.lon.toFixed(6) + '</td>'
        + '<td><a href="' + il.gm + '" target="_blank">Harita</a>&nbsp;'
        + '<a href="ilceler.html#' + encodeURIComponent(il.il) + '" style="color:var(--a)">İlçeler</a></td></tr>';
    }).join('');
  }
  render(ILLER);
  window.filtrele = function(q) {
    render(q ? ILLER.filter(function(il) { return il.il.toLowerCase().indexOf(q.toLowerCase()) > -1; }) : ILLER);
  };
})();
