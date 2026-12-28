/* Home: the projects turn on a wheel around the globe. */

// ── Projects ──
const PROJECTS = [
  { id:'collovlabs', title:'Collov Labs',    city:'Redwood City',   lat:37.4852, lng:-122.2364, img:'./images/work/collovlabs.webp', link:'https://collovlabs.com/' },
  { id:'emochi',     title:'Emochi',         city:'San Francisco',  lat:37.7930, lng:-122.3970, img:'./images/work/emochi.webp',             link:'https://play.google.com/store/apps/details?id=com.flow.mobile&hl=en' },
  { id:'neweyes',    title:'NewEyes',        city:'San Francisco',  lat:37.7899, lng:-122.4009, img:'./images/work/neweyes.webp',            link:'https://www.neweyesai.com' },
  { id:'nodeobjects',title:'Node Objects',   city:'Shanghai',       lat:31.2400, lng:121.4900,  img:'./images/work/nodeobjects.webp',  link:null },
  { id:'katakana',   title:'Katakana',       city:'Taipei',         lat:25.0330, lng:121.5654,  img:'./images/work/katakana.webp',         link:null },
  { id:'divly',      title:'Divly',          city:'Stockholm',      lat:59.3293, lng:18.0686,   img:'./images/work/divly.webp',     link:'https://divly.com/en/' },
  { id:'kaon',       title:'Kaon Labs',      city:'Beijing',        lat:39.9088, lng:116.4573,  img:'./images/work/kaon.webp',               link:'https://kaon.io/' },
  { id:'rememberverse', title:'Rememberverse', city:'Seoul', lat:37.5665, lng:126.9780, img:'./images/work/rememberverse.webp', link:'https://opensea.io/collection/remember-memorial-stone' },
  { id:'substrate',  title:'Substrate',      city:'Palo Alto',      lat:37.4419, lng:-122.1430, img:'./images/work/substrate.webp',       link:'http://www.substratecapital.xyz/' },
  { id:'atlaslab',   title:'Atlas Lab',      city:'Sacramento',     lat:38.5816, lng:-121.4944, img:'./images/work/atlaslab.webp',       link:'https://atlaslab.com/' },
  { id:'spellbrush', title:'Spellbrush',     city:'San Francisco',  lat:37.7780, lng:-122.4150, img:'./images/work/spellbrush.webp', link:null },
  { id:'tesseract',  title:'Tesseract',      city:'Brownsville',    lat:25.9017, lng:-97.4975,  img:'./images/work/tesseract.webp',  link:null },
  { id:'azulenelabs',title:'Azulene Labs',   city:'San Francisco',  lat:37.7850, lng:-122.4094, img:'./images/work/azulenelabs.webp',              link:null },
  { id:'metaval',    title:'Metaval',        city:'Dubai',          lat:25.2048, lng:55.2708,   img:'./images/work/metaval.webp',   link:'https://metaval.com/' },
  { id:'cozyai',     title:'CozyAI',         city:'Shenzhen',       lat:22.5431, lng:114.0579,  img:'./images/work/cozyai.webp',          link:'https://apps.apple.com/us/app/cozyai-ai-home-design/id6744885843' },
  { id:'opoplan',    title:'Opoplan',        city:'Dublin',         lat:53.3498, lng:-6.2603,   img:'./images/work/opoplan.webp',              link:null },
  { id:'mundus',     title:'Mundus',         city:'Berkeley',       lat:37.8780, lng:-122.2600, img:'./images/work/mundus.webp',        link:null },
  { id:'collov',     title:'Collov',         city:'Redwood City',   lat:37.4870, lng:-122.2270, img:'./images/work/collov.webp',  link:'https://collov.ai/' },
  { id:'fabrique',   title:'Fabrique',       city:'New York City',  lat:40.7128, lng:-74.0060,   img:'./images/work/fabrique.webp', link:'https://fabrique.se/' },
  { id:'flowgpt',    title:'FlowGPT',        city:'Washington',     lat:47.6062, lng:-122.3321, img:'./images/work/flowgpt.webp',         link:'https://flowgpt.com/' },
  { id:'markitai',   title:'MarkitAI',       city:'Berkeley',       lat:37.8716, lng:-122.2727, img:'./images/work/markitai.webp',             link:null },
  { id:'taormina',   title:'Taormina',       city:'Rome',           lat:41.9028, lng:12.4964,   img:'./images/work/taormina.webp',         link:null },
];

