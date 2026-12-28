/* Home console: globe on the stage; projects, crossing and index in the dock. */

// ── Projects ──
const PROJECTS = [
  { id:'collovlabs', title:'Collov Labs',    city:'Redwood City',   lat:37.4852, lng:-122.2364, img:'https://freight.cargo.site/w/600/q/75/i/N2755860063414473176452238820781/Screenshot-2026-01-20-at-6.44.12PM.png', link:'https://collovlabs.com/' },
  { id:'emochi',     title:'Emochi',         city:'San Francisco',  lat:37.7930, lng:-122.3970, img:'./emochi.png',             link:'https://play.google.com/store/apps/details?id=com.flow.mobile&hl=en' },
  { id:'neweyes',    title:'NewEyes',        city:'San Francisco',  lat:37.7899, lng:-122.4009, img:'./neweyes.jpg',            link:'https://www.neweyesai.com' },
  { id:'nodeobjects',title:'Node Objects',   city:'Shanghai',       lat:31.2400, lng:121.4900,  img:'https://freight.cargo.site/w/600/q/75/i/X2588756189508130985248208864685/Wireframe---22.png',  link:null },
  { id:'katakana',   title:'Katakana',       city:'Taipei',         lat:25.0330, lng:121.5654,  img:'https://freight.cargo.site/w/600/q/75/i/C2750890346348100079084459935149/Frame-4.png',         link:null },
  { id:'divly',      title:'Divly',          city:'Stockholm',      lat:59.3293, lng:18.0686,   img:'./images/divly.png',     link:'https://divly.com/en/' },
  { id:'kaon',       title:'Kaon Labs',      city:'Beijing',        lat:39.9088, lng:116.4573,  img:'./kaon.png',               link:'https://kaon.io/' },
  { id:'rememberverse', title:'Rememberverse', city:'Seoul', lat:37.5665, lng:126.9780, img:'./images/rememberverse-hero.jpg', link:'https://opensea.io/collection/remember-memorial-stone' },
  { id:'substrate',  title:'Substrate',      city:'Palo Alto',      lat:37.4419, lng:-122.1430, img:'https://freight.cargo.site/w/600/q/75/i/J2579367830216556064905875047853/substrate.png',       link:'http://www.substratecapital.xyz/' },
  { id:'atlaslab',   title:'Atlas Lab',      city:'Sacramento',     lat:38.5816, lng:-121.4944, img:'https://freight.cargo.site/w/700/q/75/i/G2295860679372777805815165633965/atlas-lab.png',       link:'https://atlaslab.com/' },
  { id:'spellbrush', title:'Spellbrush',     city:'San Francisco',  lat:37.7780, lng:-122.4150, img:'./Spellbrush.png', link:null },
  { id:'tesseract',  title:'Tesseract',      city:'Brownsville',    lat:25.9017, lng:-97.4975,  img:'./Tesseract.png',  link:null },
  { id:'azulenelabs',title:'Azulene Labs',   city:'San Francisco',  lat:37.7850, lng:-122.4094, img:'https://freight.cargo.site/w/600/q/75/i/A2579303923740662219230576264621/461.png',              link:null },
  { id:'metaval',    title:'Metaval',        city:'Dubai',          lat:25.2048, lng:55.2708,   img:'./images/metaval.png',   link:'https://metaval.com/' },
  { id:'cozyai',     title:'CozyAI',         city:'Shenzhen',       lat:22.5431, lng:114.0579,  img:'https://freight.cargo.site/w/600/q/75/i/X2756203805356204973465402230189/cozyai.png',          link:'https://apps.apple.com/us/app/cozyai-ai-home-design/id6744885843' },
  { id:'opoplan',    title:'Opoplan',        city:'Dublin',         lat:53.3498, lng:-6.2603,   img:'./images/opoplan-industrial.jpg',              link:null },
  { id:'mundus',     title:'Mundus',         city:'Berkeley',       lat:37.8780, lng:-122.2600, img:'https://freight.cargo.site/w/600/q/75/i/D2755778654483334754417271260589/Frame-10.png',        link:null },
  { id:'collov',     title:'Collov',         city:'Redwood City',   lat:37.4870, lng:-122.2270, img:'https://freight.cargo.site/w/600/q/75/i/Q2578801080199267923600036742573/Wireframe---19.png',  link:'https://collov.ai/' },
  { id:'fabrique',   title:'Fabrique',       city:'New York City',  lat:40.7128, lng:-74.0060,   img:'https://freight.cargo.site/w/600/q/75/i/P2588783626365162737518352680365/Screenshot-2025-10-07-at-11.47.15PM.png', link:'https://fabrique.se/' },
  { id:'flowgpt',    title:'FlowGPT',        city:'Washington',     lat:47.6062, lng:-122.3321, img:'https://freight.cargo.site/w/600/q/75/i/V2579235822714973684961464173997/flowgpt.png',         link:'https://flowgpt.com/' },
  { id:'markitai',   title:'MarkitAI',       city:'Berkeley',       lat:37.8716, lng:-122.2727, img:'https://freight.cargo.site/w/600/q/75/i/R2590575374960857395573477492141/1922.png',             link:null },
  { id:'taormina',   title:'Taormina',       city:'Rome',           lat:41.9028, lng:12.4964,   img:'https://freight.cargo.site/w/700/q/75/i/W2755737092308729720163620767149/Frame-7.png',         link:null },
];

