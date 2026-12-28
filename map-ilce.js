// map-ilce.js
(function() {
  if (typeof L === 'undefined') { console.error('Leaflet yok!'); return; }

  var map = L.map('map', {center: [39.1, 35.5], zoom: 6, scrollWheelZoom: true});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://openstreetmap.org">OSM</a>', maxZoom: 19
  }).addTo(map);

  // Türkiye merkez pin
  var mI = L.divIcon({className:'',iconSize:[22,22],iconAnchor:[11,11],
    html:'<div style="width:22px;height:22px;background:#E8192C;border:3px solid #F5C842;border-radius:50%;animation:merkez-pulse 2s infinite"></div>'});
  L.marker([39.245472, 35.487361], {icon: mI}).addTo(map)
    .bindPopup('<b style="color:#F5C842">Türkiye'nin Tam Ortası</b><br>Eşrefpaşa, Yozgat<br><span style="font-family:monospace">39.245472°N 35.487361°E</span>');

  var gjIL = null, gjILCE = null;
  var aktifIlLayer = null, aktifIlceLayer = null, aktifPin = null, digerPinler = [];

  function hideLoading() {
    var el = document.getElementById('map-loading');
    if (el) el.classList.add('gizli');
  }

  fetchWithCache(GJ_IL_URL, 'gj_il', function(gj) { gjIL = gj; });

  fetchWithCache(GJ_ILCE_URL, 'gj_ilce', function(gj) {
    gjILCE = gj;
    hideLoading();
    var hash = decodeURIComponent(window.location.hash.replace('#', ''));
    if (hash) {
      var sel = document.getElementById('il-sec');
      if (sel) sel.value = hash;
      secIl(hash);
    }
  });

  function temizle() {
    if (aktifIlLayer)   { map.removeLayer(aktifIlLayer);   aktifIlLayer = null; }
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }
    digerPinler.forEach(function(m) { map.removeLayer(m); });
    digerPinler = [];
  }

  function paylasim(ad, lat, lon, gm) {
    var metin = ad + ' — ' + lat.toFixed(6) + '°N, ' + lon.toFixed(6) + '°E | Türkiye'nin Ortası';
    var url = encodeURIComponent('https://turkiyeninortasi.github.io/ilceler.html');
    var txt = encodeURIComponent(metin);
    return '<div style="margin-top:.6rem;padding-top:.5rem;border-top:1px solid #281010;display:flex;gap:.35rem;flex-wrap:wrap">'
      + '<a href="https://wa.me/?text=' + txt + '%20' + url + '" target="_blank" style="background:#25D366;color:#fff;padding:.2rem .5rem;border-radius:4px;font-size:.68rem;text-decoration:none">WA</a>'
      + '<a href="https://twitter.com/intent/tweet?text=' + txt + '&url=' + url + '" target="_blank" style="background:#000;color:#fff;padding:.2rem .5rem;border-radius:4px;font-size:.68rem;text-decoration:none">X</a>'
      + '<a href="mailto:?subject=' + encodeURIComponent(ad) + '&body=' + txt + '" style="background:#EA4335;color:#fff;padding:.2rem .5rem;border-radius:4px;font-size:.68rem;text-decoration:none">Mail</a>'
      + '</div>';
  }

  function secIl(ilAdi) {
    if (!gjILCE) { setTimeout(function() { secIl(ilAdi); }, 400); return; }
    temizle();
    if (!ilAdi) return;

    if (gjIL) {
      var f = gjIL.features.find(function(f) { return f.properties.il === ilAdi; });
      if (f) {
        aktifIlLayer = L.geoJSON(f, {style: {color:'#FF6B2B',weight:2.5,fillColor:'#FF6B2B',fillOpacity:.08}}).addTo(map);
        map.fitBounds(aktifIlLayer.getBounds(), {padding:[30,30],animate:true,duration:.6});
      }
    }

    var fs = gjILCE.features.filter(function(f) { return f.properties.il === ilAdi; });
    aktifIlceLayer = L.geoJSON({type:'FeatureCollection',features:fs}, {
      style: {color:'#F5C842',weight:1.5,fillColor:'transparent',fillOpacity:0,opacity:.7},
      onEachFeature: function(feat, layer) {
        layer.bindTooltip(
          '<b>' + feat.properties.ilce + '</b><br><small>' + feat.properties.il + '</small>',
          {permanent:false, sticky:true, opacity:1}
        );
        layer.on('click', function(e) {
          L.DomEvent.stopPropagation(e);
          secIlce(feat.properties.ilce, ilAdi);
        });
        layer.on('mouseover', function() { layer.setStyle({fillColor:'#F5C842',fillOpacity:.12,weight:2}); });
        layer.on('mouseout',  function() { layer.setStyle({fillColor:'transparent',fillOpacity:0,weight:1.5}); });
      }
    }).addTo(map);

    ILCELER.filter(function(x) { return x.il === ilAdi; }).forEach(function(ilce) {
      var ico = L.divIcon({className:'',iconSize:[8,8],iconAnchor:[4,4],
        html:'<div style="width:8px;height:8px;background:#F5C842;border:1.5px solid #E8192C;border-radius:50%;opacity:.85"></div>'});
      var m = L.marker([ilce.lat, ilce.lon], {icon:ico, title:ilce.ilce}).addTo(map);
      digerPinler.push(m);
    });

    renderGrid(ILCELER.filter(function(x) { return x.il === ilAdi; }));
  }

  function secIlce(ilceAdi, ilAdi) {
    if (aktifIlceLayer) { map.removeLayer(aktifIlceLayer); aktifIlceLayer = null; }
    if (aktifPin)       { map.removeLayer(aktifPin);       aktifPin = null; }
    if (gjILCE) {
      var f = gjILCE.features.find(function(f) { return f.properties.ilce === ilceAdi && f.properties.il === ilAdi; });
      if (f) {
        aktifIlceLayer = L.geoJSON(f, {style:{color:'#F5C842',weight:2.5,fillColor:'#F5C842',fillOpacity:.18}}).addTo(map);
        map.fitBounds(aktifIlceLayer.getBounds(), {padding:[50,50],animate:true,duration:.5});
      }
    }
    var ilce = ILCELER.find(function(x) { return x.ilce === ilceAdi && x.il === ilAdi; });
    if (ilce) {
      var ico = L.divIcon({className:'',iconSize:[16,16],iconAnchor:[8,8],
        html:'<div style="width:16px;height:16px;background:#F5C842;border:3px solid #E8192C;border-radius:50%;animation:ilce-pulse 1.5s infinite"></div>'});
      aktifPin = L.marker([ilce.lat, ilce.lon], {icon:ico}).addTo(map)
        .bindPopup('<b style="color:#F5C842">' + ilceAdi + '</b><br>'
          + '<small style="color:#9a8878">' + ilAdi + '</small><br>'
          + '<span style="font-family:monospace;font-size:.85em">' + ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E</span><br>'
          + '<i style="font-size:.78em;color:#9a8878">GADM 4.1 Poligon Centroid</i><br>'
          + '<a href="' + ilce.gm + '" target="_blank" style="color:#E8192C;font-size:.78em">Google Maps ↗</a>'
          + paylasim(ilceAdi + '(' + ilAdi + ')', ilce.lat, ilce.lon, ilce.gm),
          {autoPan:true, maxWidth:280}).openPopup();
      document.getElementById('mi-adi').textContent = ilceAdi + ' — ' + ilAdi;
      document.getElementById('mi-koord').textContent = ilce.lat.toFixed(6) + '°N, ' + ilce.lon.toFixed(6) + '°E';
      document.getElementById('map-info').classList.remove('gizli');
    }
    document.querySelectorAll('.ik').forEach(function(el) { el.classList.toggle('aktif', el.dataset.ilce === ilceAdi); });
    document.querySelector('.mw').scrollIntoView({behavior:'smooth', block:'start'});
  }

  function renderGrid(lst) {
    document.getElementById('sayi').textContent = lst.length + ' ilçe';
    document.getElementById('grid').innerHTML = lst.map(function(ilce) {
      var il = ilce.il.replace(/'/g, "\'"), ilcen = ilce.ilce.replace(/'/g, "\'");
      return '<div class="ik" data-ilce="' + ilce.ilce + '" onclick="secIlce(\'' + ilcen + '\',\'' + il + '\')">'
        + '<div class="ik-ad">' + ilce.ilce + '</div>'
        + '<div style="font-size:.66rem;color:var(--mu);margin-bottom:.12rem">' + ilce.il + '</div>'
        + '<div class="ik-kr">' + ilce.lat.toFixed(5) + '°N &nbsp;' + ilce.lon.toFixed(5) + '°E</div>'
        + '<div class="ik-lnk"><a href="' + ilce.gm + '" target="_blank" onclick="event.stopPropagation()">Google Maps</a></div>'
        + '</div>';
    }).join('');
  }

  document.getElementById('il-sec').addEventListener('change', function() { secIl(this.value); });
  document.getElementById('ilce-ara').addEventListener('input', function() {
    var q = this.value, il = document.getElementById('il-sec').value;
    var src = il ? ILCELER.filter(function(x) { return x.il === il; }) : ILCELER;
    renderGrid(q ? src.filter(function(x) { return x.ilce.toLowerCase().indexOf(q.toLowerCase()) > -1; }) : src);
  });
  window.secIlceBtn = secIlce;
})();
