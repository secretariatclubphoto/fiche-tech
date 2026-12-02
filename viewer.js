(function () {
  var CONFIG = window.FICHE_CONFIG || {};
  var SHEET_DATA = {};
  var DATA = {};
  var historyStack = ['root'];

  var GRID_MARGINS = Object.assign({
    margeGauche: 1.5,
    margeDroite: 1.5,
    margeHaut: 16.0,
    margeBas: 92.2,
    ecartHorizontal: 0.6,
    ecartVertical: 0.6
  }, CONFIG.margins || {});

  function getEntry(code) {
    return SHEET_DATA[code] || { id: "", title: code, rawName: code };
  }

  function getId(code) {
    return getEntry(code).id;
  }

  function getTitle(code) {
    return getEntry(code).title;
  }

  function driveImg(id) {
    return 'https://drive.google.com/thumbnail?id=' + id + '&sz=w2000';
  }

  function getAutoCodesForTheme(themeIndex) {
    var list = [];
    var keys = Object.keys(SHEET_DATA);

    for (var i = 0; i < keys.length; i++) {
      var rawKey = keys[i];
      var parts = rawKey.trim().split("-");
      if (parts.length !== 2) continue;

      var left = parseInt(parts[0], 10);
      var right = parseInt(parts[1], 10);
      if (isNaN(left) || isNaN(right)) continue;

      if (themeIndex === 0) {
        if (left > 0 && right === 0) list.push({ order: left, code: rawKey });
      } else {
        if (left === themeIndex && right > 0) list.push({ order: right, code: rawKey });
      }
    }

    list.sort(function (a, b) { return a.order - b.order; });
    return list.map(function (item) { return item.code; });
  }

  function getAutoLayout(count) {
    if (count <= 3) return { cols: count, rows: 1 };
    if (count === 4) return { cols: 2, rows: 2 };
    if (count <= 6) return { cols: 3, rows: 2 };
    if (count <= 8) return { cols: 4, rows: 2 };
    if (count <= 10) return { cols: 5, rows: 2 };
    if (count <= 12) return { cols: 4, rows: 3 };
    if (count <= 15) return { cols: 5, rows: 3 };
    return { cols: 6, rows: Math.ceil(count / 6) };
  }

  function makeAutoGrid(prefix, codes) {
    var count = codes.length;
    if (count === 0) return [];

    var layout = getAutoLayout(count);
    var cols = layout.cols;
    var rows = layout.rows;

    var usableW = 100 - GRID_MARGINS.margeGauche - GRID_MARGINS.margeDroite - ((cols - 1) * GRID_MARGINS.ecartHorizontal);
    var usableH = (GRID_MARGINS.margeBas - GRID_MARGINS.margeHaut) - ((rows - 1) * GRID_MARGINS.ecartVertical);
    var cardW = usableW / cols;
    var cardH = usableH / rows;

    var zones = [];
    for (var i = 0; i < count; i++) {
      var code = codes[i];
      var col = i % cols;
      var row = Math.floor(i / cols);
      var entry = getEntry(code);

      zones.push({
        id: prefix + (i + 1),
        code: code,
        label: entry.title,
        x: GRID_MARGINS.margeGauche + col * (cardW + GRID_MARGINS.ecartHorizontal),
        y: GRID_MARGINS.margeHaut + row * (cardH + GRID_MARGINS.ecartVertical),
        w: cardW,
        h: cardH
      });
    }
    return zones;
  }

  function buildAllData() {
    var data = {};
    var themeCodes = getAutoCodesForTheme(0);

    data.root = {
      code: "0-0",
      title: getTitle("0-0"),
      imageId: getId("0-0"),
      zones: makeAutoGrid("theme", themeCodes)
    };

    for (var t = 0; t < themeCodes.length; t++) {
      var themeCode = themeCodes[t];
      var themeIndex = parseInt(themeCode.trim().split("-")[0], 10);
      var themeKey = "theme" + (t + 1);
      var ficheCodes = getAutoCodesForTheme(themeIndex);

      data[themeKey] = {
        code: themeCode,
        title: getTitle(themeCode),
        imageId: getId(themeCode),
        zones: makeAutoGrid("t" + themeIndex + "_p", ficheCodes)
      };

      for (var f = 0; f < ficheCodes.length; f++) {
        var ficheCode = ficheCodes[f];
        var ficheKey = "t" + themeIndex + "_p" + (f + 1);
        data[ficheKey] = {
          code: ficheCode,
          title: getTitle(ficheCode),
          imageId: getId(ficheCode),
          zones: []
        };
      }
    }
    return data;
  }

  function render(nodeKey) {
    var node = DATA[nodeKey];
    if (!node || !node.imageId) {
      alert("Cette fiche sera ajoutée très prochainement (" + nodeKey + ").");
      historyStack.pop();
      return;
    }

    var imgEl = document.getElementById('mainImage');
    imgEl.onerror = function () {
      this.onerror = null;
      this.src = 'https://lh3.googleusercontent.com/d/' + node.imageId + '=w2000';
    };
    imgEl.src = driveImg(node.imageId);

    var topBanner = document.getElementById('topBanner');
    topBanner.style.display = (nodeKey === 'root') ? 'block' : 'none';

    var navBar = document.getElementById('navBar');
    if (historyStack.length > 1) {
      navBar.style.display = 'block';
      document.getElementById('breadcrumb').innerText = node.title;
    } else {
      navBar.style.display = 'none';
    }

    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    if (historyStack.length === 3 && node.zones.length === 0) {
      prevBtn.style.display = 'block';
      nextBtn.style.display = 'block';
    } else {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    }

    var svg = document.getElementById('overlay');
    svg.innerHTML = '';

    node.zones.forEach(function (zone) {
      var rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", zone.x);
      rect.setAttribute("y", zone.y);
      rect.setAttribute("width", zone.w);
      rect.setAttribute("height", zone.h);
      rect.setAttribute("rx", "1");
      rect.setAttribute("class", "hotspot");

      var title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = zone.label;
      rect.appendChild(title);

      rect.onclick = function () {
        historyStack.push(zone.id);
        render(zone.id);
      };
      svg.appendChild(rect);
    });
  }

  window.navigateSibling = function (direction) {
    if (historyStack.length < 3) return;
    var parentThemeKey = historyStack[historyStack.length - 2];
    var currentFicheKey = historyStack[historyStack.length - 1];
    var parentNode = DATA[parentThemeKey];
    if (!parentNode || !parentNode.zones || parentNode.zones.length === 0) return;

    var siblings = parentNode.zones;
    var currentIndex = siblings.findIndex(function (s) { return s.id === currentFicheKey; });
    if (currentIndex === -1) return;

    var nextIndex = (currentIndex + direction + siblings.length) % siblings.length;
    var nextFicheKey = siblings[nextIndex].id;
    historyStack[historyStack.length - 1] = nextFicheKey;
    render(nextFicheKey);
  };

  window.goBack = function () {
    if (historyStack.length > 1) {
      historyStack.pop();
      render(historyStack[historyStack.length - 1]);
    }
  };

  // Gestion du swipe tactile gauche/droite sur smartphone
  var touchStartX = 0;
  document.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    var diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50 && historyStack.length === 3) {
      window.navigateSibling(diff < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Chargement des données depuis Google Apps Script (JSON) ou données locales
  function init() {
    if (CONFIG.data) {
      SHEET_DATA = CONFIG.data;
      DATA = buildAllData();
      render('root');
      return;
    }

    if (CONFIG.apiUrl) {
      document.getElementById('topBanner').textContent = "CHARGEMENT DES FICHES...";
      fetch(CONFIG.apiUrl)
        .then(function (res) { return res.json(); })
        .then(function (json) {
          document.getElementById('topBanner').textContent = CONFIG.bannerText || "CLIQUEZ SUR LES THÈMES";
          SHEET_DATA = json;
          DATA = buildAllData();
          render('root');
        })
        .catch(function (err) {
          document.getElementById('topBanner').textContent = "ERREUR DE CHARGEMENT";
          console.error(err);
        });
    }
  }

  window.addEventListener('DOMContentLoaded', init);
})();