const MAPBOX_TOKEN = 'pk.eyJ1IjoicWlhbmh1YSIsImEiOiJjbW5kdWIyNXQxaHA5MnBvdmZ3Y3NzbjhsIn0.nDjkQ8eb0S5MdldDa1dhKg';
// Your Calendly event link, e.g. 'https://calendly.com/name/30min'. Empty hides the scheduler.
const CALENDLY = '';
const HOME = { lng: -150, lat: 30 };
const CITY = { zoom: 15.5, pitch: 60, duration: 3500 };
const SPIN = 0.012; // degrees per frame

const $ = id => document.getElementById(id);
const stage = document.querySelector('.stage');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 900px)');

let map = null;
let active = -1;      // selected project
let flying = false;
let held = false;     // pointer is on the globe or a row
let arrival = null;   // pending moveend handler
const markers = [];

// ── Panels ──
const rows = PROJECTS.map((project, i) => {
  const row = document.createElement('button');
  row.type = 'button';
  row.setAttribute('aria-pressed', 'false');
  for (const text of [project.title, project.city]) {
    const span = document.createElement('span');
    span.textContent = text;
    row.append(span);
  }
  row.addEventListener('click', () => select(i));
  $('projects').append(row);
  return row;
});
$('projects-count').textContent = PROJECTS.length;

fetch('resources/shelf.json?v=1').then(r => r.json()).then(shelf => {
  for (const [kind, items] of Object.entries(shelf)) {
    for (const item of items) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = [item.title, item.by].filter(Boolean).join(' · ');
      const image = document.createElement('img');
      image.src = 'resources/' + item.cover;
      image.alt = link.title;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('error', () => li.remove());
      link.append(image);
      li.append(link);
      $('shelf-' + kind).append(li);
    }
  }
}).catch(error => console.error('Shelves could not load:', error));

// ── Project card ──
const card = $('project');
const cardImage = $('project-image');
const connector = document.querySelector('.connector');

function fitCard() {
  if (card.hidden || narrow.matches) return;
  // The artwork keeps its own proportions; the card narrows to fit the stage.
  const ratio = cardImage.naturalWidth / cardImage.naturalHeight || 1.5;
  const height = stage.clientHeight - 2 * 64 - 80;
  card.style.width = Math.round(Math.max(260, Math.min(480, height * ratio, stage.clientWidth * .4))) + 'px';
  drawConnector();
}
function drawConnector() {
  const on = map && active >= 0 && !flying && !card.hidden;
  connector.classList.toggle('on', Boolean(on));
  if (!on) return;
  const from = map.project([PROJECTS[active].lng, PROJECTS[active].lat]);
  const line = connector.firstElementChild;
  line.setAttribute('x1', from.x);
  line.setAttribute('y1', from.y);
  line.setAttribute('x2', card.offsetLeft);
  line.setAttribute('y2', stage.clientHeight / 2);
}
function showCard(project) {
  $('project-title').textContent = project.title;
  $('project-city').textContent = project.city;
  cardImage.src = project.img;
  cardImage.alt = project.title;
  $('project-link').hidden = !project.link;
  if (project.link) $('project-link').href = project.link;
  card.hidden = false;
  fitCard();
}
cardImage.addEventListener('load', fitCard);