const MAPBOX_TOKEN = 'pk.eyJ1IjoicWlhbmh1YSIsImEiOiJjbW5kdWIyNXQxaHA5MnBvdmZ3Y3NzbjhsIn0.nDjkQ8eb0S5MdldDa1dhKg';
// Your Calendly event link, e.g. 'https://calendly.com/name/30min'. Empty hides the scheduler.
const CALENDLY = '';
const CITY = { zoom: 15.5, pitch: 60, duration: 3500 };
const CROSSING = { lng: -140, lat: 30 };
const COUNT = PROJECTS.length;

const $ = id => document.getElementById(id);
const stage = $('stage');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 900px)');

let map = null;
let inCity = false;
let flying = false;
let peeking = false;   // pointing at the Pacific crossing link
let arrival = null;    // pending moveend handler

// ── Wheel ──
let position = 0;      // where the wheel is, in projects; runs past either end
let target = 0;        // where it is going
let current = -1;      // project at the centre
let shape = {};        // centre, globe radius, label radius
let frame = 0;
let last = 0;
const camera = { lng: PROJECTS[0].lng, lat: PROJECTS[0].lat };

const wrap = (value, size) => ((value + size / 2) % size + size) % size - size / 2;
const labels = PROJECTS.map((project, i) => {
  const [name, city] = [project.title, project.city].map((text, column) => {
    const label = document.createElement(column ? 'span' : 'button');
    label.className = column ? 'city' : 'work';
    label.textContent = text;
    $('labels').append(label);
    return label;
  });
  name.type = 'button';
  name.addEventListener('click', () => {
    if (dragged) return;
    if (i === current) return openCity();
    target = Math.round(target) + wrap(i - Math.round(target), COUNT);
    wake();
  });
  return [name, city];
});
const pictures = PROJECTS.map(project => {
  const image = document.createElement('img');
  image.alt = '';
  image.decoding = 'async';
  $('picture').append(image);
  return image;
});
const load = i => {
  const index = ((i % COUNT) + COUNT) % COUNT;
  if (!pictures[index].src) pictures[index].src = PROJECTS[index].img;
};

function measure() {
  const w = stage.clientWidth, h = stage.clientHeight;
  shape = narrow.matches
    ? { x: w / 2, y: 72 + Math.min(w / 2 - 24, h * .24), globe: Math.min(w / 2 - 24, h * .24), w, h }
    : { x: w / 2, y: h / 2, globe: Math.min(h * .4, w * .25), w, h };
  shape.labels = shape.globe + 72;
  stage.style.setProperty('--x', shape.x + 'px');
  stage.style.setProperty('--y', shape.y + 'px');
  stage.style.setProperty('--globe', shape.globe + 'px');
}
function placeLabels() {
  const step = 40;
  labels.forEach(([name, city], i) => {
    const away = wrap(i - position, COUNT);
    let left, right, y, fade;
    if (narrow.matches) {
      // A plain list under the globe, current project first.
      y = shape.y + shape.globe + 56 + away * step;
      left = 0;
      right = 0;
      fade = away < 0 ? 1 + away * 1.6 : Math.min(1, (shape.h - 72 - y) / 60);
    } else {
      const angle = away * step / shape.labels;
      const reach = Math.cos(angle) * shape.labels;
      y = shape.y + Math.sin(angle) * shape.labels;
      right = shape.x + reach;
      left = shape.x - reach;
      fade = Math.abs(angle) > 1.25 ? 0 : 1 - Math.abs(angle) / 1.25;
    }
    const near = Math.max(0, 1 - Math.abs(away));
    for (const [label, x] of [[name, right], [city, left]]) {
      label.style.visibility = fade > .02 ? 'visible' : 'hidden';
      label.style.opacity = near + (1 - near) * Math.max(0, fade) * .6;
      label.style.transform = narrow.matches
        ? `translateY(${y}px) translateY(-50%)`
        : `translate(${x}px, ${y}px) translate(${label === city ? '-100%' : '0'}, -50%)`;
    }
  });
}
function setCurrent(index) {
  if (index === current) return;
  current = index;
  labels.forEach(([name, city], i) => {
    name.classList.toggle('on', i === index);
    city.classList.toggle('on', i === index);
  });
  pictures.forEach((image, i) => image.classList.toggle('on', i === index));
  for (const near of [0, 1, -1, 2]) load(index + near);
  $('picture').setAttribute('aria-label', `Open ${PROJECTS[index].title}, ${PROJECTS[index].city}`);
}
function wake() {
  if (frame) return;
  if (performance.now() - last > 100) last = performance.now() - 16;
  frame = requestAnimationFrame(turn);
}
function turn(now = performance.now()) {
  frame = 0;
  // Same speed at any refresh rate.
  const seconds = Math.min(.1, Math.max(0, now - last) / 1000);
  last = now;
  const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-8 * seconds);
  position += (target - position) * ease;
  if (Math.abs(target - position) < .001) position = target;
  setCurrent(((Math.round(position) % COUNT) + COUNT) % COUNT);
  placeLabels();

  // The globe follows the wheel.
  const goal = peeking ? CROSSING : PROJECTS[current];
  const east = wrap(goal.lng - camera.lng, 360), north = goal.lat - camera.lat;
  const follow = reducedMotion.matches ? 1 : 1 - Math.exp(-4.5 * seconds);
  camera.lng += east * follow;
  camera.lat += north * follow;
  const moving = Math.abs(east) + Math.abs(north) > .02;
  if (map && moving && !inCity && !flying) map.jumpTo(homeCamera());
  if (position !== target || moving) wake();
}
function advance(steps) {
  target = Math.round(target) + steps;
  wake();
}

