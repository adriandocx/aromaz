// archivo: scripts/upgrade_productos.mjs
import { readFileSync, writeFileSync } from 'fs';

const src = './js/productos.json';
const backup = './js/productos.backup.json';

const raw = readFileSync(src, 'utf8');
const data = JSON.parse(raw);

// --- Deducción de marca básica
function guessBrand(nombre = "") {
  const n = (nombre||"").toLowerCase();
  const starts = s => n.startsWith(s.toLowerCase());
  const has    = s => n.includes(s.toLowerCase());
  if (starts("a&f") || has("abercrombie")) return "A&F";
  if (starts("animale")) return "Animale";
  if (starts("asad")) return "Lattafa";
  if (has("rasasi")) return "Rasasi";
  if (starts("bad boy") || has("carolina herrera")) return "Carolina Herrera";
  if (starts("burberry")) return "Burberry";
  if (starts("ck") || has("calvin klein")) return "Calvin Klein";
  if (starts("coach")) return "Coach";
  if (starts("creed")) return "Creed";
  if (starts("dolce & gabbana") || has("dolce & gabbana") || has("d&g")) return "Dolce & Gabbana";
  if (starts("dior")) return "Dior";
  if (starts("versace")) return "Versace";
  if (starts("montblanc") || has("mont blanc")) return "Montblanc";
  if (starts("hugo boss") || has("boss ")) return "Hugo Boss";
  if (starts("kenzo")) return "Kenzo";
  if (starts("lacoste")) return "Lacoste";
  if (starts("nautica")) return "Nautica";
  if (starts("perry ellis")) return "Perry Ellis";
  if (starts("nitro")) return "Ferrioni / Paris (Nitro)";
  if (has("ultra male") || has("le beau") || has("scandal")) return "Jean Paul Gaultier";
  if (starts("valentino")) return "Valentino";
  if (starts("azzaro")) return "Azzaro";
  if (starts("moschino")) return "Moschino";
  if (starts("ysl") || has("yves saint laurent")) return "Yves Saint Laurent";
  if (starts("givenchy")) return "Givenchy";
  if (starts("marc jacobs")) return "Marc Jacobs";
  if (starts("ralph lauren")) return "Ralph Lauren";
  if (starts("ariana grande") || has("ariana")) return "Ariana Grande";
  if (starts("billie eilish") || has("billie")) return "Billie Eilish";
  if (starts("lancome") || has("lancôme")) return "Lancôme";
  return "";
}

function normalize(p){
  const nuevo = { ...p };
  if (!nuevo.marca) nuevo.marca = guessBrand(nuevo.nombre || "");
  if (typeof nuevo.descripcion === 'undefined') nuevo.descripcion = "";
  if (typeof nuevo.disponible === 'undefined') nuevo.disponible = true;
  if (typeof nuevo.ocasionIdeal === 'undefined') {
    const fiesta = Array.isArray(nuevo.tags) && nuevo.tags.map(String.toLowerCase).includes('fiesta');
    nuevo.ocasionIdeal = fiesta ? "Fiesta" : "Versátil";
  }
  if (typeof nuevo.temperaturaIdeal === 'undefined') nuevo.temperaturaIdeal = "";
  if (!Array.isArray(nuevo.clima)) nuevo.clima = [];
  if (!Array.isArray(nuevo.temporada)) nuevo.temporada = [];
  if (!Array.isArray(nuevo.notas)) nuevo.notas = [];
  if (typeof nuevo.familia === 'undefined') nuevo.familia = "";
  if (typeof nuevo.concentracion === 'undefined') nuevo.concentracion = "";
  if (typeof nuevo.longevidad === 'undefined') nuevo.longevidad = "";
  if (typeof nuevo.proyeccion === 'undefined') nuevo.proyeccion = "";
  if (typeof nuevo.presentacion === 'undefined') nuevo.presentacion = "";
  if (typeof nuevo.genero === 'undefined') nuevo.genero = "";
  if (typeof nuevo.precioOriginal === 'undefined') nuevo.precioOriginal = 0;
  return nuevo;
}

const upgraded = data.map(normalize);

writeFileSync(backup, JSON.stringify(data, null, 2), 'utf8');
writeFileSync(src, JSON.stringify(upgraded, null, 2), 'utf8');

console.log('OK ✅ Backup en', backup, 'y actualizado', src);