function mark(index) {
  active = index;
  rows.forEach((row, i) => row.setAttribute('aria-pressed', String(i === index)));
  markers.forEach((marker, i) => marker.classList.toggle('active', i === index));
}
function travel(options, onArrival) {
  // Drop the previous arrival before stop(), which itself emits moveend.
  if (arrival) map.off('moveend', arrival);
  map.stop();
  flying = true;
  arrival = () => {
    map.off('moveend', arrival);
    arrival = null;
    flying = false;
    onArrival();
  };
  map.on('moveend', arrival);
  if (reducedMotion.matches) map.jumpTo(options);
  else map.flyTo({ ...options, essential: true });
}
function select(index) {
  const project = PROJECTS[index];
  mark(index);
  card.hidden = true;
  connector.classList.remove('on');
  if (narrow.matches) stage.scrollIntoView({ behavior: 'smooth' });
  if (!map) return showCard(project);
  $('ring').classList.add('off');
  travel({
    center: [project.lng, project.lat],
    zoom: CITY.zoom,
    pitch: CITY.pitch,
    bearing: (index * 15) % 60 - 50,
    duration: CITY.duration,
    padding: narrow.matches ? { top: 0, right: 0, bottom: stage.clientHeight * .4, left: 0 } : { top: 0, right: stage.clientWidth * .3, bottom: 0, left: 0 },
  }, () => showCard(project));
}
function goHome() {
  if (active < 0) return;
  mark(-1);
  card.hidden = true;
  connector.classList.remove('on');
  if (!map) return;
  travel({ ...homeCamera(), duration: 2500 }, () => { fitGlobe(); drawRing(); });
}
$('project-close').addEventListener('click', goHome);

// ── About ──
const about = $('about');
$('about-open').addEventListener('click', () => {
  const scheduler = $('scheduler');
  if (CALENDLY && !scheduler.src) {
    const url = new URL(CALENDLY);
    url.search = new URLSearchParams({
      embed_domain: location.hostname, embed_type: 'Inline', hide_event_type_details: 1, hide_gdpr_banner: 1,
      background_color: '060606', text_color: 'f2f2f2', primary_color: 'f2f2f2',
    });
    scheduler.src = url;
    scheduler.hidden = false;
  }
  about.showModal();
});
$('about-close').addEventListener('click', () => about.close());
about.addEventListener('click', event => { if (event.target === about) about.close(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !about.open) goHome();
});

// ── Globe ──
let homeZoom = 2;
let homePadding = { top: 0, right: 0, bottom: 0, left: 0 };

function homeCamera() {
  // On wide screens the globe rises from behind the dock.
  homePadding = { top: narrow.matches ? 24 : stage.clientHeight * .62, right: 0, bottom: 0, left: 0 };
  return { center: [HOME.lng, HOME.lat], zoom: homeZoom, pitch: 0, bearing: 0, padding: homePadding };
}
// Radius of the globe's outline on screen, from how far a point 10° away appears.
function globeRadius() {
  const center = map.getCenter();
  const a = map.project(center);
  const b = map.project([center.lng, center.lat + 10]);
  const camera = 1.5 * stage.clientHeight;
  const offset = Math.hypot(b.x - a.x, b.y - a.y);
  const angle = Math.PI / 18;
  const radius = offset * camera / (Math.sin(angle) * camera - offset * (1 - Math.cos(angle)));
  return { x: a.x, y: a.y, radius, outline: camera * radius / Math.sqrt(camera * camera + 2 * camera * radius) };
}
function fitGlobe() {
  const w = stage.clientWidth, h = stage.clientHeight, camera = 1.5 * h;
  // Leave room above the globe for the ring and the page header.
  const outline = narrow.matches ? Math.min(w / 2 - 28, h / 2 - 48) : Math.min(h * .81 - 76, w * .42);
  const wanted = (outline * outline + outline * Math.hypot(outline, camera)) / camera;
  map.jumpTo(homeCamera());
  for (let pass = 0; pass < 4; pass++) {
    homeZoom += Math.log2(wanted / globeRadius().radius);
    map.jumpTo({ zoom: homeZoom });
  }
}

const ringTicks = Array.from({ length: 120 }, (_, i) => {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  if (i % 10 === 0) line.classList.add('major');
  $('ring-ticks').append(line);
  return line;
});
let ringRadius = 0;
function drawRing() {
  const zoomed = Math.abs(map.getZoom() - homeZoom) > .35 || active >= 0;
  $('ring').classList.toggle('off', zoomed);
  if (zoomed) return;
  const { x, y, outline } = globeRadius();
  const radius = Math.round(outline + 20);
  if (radius !== ringRadius) {
    ringRadius = radius;
    ringTicks.forEach((line, i) => {
      line.setAttribute('y1', -radius);
      line.setAttribute('y2', -radius - (i % 10 === 0 ? 12 : 6));
      line.setAttribute('transform', `rotate(${i * 3})`);
    });
  }
  // The ring is a longitude dial: it turns with the globe under a fixed pointer.
  $('ring-ticks').setAttribute('transform', `translate(${x} ${y}) rotate(${-map.getCenter().lng})`);
  $('ring-pointer').setAttribute('d', `M${x - 4},${y - radius + 10}h8l-4,-8z`);
}