let settling;
stage.addEventListener('wheel', event => {
  if (inCity || flying) return;
  event.preventDefault();
  const pixels = event.deltaMode ? event.deltaY * 32 : event.deltaY;
  target += Math.max(-1, Math.min(1, pixels / 110));
  clearTimeout(settling);
  settling = setTimeout(() => { target = Math.round(target); wake(); }, 140);
  wake();
}, { passive: false });

let grip = null, dragged = false;
$('wheel').addEventListener('pointerdown', event => {
  grip = { y: event.clientY, from: target, id: event.pointerId };
  dragged = false;
});
$('wheel').addEventListener('pointermove', event => {
  if (!grip) return;
  const distance = event.clientY - grip.y;
  if (!dragged && Math.abs(distance) < 6) return;
  if (!dragged) $('wheel').setPointerCapture(grip.id);
  dragged = true;
  target = grip.from - distance / 40;
  wake();
});
for (const type of ['pointerup', 'pointercancel']) {
  $('wheel').addEventListener(type, () => {
    if (grip && dragged) advance(0);
    grip = null;
    setTimeout(() => { dragged = false; });
  });
}
$('picture').addEventListener('click', () => { if (!dragged) openCity(); });

// ── City view ──
const card = $('project');
const cardImage = $('project-image');
const connector = $('connector');

function fitCard() {
  if (card.hidden) return;
  // The artwork keeps its own proportions; the card narrows to fit the stage.
  if (!narrow.matches) {
    const ratio = cardImage.naturalWidth / cardImage.naturalHeight || 1.6;
    const height = stage.clientHeight - 2 * 96 - 80;
    card.style.width = Math.round(Math.max(260, Math.min(560, height * ratio, stage.clientWidth * .4))) + 'px';
  }
  drawConnector();
}
function drawConnector() {
  const on = Boolean(map) && inCity && !flying && !card.hidden;
  connector.classList.toggle('on', on);
  if (!on) return;
  const from = map.project([PROJECTS[current].lng, PROJECTS[current].lat]);
  const line = connector.firstElementChild;
  line.setAttribute('x1', from.x);
  line.setAttribute('y1', from.y);
  line.setAttribute('x2', card.offsetLeft);
  line.setAttribute('y2', stage.clientHeight / 2);
}
cardImage.addEventListener('load', fitCard);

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
function openCity() {
  const project = PROJECTS[current];
  inCity = true;
  peeking = false;
  stage.classList.add('in-city');
  const arrive = () => {
    $('project-title').textContent = project.title;
    $('project-city').textContent = project.city;
    cardImage.src = project.img;
    cardImage.alt = project.title;
    $('project-link').hidden = !project.link;
    if (project.link) $('project-link').href = project.link;
    card.hidden = false;
    fitCard();
    $('project-close').focus({ preventScroll: true });
  };
  if (!map) return arrive();
  travel({
    center: [project.lng, project.lat],
    zoom: CITY.zoom,
    pitch: CITY.pitch,
    bearing: (current * 15) % 60 - 50,
    duration: CITY.duration,
    padding: narrow.matches ? { top: 0, right: 0, bottom: stage.clientHeight * .4, left: 0 } : { top: 0, right: stage.clientWidth * .3, bottom: 0, left: 0 },
  }, arrive);
}
function closeCity() {
  if (!inCity) return;
  card.hidden = true;
  connector.classList.remove('on');
  const land = () => {
    inCity = false;
    stage.classList.remove('in-city');
    wake();
  };
  if (!map) return land();
  Object.assign(camera, { lng: PROJECTS[current].lng, lat: PROJECTS[current].lat });
  travel({ ...homeCamera(), duration: 2500 }, land);
}
$('project-close').addEventListener('click', closeCity);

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
  if (about.open) return;
  if (event.key === 'Escape') return closeCity();
  if (inCity || flying) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { event.preventDefault(); advance(1); }
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { event.preventDefault(); advance(-1); }
});

