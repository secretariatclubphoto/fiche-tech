const GAS_API_URL = 'https://script.google.com/macros/s/AKfycbyL3W3tSLhq2Qkw51snuP5vCnlpHnng3GgLW4blsFaADnpZ4iUhwPZeMwwmM30Fbphm/exec';
    const STORAGE_KEY = 'pci2000_fiches_cache_v1';
    const THEME_KEY = 'i2k_portail_theme_v1';
    const FAV_KEY = 'pci2000_fiches_favs_v1';
    const CACHE_NAME = 'pci2000-fiches-pwa-v4';

    const POSES_FALLBACK_DATA = {
      '0-0':  { id: '1-TvDnxsHdvmfXhHS9wcNH5Xb8Nh0MHxw', title: 'Choix position' },
      '1-1':  { id: '1zlmHjYVzpPja3WyZgF7Abe7TVwhz1yge', title: '#001 — De face, poids sur une jambe' },
      '1-2':  { id: '18U_WUfrH6Zv71XPLKoksIMBrUXmRr_rr', title: '#002 — De trois quarts' },
      '1-3':  { id: '173PRb2eP5AoT-dPrxH95v0jaWH79tJET', title: '#003 — De profil complet' },
      '1-4':  { id: '1QJQuNYoDoSCDddRgi3nAGto0bVCOCHBr', title: '#004 — Profil corps, visage de face' },
      '1-5':  { id: '1Yuk51peLOX07mQBNhVRe_-s3LqAV3J4K', title: '#005 — Dos tourné' },
      '1-6':  { id: '1Tc1antsdqp_4KP60xWlVGzXu6Hkd1Q8v', title: '#006 — Mains dans les poches arrière' },
      '1-7':  { id: '1AEOwZGxe4GdxjZK4zrgiVicQRTNQAS8C', title: '#007 — Mains dans les poches avant' },
      '1-9':  { id: '1fCZ6ZtU4IO3aYNb8_A0hxKIzfqi7t4jC', title: '#009 — Une main sur la hanche' },
      '1-10': { id: '1UAmd8GFfSSdDoozd_JqsHcoryQBrrYFW', title: '#010 — Deux mains sur les hanches' },
      '1-11': { id: '1Vy1dWfbpgIvRP1ZJKRvTHJGlXVW93P3k', title: '#011 — Main dans les cheveux' },
      '1-12': { id: '1TdwBf_URBXjmFFIUKiuSYqyJo6J_3ikh', title: '#012 — Deux mains derrière la nuque' },
      '1-13': { id: '17X_sEC5saG-eWr1NHJinAGDt8CGz9usd', title: '#013 — Doigts effleurant le menton ou la joue' },
      '1-14': { id: '1Y_1wRFSPbRk-YcDjdY1PeheWum33ygEL', title: '#014 — Bras le long du corps' },
      '1-15': { id: '1aBTv7rPDhSGaLr14QOjfy1UgEOuYfzmp', title: '#015 — Une main tenant le revers de la veste' },
      '1-16': { id: '1mZd5Xmb4_DVTJcYYaCRYkgvG-yTyEhfi', title: '#016 — Ajustement de la montre ou du bouton de manchette' },
      '1-17': { id: '1GcyH29m0vORX7_yE5hWVdJ1DZT8fduAD', title: '#017 — Ajustement des lunettes' },
      '1-18': { id: '1_bg4YMe4wKLL87CnA68eXF2QGNxTZKp8', title: '#018 — Tête légèrement inclinée' },
      '1-19': { id: '1eTmUiGx1BwXd7-mtH3wqqmTKfzvb5Lv3', title: '#019 — Épaules légèrement rentrées' },
      '2-8':  { id: '1c3f-k7ELSVBauHmNa9U7IKsDl--dDtZY', title: '#028 — Buste tourné à 90°' },
      '2-9':  { id: '1BX0Lci723QhIc_urHgU8Mqwkn26TM51C', title: '#029 — Main glissée sous le col' }
    };

    const POSES_THEMES_CONFIG = [
      { index: 1, start: 1,   end: 20,  label: 'Debout : Classiques & Portrait' },
      { index: 2, start: 21,  end: 45,  label: 'Debout : Mode & Éditorial' },
      { index: 3, start: 46,  end: 70,  label: 'Debout : Mouvement & Dynamisme' },
      { index: 4, start: 71,  end: 110, label: 'Assis : Sur chaise ou tabouret' },
      { index: 5, start: 111, end: 140, label: 'Assis : Assis au sol' },
      { index: 6, start: 141, end: 165, label: 'Allongé : Sur le ventre' },
      { index: 7, start: 166, end: 190, label: 'Allongé : Sur le dos' },
      { index: 8, start: 191, end: 210, label: 'Allongé : Sur le côté & Fœtale' }
    ];

    const SHARED_CREATIVES_THEMES_CONFIG = [
      {
        index: 1,
        code: '001',
        label: 'Liquides & Fluides',
        fiches: [
          "Fiche - 001 - Gouttes d'huile sur l'eau",
          "Fiche - 002 - Encres et lait (Marbrure)",
          "Fiche - 003 - Éclaboussure de fruit",
          "Fiche - 004 - Fumée d'encens colorée",
          "Fiche - 005 - Bulles de savon iridescentes",
          "Fiche - 006 - Condensation sur verre froid",
          "Fiche - 007 - Goutte d'eau en collision",
          "Fiche - 008 - Café ou thé en mouvement",
          "Fiche - 009 - Bulles de soda sur un fruit",
          "Fiche - 010 - Glace et fleurs emprisonnées",
          "Fiche - 101 - Macro-cinétique : l'encre dans l'eau",
          "Fiche - 102 - Macrophotographie de « galaxies » de lait",
          "Fiche - 103 - Gouttelettes d'eau sur verre",
          "Fiche - 104 - Goutte de glycérine (Effet loupe)",
          "Fiche - 105 - Fines couches d'huile (Interférence)",
          "Fiche - 106 - Fluorescence UV",
          "Fiche - 107 - Lévitation de fumée (Inversion de gravité)"
        ]
      },
      {
        index: 2,
        code: '002',
        label: 'Matières & Surfaces',
        fiches: [
          "Fiche - 011 - Paysage d'épices",
          "Fiche - 012 - Papier froissé coloré",
          "Fiche - 013 - Cristaux de sucre ou de sel",
          "Fiche - 014 - Reflets de CD ou DVD",
          "Fiche - 015 - Grain du bois en lumière rasante",
          "Fiche - 016 - Tissus et mailles en transparence",
          "Fiche - 017 - Peinture acrylique qui se mélange",
          "Fiche - 018 - Métal brossé et étincelles",
          "Fiche - 019 - Plume d'oiseau et gouttes d'eau",
          "Fiche - 020 - Mousse de savon en macro",
          "Fiche - 108 - Photographie de cristaux de glace",
          "Fiche - 109 - Scanner Photography (Scanner Art)",
          "Fiche - 110 - Cristaux de vitamine C",
          "Fiche - 111 - Structure de papier",
          "Fiche - 112 - Scan-Déformation (Slit-scan manuel)",
          "Fiche - 113 - Texture de laiton et laine de fer",
          "Fiche - 114 - Chute de poudre (Farine ou talc)"
        ]
      },
      {
        index: 3,
        code: '003',
        label: 'Composition & Minimalisme',
        fiches: [
          "Fiche - 096 - Minimalisme architectural d'un coin de mur",
          "Fiche - 097 - Color Blocking avec feuilles cartonnées",
          "Fiche - 098 - Lignes directrices d'un radiateur ou persienne",
          "Fiche - 099 - Spirale de Fibonacci avec un légume",
          "Fiche - 100 - Espace négatif extrême"
        ]
      },
      {
        index: 4,
        code: '004',
        label: 'Couleurs & Polarisation',
        fiches: [
          "Fiche - 115 - Photo polarisante (Arc-en-ciel sur plastique)",
          "Fiche - 130 - Extinction de reflets sur vitre ou eau",
          "Fiche - 131 - Reflet conservé vs reflet supprimé (Diptyque)",
          "Fiche - 132 - Ciel profond et nuages contrastés",
          "Fiche - 133 - Feuillage brillant et saturation naturelle",
          "Fiche - 134 - Collage de ruban adhésif biréfringent",
          "Fiche - 135 - Contraintes mécaniques en direct (Pince ou flexion)",
          "Fiche - 136 - Écran LCD : angle d'extinction et moire chromatique",
          "Fiche - 137 - Eau et bulles sous lumière polarisée",
          "Fiche - 138 - Matières métalliques vs surfaces non métalliques",
          "Fiche - 139 - Dégradé de polarisation sur un grand plan"
        ]
      },
      {
        index: 5,
        code: '005',
        label: 'Longue Exposition & Light Painting',
        fiches: [
          "Fiche - 031 - Dessin au light painting",
          "Fiche - 032 - Orbe lumineuse (Light Orb)",
          "Fiche - 033 - Fantôme en pose longue",
          "Fiche - 034 - Zoom Burst (Effet vitesse)",
          "Fiche - 035 - Traînées de bougies en mouvement",
          "Fiche - 036 - Éclairage sélectif au pinceau lumineux",
          "Fiche - 037 - Mouvement ICM (Bougé intentionnel)",
          "Fiche - 038 - Cascade de lumière avec guirlande",
          "Fiche - 039 - Portrait immobile dans la foule floue",
          "Fiche - 040 - Éécriture lumineuse à l'envers",
          "Fiche - 116 - Light Painting avec des objets transparents",
          "Fiche - 117 - Time-Slice manuel (Tranches de temps)",
          "Fiche - 118 - Cinemagraph maison (Photo animée)",
          "Fiche - 119 - Light Painting au pochoir (Stencils)",
          "Fiche - 120 - Light-Painting avec un ventilateur"
        ]
      },
      {
        index: 6,
        code: '006',
        label: 'Ombres & Silhouettes',
        fiches: [
          "Fiche - 021 - Ombres de stores vénitiens",
          "Fiche - 022 - Ombre projetée par une passoire",
          "Fiche - 023 - Silhouette à la fenêtre",
          "Fiche - 024 - Ombres chinoises avec les mains",
          "Fiche - 025 - Ombre d'un verre d'eau (Caustiques)",
          "Fiche - 026 - Double ombre colorée",
          "Fiche - 027 - Rayon de soleil et poussière",
          "Fiche - 028 - Ombre d'une plante sur un mur",
          "Fiche - 029 - Portrait à travers une dentelle",
          "Fiche - 030 - Ombre allongée d'une figurine",
          "Fiche - 121 - Distorsion thermique (Effet mirage)"
        ]
      },
      {
        index: 7,
        code: '007',
        label: "Illusions d'Optique",
        fiches: [
          "Fiche - 061 - Perspective forcée (Géant et miniature)",
          "Fiche - 062 - Lévitation sur chaise ou tabouret",
          "Fiche - 063 - Objets en lévitation avec fil de pêche",
          "Fiche - 064 - Tableau vivant (Cadre vide)",
          "Fiche - 065 - Scène au sol vue du plafond (Flat Lay humain)",
          "Fiche - 066 - Fusion avec une pochette de vinyle ou un livre",
          "Fiche - 067 - Clones multiples dans la même pièce",
          "Fiche - 068 - Effet Droste (Image dans l'image)",
          "Fiche - 069 - Tête sans corps (Boîte carton)",
          "Fiche - 070 - Monde miniature avec figurines"
        ]
      },
      {
        index: 8,
        code: '008',
        label: 'Nature Morte & Objets',
        fiches: [
          "Fiche - 071 - Knolling (Organisation géométrique)",
          "Fiche - 072 - Nature morte clair-obscur (Style hollandais)",
          "Fiche - 073 - Explosion d'ingrédients (Deconstructed food)",
          "Fiche - 074 - Cœur de livre sculpté",
          "Fiche - 075 - Minimalisme monochrome",
          "Fiche - 076 - Objets anciens et poussière",
          "Fiche - 077 - Fleurs fanées en studio sombre",
          "Fiche - 078 - Alignement d'objets du quotidien",
          "Fiche - 079 - Couverts et reflets graphiques",
          "Fiche - 080 - Crayon taillé et copeaux en spirale",
          "Fiche - 122 - Nature morte stylisée (Flat Lay)"
        ]
      },
      {
        index: 9,
        code: '009',
        label: 'Miroirs & Symétries',
        fiches: [
          "Fiche - 051 - Miroir brisé ou morceaux de miroir",
          "Fiche - 052 - Mise en abyme (Miroir infini)",
          "Fiche - 053 - Reflet dans une flaque d'eau maison",
          "Fiche - 054 - Reflet dans l'iris de l'œil",
          "Fiche - 055 - Reflet sur une cuillère en inox",
          "Fiche - 056 - Miroir posé dans le jardin ou sur un tapis",
          "Fiche - 057 - Reflet dans des lunettes de soleil",
          "Fiche - 058 - Symétrie architecturale d'un escalier",
          "Fiche - 059 - Reflet sur une surface de café noir",
          "Fiche - 060 - Double portrait miroir de profil",
          "Fiche - 123 - Effet kaléidoscope artisanal"
        ]
      },
      {
        index: 10,
        code: '010',
        label: 'Réfraction & Transparence',
        fiches: [
          "Fiche - 041 - Monde inversé dans une boule de cristal",
          "Fiche - 042 - Rayures déformées derrière un verre d'eau",
          "Fiche - 043 - Arc-en-ciel avec un prisme",
          "Fiche - 044 - Bokeh en forme de cœur",
          "Fiche - 045 - Filtre plastique devant l'objectif",
          "Fiche - 046 - Photo à travers un rouleau de papier toilette",
          "Fiche - 047 - Voile onirique avec vaseline",
          "Fiche - 048 - Reflet sur écran de smartphone",
          "Fiche - 049 - Multi-exposition avec prisme ou verre",
          "Fiche - 050 - Regard à travers une vitre mouillée",
          "Fiche - 124 - Freelensing (Bascule d'objectif libre)",
          "Fiche - 125 - Effet Orton (Flou onirique)",
          "Fiche - 126 - Photo anamorphique avec un cylindre"
        ]
      },
      {
        index: 11,
        code: '011',
        label: 'Autoportraits & Détails',
        fiches: [
          "Fiche - 091 - Autoportrait caché derrière un objet",
          "Fiche - 092 - Autoportrait matinal au lit",
          "Fiche - 093 - Reflet dans une tasse de café du matin",
          "Fiche - 094 - Autoportrait en flou de mouvement",
          "Fiche - 095 - Pieds ou chaussures en perspective basse"
        ]
      },
      {
        index: 12,
        code: '012',
        label: 'Portraits Créatifs',
        fiches: [
          "Fiche - 081 - Portrait dans la baignoire lactée",
          "Fiche - 082 - Portrait éclairé par un écran d'ordinateur",
          "Fiche - 083 - Portrait derrière une passoire de cuisine",
          "Fiche - 084 - Cheveux en mouvement (Hair flip)",
          "Fiche - 085 - Portrait double exposition (Profil et plantes)",
          "Fiche - 086 - Portrait dans l'embrasure d'une porte",
          "Fiche - 087 - Portrait en plongée dans les escaliers",
          "Fiche - 088 - Mains expressives en noir et blanc",
          "Fiche - 089 - Portrait avec projection de diapositives ou projecteur",
          "Fiche - 090 - Portrait derrière un verre embué",
          "Fiche - 127 - Shooting through (À travers des objets)",
          "Fiche - 128 - Effet vapeur et miroir (Film noir)",
          "Fiche - 129 - Double regard avec une vitre (Portrait fantôme)"
        ]
      }
    ];

    function buildDefaultCreativesSheetData() {
      const map = {
        '0-0': { id: '', dataUrl: '', title: 'Fiche - 000 - Guide Créatives' }
      };
      SHARED_CREATIVES_THEMES_CONFIG.forEach(cfg => {
        const pad2 = (cfg.index < 10 ? '0' : '') + cfg.index;
        map[cfg.index + '-0'] = {
          id: '',
          dataUrl: '',
          title: '#' + pad2 + ' — ' + cfg.label
        };
        cfg.fiches.forEach((ficheName, idx) => {
          const pos = idx + 1;
          const match = String(ficheName).match(/Fiche\s*[-—:]?\s*#?(\d{1,3})/i);
          const num = match ? parseInt(match[1], 10) : pos;
          const p3 = String(num).padStart(3, '0');
          const cleanTitle = '#' + p3 + ' — ' + String(ficheName).replace(/^Fiche\s*-\s*\d{3}\s*-\s*/i, '');
          const entry = { id: '', dataUrl: '', title: cleanTitle };
          map[cfg.index + '-' + pos] = entry;
          map[pad2 + '-' + pos] = entry;
          map[p3] = entry;
          map[String(num)] = entry;
        });
      });
      return map;
    }

    const CREATIVES_FALLBACK_DATA = buildDefaultCreativesSheetData();

    const POSES_ROOT_MARGINS = {
      margeGauche: 1.6, margeDroite: 1.6,
      margeHaut: 23.8, margeBas: 93.5,
      ecartHorizontal: 1.3, ecartVertical: 2.0
    };

    const GRID_MARGINS = {
      margeGauche: 1.5, margeDroite: 1.5,
      margeHaut: 16.0, margeBas: 92.2,
      ecartHorizontal: 0.6, ecartVertical: 0.6
    };

    let CATALOGS = null;
    let SEARCH_INDEX = [];
    let SHEET_DATA = {};
    let DATA = {};
    let historyStack = ['root'];
    let isPreloadingOffline = false;

    const themeButtons = document.querySelectorAll('.theme-btn');
    const metaThemeColor = document.getElementById('metaThemeColor');
    const themeMeta = {
      dark: { color: '#090b0f' },
      highkey: { color: '#0055a5' },
      night: { color: '#160303' }
    };

    function applyTheme(themeName) {
      const validTheme = themeMeta[themeName] ? themeName : 'dark';
      document.body.classList.remove('theme-highkey', 'theme-night');
      if (validTheme === 'highkey') document.body.classList.add('theme-highkey');
      else if (validTheme === 'night') document.body.classList.add('theme-night');

      themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === validTheme);
      });
      if (metaThemeColor) metaThemeColor.setAttribute('content', themeMeta[validTheme].color);
      try { localStorage.setItem(THEME_KEY, validTheme); } catch (e) {}
    }

    let savedTheme = 'dark';
    try { savedTheme = localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) {}
    applyTheme(savedTheme);

    themeButtons.forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });

    function normalizeText(str) {
      return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }

    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function getFavorites() {
      try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; }
    }

    function saveFavorites(list) {
      localStorage.setItem(FAV_KEY, JSON.stringify(list));
    }

    function getEntry(code) { return SHEET_DATA[code] || { id: '', title: code, rawName: code }; }
    function getId(code) { return getEntry(code).id; }
    function getTitle(code) { return getEntry(code).title; }
    function driveImg(id, sz = 2000) {
      const clean = String(id || '').trim();
      if (!clean) return '';
      if (clean.startsWith('data:image/') || clean.startsWith('http://') || clean.startsWith('https://')) {
        return clean;
      }
      return 'https://drive.google.com/thumbnail?id=' + clean + '&sz=w' + sz;
    }

    function pad3(num) {
      const s = String(num);
      return s.length >= 3 ? s : ('000' + s).slice(-3);
    }

    function findPoseEntryByCandidates(candidates) {
      const sources = [SHEET_DATA, POSES_FALLBACK_DATA];
      for (let s = 0; s < sources.length; s++) {
        const src = sources[s];
        if (!src || typeof src !== 'object') continue;
        for (let i = 0; i < candidates.length; i++) {
          const key = candidates[i];
          if (src[key] && src[key].id) return { key, entry: src[key] };
        }
        const keys = Object.keys(src);
        for (let c = 0; c < candidates.length; c++) {
          const target = String(candidates[c]).trim().toLowerCase();
          for (let k = 0; k < keys.length; k++) {
            if (String(keys[k]).trim().toLowerCase() === target && src[keys[k]] && src[keys[k]].id) {
              return { key: keys[k], entry: src[keys[k]] };
            }
          }
        }
      }
      return null;
    }

    function getPoseThemeMapping(num) {
      for (let t = 0; t < POSES_THEMES_CONFIG.length; t++) {
        const cfg = POSES_THEMES_CONFIG[t];
        if (num >= cfg.start && num <= cfg.end) {
          return { themeIndex: cfg.index, posInTheme: num - cfg.start + 1 };
        }
      }
      return null;
    }

    function getPoseFicheEntry(num) {
      const p3 = pad3(num);
      const candidates = [p3, String(num)];
      const mapping = getPoseThemeMapping(num);
      if (mapping) {
        const pad2Theme = (mapping.themeIndex < 10 ? '0' : '') + mapping.themeIndex;
        candidates.unshift(mapping.themeIndex + '-' + mapping.posInTheme);
        candidates.push(pad2Theme + '-' + mapping.posInTheme);
      }
      const found = findPoseEntryByCandidates(candidates);
      if (found && found.entry) {
        return { code: p3, id: found.entry.id || '', title: found.entry.title || ('#' + p3 + ' — Fiche ' + p3) };
      }
      return { code: p3, id: '', title: '#' + p3 + ' — Fiche ' + p3 };
    }

    function buildPosesRootZones() {
      const cols = 4, rows = 2;
      const usableW = 100 - POSES_ROOT_MARGINS.margeGauche - POSES_ROOT_MARGINS.margeDroite - ((cols - 1) * POSES_ROOT_MARGINS.ecartHorizontal);
      const usableH = (POSES_ROOT_MARGINS.margeBas - POSES_ROOT_MARGINS.margeHaut) - ((rows - 1) * POSES_ROOT_MARGINS.ecartVertical);
      const cardW = usableW / cols, cardH = usableH / rows;
      return POSES_THEMES_CONFIG.map((cfg, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const pad2 = (cfg.index < 10 ? '0' : '') + cfg.index;
        return {
          id: 'theme' + cfg.index,
          code: cfg.index + '-0',
          label: '#' + pad2 + ' — ' + cfg.label + ' (' + pad3(cfg.start) + '–' + pad3(cfg.end) + ')',
          x: POSES_ROOT_MARGINS.margeGauche + col * (cardW + POSES_ROOT_MARGINS.ecartHorizontal),
          y: POSES_ROOT_MARGINS.margeHaut + row * (cardH + POSES_ROOT_MARGINS.ecartVertical),
          w: cardW,
          h: cardH
        };
      });
    }

    function buildPosesData() {
      const data = {};
      const rootFound = findPoseEntryByCandidates(['0-0', '000']);
      const rootId = (rootFound && rootFound.entry && rootFound.entry.id) ? rootFound.entry.id : POSES_FALLBACK_DATA['0-0'].id;
      const rootTitle = (rootFound && rootFound.entry && rootFound.entry.title) ? rootFound.entry.title : 'Choix position';
      data.root = {
        type: 'root',
        code: '0-0',
        title: (CATALOGS && CATALOGS.poses && CATALOGS.poses.title) || rootTitle,
        imageId: rootId,
        zones: buildPosesRootZones(),
        fiches: []
      };
      POSES_THEMES_CONFIG.forEach(cfg => {
        const themeKey = 'theme' + cfg.index;
        const pad2 = (cfg.index < 10 ? '0' : '') + cfg.index;
        const themeFound = findPoseEntryByCandidates([cfg.index + '-0', pad2 + '-0']);
        const themeTitle = (themeFound && themeFound.entry && themeFound.entry.title) ? themeFound.entry.title : ('#' + pad2 + ' — ' + cfg.label);
        const ficheList = [];
        for (let n = cfg.start; n <= cfg.end; n++) {
          const p3 = pad3(n);
          const ficheKey = 'fiche_' + p3;
          const ficheEntry = getPoseFicheEntry(n);
          ficheList.push({ id: ficheKey, num: n, code: p3, imageId: ficheEntry.id, title: ficheEntry.title });
          data[ficheKey] = { type: 'fiche', code: p3, title: ficheEntry.title, imageId: ficheEntry.id, zones: [], fiches: [] };
        }
        data[themeKey] = {
          type: 'theme',
          code: cfg.index + '-0',
          title: themeTitle + ' (' + pad3(cfg.start) + ' à ' + pad3(cfg.end) + ')',
          imageId: '',
          zones: [],
          fiches: ficheList
        };
      });
      return data;
    }

    function getAutoCodesForTheme(themeIndex) {
      const list = [];
      Object.keys(SHEET_DATA).forEach(rawKey => {
        const parts = rawKey.trim().split('-');
        if (parts.length !== 2) return;
        const left = parseInt(parts[0], 10), right = parseInt(parts[1], 10);
        if (isNaN(left) || isNaN(right)) return;
        if (themeIndex === 0) { if (left > 0 && right === 0) list.push({ order: left, code: rawKey }); }
        else { if (left === themeIndex && right > 0) list.push({ order: right, code: rawKey }); }
      });
      list.sort((a, b) => a.order - b.order);
      return list.map(item => item.code);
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
      const count = codes.length;
      if (!count) return [];
      const { cols, rows } = getAutoLayout(count);
      const usableW = 100 - GRID_MARGINS.margeGauche - GRID_MARGINS.margeDroite - ((cols - 1) * GRID_MARGINS.ecartHorizontal);
      const usableH = (GRID_MARGINS.margeBas - GRID_MARGINS.margeHaut) - ((rows - 1) * GRID_MARGINS.ecartVertical);
      const cardW = usableW / cols, cardH = usableH / rows;
      return codes.map((code, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        return {
          id: prefix + (i + 1),
          code,
          label: getEntry(code).title,
          x: GRID_MARGINS.margeGauche + col * (cardW + GRID_MARGINS.ecartHorizontal),
          y: GRID_MARGINS.margeHaut + row * (cardH + GRID_MARGINS.ecartVertical),
          w: cardW,
          h: cardH
        };
      });
    }

    function fetchJsonpFromGas(url) {
      return new Promise((resolve, reject) => {
        const cb = 'gasJsonpCallback_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
        const script = document.createElement('script');
        let done = false;
        const cleanup = () => {
          if (script.parentNode) script.parentNode.removeChild(script);
          try { delete window[cb]; } catch (e) { window[cb] = undefined; }
        };
        const timer = setTimeout(() => { if (!done) { done = true; cleanup(); reject(new Error('Timeout')); } }, 15000);
        window[cb] = data => { if (!done) { done = true; clearTimeout(timer); cleanup(); resolve(data); } };
        script.onerror = () => { if (!done) { done = true; clearTimeout(timer); cleanup(); reject(new Error('Erreur réseau')); } };
        script.src = url + (url.includes('?') ? '&' : '?') + 'action=api&callback=' + cb;
        document.body.appendChild(script);
      });
    }

    function ensurePosesCatalog() {
      if (!CATALOGS) CATALOGS = {};
      if (!CATALOGS.poses) {
        CATALOGS.poses = { title: 'Guides des poses', data: POSES_FALLBACK_DATA };
      } else if (!CATALOGS.poses.title) {
        CATALOGS.poses.title = 'Guides des poses';
      }
    }

    function ensureCreativesCatalog() {
      if (!CATALOGS) CATALOGS = {};
      const rawCat = CATALOGS.creatives;
      const rawData = (rawCat && typeof rawCat === 'object' && rawCat.data && typeof rawCat.data === 'object')
        ? rawCat.data
        : {};
      const merged = { ...CREATIVES_FALLBACK_DATA };
      Object.keys(rawData).forEach(k => {
        const item = rawData[k];
        if (!item) return;
        const prev = merged[k] || {};
        merged[k] = {
          id: item.id || item.imageId || prev.id || '',
          dataUrl: item.dataUrl || item.b64 || prev.dataUrl || '',
          title: item.title || prev.title || k,
          rawName: item.rawName || prev.rawName || item.title || k
        };
      });
      CATALOGS.creatives = {
        title: (rawCat && rawCat.title) ? rawCat.title : 'CRÉATIVES',
        data: merged
      };
    }

    function ensureAllCatalogs() {
      ensurePosesCatalog();
      ensureCreativesCatalog();
    }

    async function preloadAllImagesOffline() {
      if (isPreloadingOffline || !CATALOGS) return;
      const uniqueIds = new Set();
      Object.entries(CATALOGS).forEach(([catKey, cat]) => {
        if (cat && cat.data) {
          Object.values(cat.data).forEach(e => {
            const mediaId = e && (e.id || e.dataUrl);
            if (mediaId) uniqueIds.add(mediaId);
          });
        }
        if (catKey === 'poses') Object.values(POSES_FALLBACK_DATA).forEach(e => { if (e && e.id) uniqueIds.add(e.id); });
      });
      const idList = Array.from(uniqueIds);
      const total = idList.length;
      if (!total) return;

      isPreloadingOffline = true;
      const btn = document.getElementById('offlineBtn');
      const bar = document.getElementById('offlineBar');
      const txt = document.getElementById('offlineStatusText');
      const cnt = document.getElementById('offlineCounter');
      const fill = document.getElementById('offlineProgressFill');

      if (btn) { btn.disabled = true; btn.textContent = '⏳ Cache...'; }
      if (bar) bar.style.display = 'block';
      if (fill) fill.style.width = '0%';
      let done = 0;
      const cache = ('caches' in window) ? await caches.open(CACHE_NAME) : null;

      for (let i = 0; i < idList.length; i += 5) {
        await Promise.all(idList.slice(i, i + 5).map(async id => {
          try {
            const u = driveImg(id, 2000);
            if (u && u.startsWith('http') && cache && !(await cache.match(u))) {
              const res = await fetch(u, { mode: 'no-cors' });
              if (res) await cache.put(u, res.clone());
            }
          } catch (e) {}
          done++;
          const pct = Math.round((done / total) * 100);
          if (cnt) cnt.textContent = `${done} / ${total} (${pct}%)`;
          if (fill) fill.style.width = pct + '%';
        }));
      }

      isPreloadingOffline = false;
      if (btn) { btn.disabled = false; btn.textContent = '✅ Hors-ligne'; }
      if (txt) txt.textContent = `Toutes les fiches (${total}) sont enregistrées hors-ligne !`;
      if (bar) setTimeout(() => { bar.style.display = 'none'; }, 4000);
    }

    function setupPwaInstall() {
      let deferredPrompt = null;
      const installBtn = document.getElementById('btnInstallPwa');
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (!isStandalone && installBtn) {
        if (isMobile) installBtn.classList.add('visible');
        window.addEventListener('beforeinstallprompt', e => {
          e.preventDefault();
          deferredPrompt = e;
          installBtn.classList.add('visible');
        });
        installBtn.addEventListener('click', async () => {
          if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') installBtn.classList.remove('visible');
            deferredPrompt = null;
          } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
            alert("Sur iPhone / iPad :\n1. Appuyez sur l'icône Partager (carré avec flèche vers le haut) en bas de Safari.\n2. Sélectionnez « Sur l'écran d'accueil ».");
          } else {
            alert("Pour installer l'application sur Android :\n1. Ouvrez le menu ⋮ en haut à droite de Chrome.\n2. Appuyez sur « Ajouter à l'écran d'accueil » puis « Installer ».");
          }
        });
        window.addEventListener('appinstalled', () => {
          deferredPrompt = null;
          installBtn.classList.remove('visible');
        });
      }

      if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('./sw.js').then(reg => reg.update()).catch(() => {});
        });
      }
    }

    function initZoomGestures() {
      const vp = document.getElementById('zoomViewport');
      if (!vp) return;
      let drag = false, sx = 0, sy = 0, pDist = 0, pScale = 1, lastTap = 0;
      vp.addEventListener('dblclick', () => {
        if (zoomScale > 1) resetZoom(); else { zoomScale = 2; updateZoomTransform(); }
      });
      vp.addEventListener('wheel', e => { e.preventDefault(); changeZoom(e.deltaY < 0 ? 0.25 : -0.25); }, { passive: false });
      vp.addEventListener('mousedown', e => { if (zoomScale > 1) { drag = true; sx = e.clientX - zoomX; sy = e.clientY - zoomY; } });
      window.addEventListener('mousemove', e => { if (drag) { zoomX = e.clientX - sx; zoomY = e.clientY - sy; updateZoomTransform(); } });
      window.addEventListener('mouseup', () => drag = false);
      vp.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
          drag = false;
          pDist = Math.hypot(e.touches[1].clientX - e.touches[0].clientX, e.touches[1].clientY - e.touches[0].clientY);
          pScale = zoomScale;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTap < 280) {
            if (zoomScale > 1) resetZoom(); else { zoomScale = 2; updateZoomTransform(); }
            lastTap = 0; return;
          }
          lastTap = now;
          if (zoomScale > 1) { drag = true; sx = e.touches[0].clientX - zoomX; sy = e.touches[0].clientY - zoomY; }
        }
      }, { passive: true });
      vp.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && pDist > 0) {
          e.preventDefault();
          const d = Math.hypot(e.touches[1].clientX - e.touches[0].clientX, e.touches[1].clientY - e.touches[0].clientY);
          zoomScale = Math.min(4, Math.max(1, +(pScale * (d / pDist)).toFixed(2)));
          if (zoomScale === 1) { zoomX = 0; zoomY = 0; }
          updateZoomTransform();
        } else if (e.touches.length === 1 && drag && zoomScale > 1) {
          e.preventDefault();
          zoomX = e.touches[0].clientX - sx;
          zoomY = e.touches[0].clientY - sy;
          updateZoomTransform();
        }
      }, { passive: false });
      vp.addEventListener('touchend', () => { drag = false; pDist = 0; });
      window.addEventListener('keydown', e => { if (e.key === 'Escape') closeZoomModal(); });
    }

    let zoomScale = 1, zoomX = 0, zoomY = 0;
    function updateZoomTransform() {
      document.getElementById('zoomImage').style.transform = `translate(${zoomX}px, ${zoomY}px) scale(${zoomScale})`;
      document.getElementById('zoomLevelBadge').textContent = Math.round(zoomScale * 100) + '%';
    }
    function openZoomModal() {
      const mainImg = document.getElementById('mainImage');
      if (!mainImg || !mainImg.src || mainImg.style.display === 'none') return;
      const node = DATA[historyStack[historyStack.length - 1]];
      document.getElementById('zoomImage').src = mainImg.src;
      document.getElementById('zoomTitle').textContent = node ? node.title : 'Fiche technique';
      resetZoom();
      document.getElementById('zoomModal').style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
    function closeZoomModal() {
      document.getElementById('zoomModal').style.display = 'none';
      document.body.style.overflow = '';
    }
    function changeZoom(delta) {
      zoomScale = Math.min(4, Math.max(1, +(zoomScale + delta).toFixed(2)));
      if (zoomScale === 1) { zoomX = 0; zoomY = 0; }
      updateZoomTransform();
    }
    function resetZoom() { zoomScale = 1; zoomX = 0; zoomY = 0; updateZoomTransform(); }