function styleMap() {
  // Dark space atmosphere for globe view — pure greyscale, no blue tint
  map.setFog({
    'range': [0.5, 10],
    'color': 'rgb(5, 5, 5)',
    'high-color': ['interpolate', ['linear'], ['zoom'], 4, 'rgb(80, 80, 80)', 8, 'rgb(2, 2, 2)'],
    'horizon-blend': ['interpolate', ['linear'], ['zoom'], 4, 0, 8, 0.03],
    'space-color': 'rgb(0, 0, 0)',
    'star-intensity': 0.15,
  });

  customizeDarkStyle();
  try {
    map.setLight({
      anchor: 'viewport',
      color: '#e0e0e0',
      intensity: 0.25,
      position: [1.5, 210, 30],
    });
  } catch(e) {}
}
function customizeDarkStyle() {
  const layers = map.getStyle().layers;
  if (!layers) return;

  // Find the first symbol layer for inserting 3D buildings beneath labels
  let labelLayerId;
  for (const layer of layers) {
    if (layer.type === 'symbol' && layer.layout && layer.layout['text-field']) {
      labelLayerId = layer.id;
      break;
    }
  }

  // Darken water — pure black
  try { map.setPaintProperty('water', 'fill-color', '#020202'); } catch(e) {}

  // Darken land/background — pure greyscale
  try { map.setPaintProperty('land', 'background-color', '#050505'); } catch(e) {}
  if (map.getLayer('landcover')) map.setPaintProperty('landcover', 'fill-color', '#080808');
  try { map.setPaintProperty('landuse', 'fill-color', '#080808'); } catch(e) {}

  // Make roads very subtle
  const roadLayers = layers.filter(l =>
    l.id.includes('road') || l.id.includes('bridge') || l.id.includes('tunnel')
  );
  roadLayers.forEach(l => {
    try {
      if (l.type === 'line') {
        map.setPaintProperty(l.id, 'line-color', '#0f0f0f');
        map.setPaintProperty(l.id, 'line-opacity', 0.5);
      }
    } catch(e) {}
  });

  // Hide most labels for cleaner look (keep country/state)
  layers.forEach(l => {
    if (l.type === 'symbol') {
      const id = l.id;
      if (id.includes('place-city') || id.includes('poi') || id.includes('road-label') ||
          id.includes('transit') || id.includes('natural') || id.includes('water-point')) {
        try { map.setLayoutProperty(id, 'visibility', 'none'); } catch(e) {}
      }
      // Make remaining labels subtle
      try { map.setPaintProperty(id, 'text-color', 'rgba(255,255,255,0.15)'); } catch(e) {}
    }
  });

  // Subtle building fill at lower zooms
  try {
    map.setPaintProperty('building', 'fill-color', '#0a0a0a');
    map.setPaintProperty('building', 'fill-opacity', 0.8);
  } catch(e) {}

  // ── ADD 3D BUILDING EXTRUSIONS ──
  map.addLayer({
    id: '3d-buildings',
    source: 'composite',
    'source-layer': 'building',
    filter: ['==', 'extrude', 'true'],
    type: 'fill-extrusion',
    minzoom: 12,
    paint: {
      'fill-extrusion-color': [
        'interpolate', ['linear'], ['get', 'height'],
        0, '#0c0c0c',
        50, '#141414',
        100, '#1a1a1a',
        200, '#222222'
      ],
      'fill-extrusion-height': [
        'interpolate', ['linear'], ['zoom'],
        12, 0,
        12.5, ['get', 'height']
      ],
      'fill-extrusion-base': [
        'interpolate', ['linear'], ['zoom'],
        12, 0,
        12.5, ['get', 'min_height']
      ],
      'fill-extrusion-opacity': [
        'interpolate', ['linear'], ['zoom'],
        12, 0,
        13, 0.5,
        16, 0.85
      ],
      // Vertical gradient for depth/lighting
      'fill-extrusion-vertical-gradient': true,
    },
  }, labelLayerId);

  // ── ADD TERRAIN ──
  if (!map.getSource('mapbox-dem')) {
    map.addSource('mapbox-dem', {
      type: 'raster-dem',
      url: 'mapbox://mapbox.terrain-rgb',
      tileSize: 512,
      maxzoom: 14,
    });
    map.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
  }

  // ── ADD BUILDING EDGE GLOW (subtle top highlight) ──
  map.addLayer({
    id: 'building-edges',
    source: 'composite',
    'source-layer': 'building',
    filter: ['==', 'extrude', 'true'],
    type: 'fill-extrusion',
    minzoom: 14,
    paint: {
      'fill-extrusion-color': '#ffffff',
      'fill-extrusion-height': ['get', 'height'],
      'fill-extrusion-base': [
        '-', ['get', 'height'], 0.5
      ],
      'fill-extrusion-opacity': 0.04,
    },
  });
}