// ── Globe ──
let zooms = [2, 2]; // zoom that keeps the globe one size, for every 10° of latitude

function homeCamera() {
  const place = Math.min(Math.abs(camera.lat) / 10, zooms.length - 1.001);
  const low = Math.floor(place);
  return {
    center: [camera.lng, camera.lat],
    zoom: zooms[low] + (zooms[low + 1] - zooms[low]) * (place - low),
    pitch: 0,
    bearing: 0,
    padding: { top: 0, right: 0, bottom: Math.max(0, shape.h - 2 * shape.y), left: 0 },
  };
}
// Radius of the globe, from how far a point 10° away appears.
function globeRadius() {
  const center = map.getCenter();
  const a = map.project(center);
  const b = map.project([center.lng, center.lat - 10]);
  const eye = 1.5 * shape.h;
  const offset = Math.hypot(b.x - a.x, b.y - a.y);
  const angle = Math.PI / 18;
  return offset * eye / (Math.sin(angle) * eye - offset * (1 - Math.cos(angle)));
}
function fitGlobe() {
  const eye = 1.5 * shape.h;
  const wanted = (shape.globe * shape.globe + shape.globe * Math.hypot(shape.globe, eye)) / eye;
  let zoom = 2;
  zooms = [0, 10, 20, 30, 40, 50, 60].map(lat => {
    for (let pass = 0; pass < 3; pass++) {
      map.jumpTo({ ...homeCamera(), center: [camera.lng, lat], zoom });
      zoom += Math.log2(wanted / globeRadius());
    }
    return zoom;
  });
  map.jumpTo(homeCamera());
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


function startGlobe() {
  if (!window.mapboxgl || !mapboxgl.supported()) return;
  mapboxgl.accessToken = MAPBOX_TOKEN;
  map = new mapboxgl.Map({
    container: 'globe',
    style: 'mapbox://styles/mapbox/dark-v11',
    projection: 'globe',
    antialias: true,
    fadeDuration: 0,
    ...homeCamera(),
  });
  map.on('style.load', styleMap);
  map.on('load', () => {
    fitGlobe();
    createFlightPaths();
    for (const project of PROJECTS) {
      const element = document.createElement('div');
      element.className = 'marker';
      new mapboxgl.Marker({ element }).setLngLat([project.lng, project.lat]).addTo(map);
    }
    map.on('move', drawConnector);
    stage.classList.add('ready');
  });

  import('./pacificcrossing/map-route.js?v=3').then(({ createCrossingMapRoute }) => {
    createCrossingMapRoute({ map });
    // The route stays faint until its link is pointed at.
    const show = on => {
      peeking = on && !narrow.matches && !inCity;
      stage.classList.toggle('peeking', peeking);
      if (map.getLayer('pacific-crossing-line')) map.setPaintProperty('pacific-crossing-line', 'line-opacity', peeking ? 1 : .3);
      wake();
    };
    map.once('idle', () => show(false));
    for (const [type, on] of [['pointerenter', true], ['focus', true], ['pointerleave', false], ['blur', false]]) {
      $('crossing-link').addEventListener(type, () => show(on));
    }
  }).catch(error => console.error('Pacific Crossing route could not load:', error));
}

measure();
setCurrent(0);
placeLabels();
wake();
startGlobe();
let resizing;
new ResizeObserver(() => {
  measure();
  placeLabels();
  fitCard();
  if (!map) return;
  map.resize();
  clearTimeout(resizing);
  resizing = setTimeout(() => { if (!inCity && !flying && map.loaded()) fitGlobe(); }, 150);
}).observe(stage);