function createFlightPaths() {
  const features = [];
  for (let i = 0; i < PROJECTS.length - 1; i++) {
    const from = PROJECTS[i];
    const to = PROJECTS[i + 1];
    features.push({
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [
          [from.lng, from.lat],
          [to.lng, to.lat],
        ],
      },
    });
  }

  if (map.getSource('flight-paths')) {
    map.getSource('flight-paths').setData({ type: 'FeatureCollection', features });
  } else {
    map.addSource('flight-paths', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features },
    });

    map.addLayer({
      id: 'flight-paths-line',
      source: 'flight-paths',
      type: 'line',
      paint: {
        'line-color': 'rgba(255, 255, 255, 0.06)',
        'line-width': 1,
        'line-dasharray': [3, 4],
      },
    });
  }
}

function spin() {
  if (!flying && !held && active < 0 && !document.hidden && !about.open && Math.abs(map.getZoom() - homeZoom) < .35) {
    const center = map.getCenter();
    center.lng += SPIN;
    map.setCenter(center);
  }
  requestAnimationFrame(spin);
}

function startGlobe() {
  if (!window.mapboxgl || !mapboxgl.supported()) return;
  mapboxgl.accessToken = MAPBOX_TOKEN;
  map = new mapboxgl.Map({
    container: 'globe',
    style: 'mapbox://styles/mapbox/dark-v11',
    projection: 'globe',
    antialias: true,
    fadeDuration: 0,
    cooperativeGestures: narrow.matches, // lets the stacked page scroll
    ...homeCamera(),
  });
  map.on('style.load', styleMap);
  map.on('load', () => {
    fitGlobe();
    PROJECTS.forEach((project, i) => {
      const element = document.createElement('div');
      element.className = 'marker';
      element.title = project.title;
      element.addEventListener('click', event => { event.stopPropagation(); select(i); });
      markers.push(element);
      new mapboxgl.Marker({ element }).setLngLat([project.lng, project.lat]).addTo(map);
    });
    createFlightPaths();
    map.on('move', () => { drawRing(); drawConnector(); });
    drawRing();
    if (!reducedMotion.matches) spin();
  });
  map.on('click', () => { if (!flying) goHome(); });
  stage.addEventListener('pointerenter', () => { held = true; });
  stage.addEventListener('pointerleave', () => { held = false; });

  // Pointing at the dock turns the globe to what is being pointed at.
  let turning;
  const turnTo = lng => {
    clearTimeout(turning);
    if (narrow.matches || active >= 0 || flying) return;
    held = true;
    turning = setTimeout(() => {
      if (active < 0 && !flying) map.easeTo({ center: [lng, HOME.lat], zoom: homeZoom, bearing: 0, pitch: 0, duration: reducedMotion.matches ? 0 : 900 });
    }, 120);
  };
  const release = () => { clearTimeout(turning); held = false; };
  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', () => {
      turnTo(PROJECTS[i].lng);
      if (active < 0) markers.forEach((marker, j) => marker.classList.toggle('active', i === j));
    });
  });
  $('projects').addEventListener('pointerleave', () => { release(); mark(active); });
  $('crossing-panel').addEventListener('pointerenter', () => turnTo(HOME.lng));
  $('crossing-panel').addEventListener('pointerleave', release);

  let resizing;
  new ResizeObserver(() => {
    map.resize();
    fitCard();
    clearTimeout(resizing);
    resizing = setTimeout(() => {
      if (map.loaded() && active < 0 && !flying) { fitGlobe(); drawRing(); }
    }, 150);
  }).observe(stage);

  import('./pacificcrossing/map-route.js?v=3')
    .then(({ createCrossingMapRoute }) => createCrossingMapRoute({ map }))
    .catch(error => console.error('Pacific Crossing route could not load:', error));
}
startGlobe();
