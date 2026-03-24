// ============================================================
// KANTU — Datos de pictogramas y categorías
// Imágenes: ARASAAC (https://arasaac.org) — Licencia CC BY-NC-SA
// ============================================================

const ARASAAC = 'https://static.arasaac.org/pictograms/';

// Helper: URL de pictograma ARASAAC por ID
function pic(id) {
  return `${ARASAAC}${id}/${id}_500.png`;
}

const CATEGORIES = [
  { id: 'all',       label: 'Todos',               emoji: '🔍' },
  { id: 'alimentos', label: 'Alimentos',            emoji: '🍕' },
  { id: 'personas',  label: 'Personas',             emoji: '👨‍👩‍👧' },
  { id: 'lugares',   label: 'Lugares',              emoji: '🏠' },
  { id: 'apoyos',    label: 'Apoyos y servicios',   emoji: '🏥' },
  { id: 'custom',    label: 'Mis pictogramas',       emoji: '⭐' },
];

const DEFAULT_PICTOGRAMS = [
  // ── ALIMENTOS ──────────────────────────────────────────────
  { id:'pic_pizza',        label:'Pizza',            image: pic(6418),  tts:'Pizza',            category:'alimentos', order:1  },
  { id:'pic_api',          label:'Api de mote',      image: pic(5440),  tts:'Api de mote',      category:'alimentos', order:2  },
  { id:'pic_marraqueta',   label:'Marraqueta',       image: pic(6379),  tts:'Marraqueta',       category:'alimentos', order:3  },
  { id:'pic_mocochinchi',  label:'Mocochinchi',      image: pic(4559),  tts:'Mocochinchi',      category:'alimentos', order:4  },
  { id:'pic_mantequilla',  label:'Mantequilla',      image: pic(6276),  tts:'Mantequilla',      category:'alimentos', order:5  },
  { id:'pic_sopa',         label:'Sopa',             image: pic(6436),  tts:'Sopa',             category:'alimentos', order:6  },
  { id:'pic_leche',        label:'Leche',            image: pic(6271),  tts:'Leche',            category:'alimentos', order:7  },
  { id:'pic_queso',        label:'Queso',            image: pic(6421),  tts:'Queso',            category:'alimentos', order:8  },
  { id:'pic_pan',          label:'Pan',              image: pic(6379),  tts:'Pan',              category:'alimentos', order:9  },
  { id:'pic_choripan',     label:'Choripán',         image: pic(6556),  tts:'Choripán',         category:'alimentos', order:10 },
  { id:'pic_agua',         label:'Agua',             image: pic(4559),  tts:'Agua',             category:'alimentos', order:11 },
  { id:'pic_arroz',        label:'Arroz',            image: pic(6205),  tts:'Arroz',            category:'alimentos', order:12 },
  { id:'pic_fruta',        label:'Fruta',            image: pic(6246),  tts:'Fruta',            category:'alimentos', order:13 },
  { id:'pic_verduras',     label:'Verduras',         image: pic(7867),  tts:'Verduras',         category:'alimentos', order:14 },
  { id:'pic_helado',       label:'Helado',           image: pic(6259),  tts:'Helado',           category:'alimentos', order:15 },
  { id:'pic_chocolate',    label:'Chocolate',        image: pic(6226),  tts:'Chocolate',        category:'alimentos', order:16 },
  { id:'pic_huevo',        label:'Huevo',            image: pic(6261),  tts:'Huevo',            category:'alimentos', order:17 },
  { id:'pic_saltena',      label:'Salteña',          image: pic(6556),  tts:'Salteña',          category:'alimentos', order:18 },
  { id:'pic_torta',        label:'Torta',            image: pic(6218),  tts:'Torta',            category:'alimentos', order:19 },
  { id:'pic_relleno_papa', label:'Relleno de papa',  image: pic(6391),  tts:'Relleno de papa',  category:'alimentos', order:20 },
  { id:'pic_arroz_leche',  label:'Arroz con leche',  image: pic(6205),  tts:'Arroz con leche',  category:'alimentos', order:21 },
  { id:'pic_sonso',        label:'Sonso',            image: pic(7232),  tts:'Sonso',            category:'alimentos', order:22 },

  // ── PERSONAS ───────────────────────────────────────────────
  { id:'pic_mama',         label:'Mamá',             image: pic(25398), tts:'Mamá',             category:'personas', order:1 },
  { id:'pic_papa',         label:'Papá',             image: pic(25399), tts:'Papá',             category:'personas', order:2 },
  { id:'pic_tia',          label:'Tía',              image: pic(25406), tts:'Tía',              category:'personas', order:3 },
  { id:'pic_hermana',      label:'Hermana',          image: pic(25401), tts:'Hermana',          category:'personas', order:4 },
  { id:'pic_hermano',      label:'Hermano',          image: pic(25402), tts:'Hermano',          category:'personas', order:5 },
  { id:'pic_el',           label:'Él',               image: pic(7327),  tts:'Él',               category:'personas', order:6 },
  { id:'pic_yo',           label:'Yo',               image: pic(7329),  tts:'Yo',               category:'personas', order:7 },
  { id:'pic_abuela',       label:'Abuela',           image: pic(25395), tts:'Abuela',           category:'personas', order:8 },
  { id:'pic_abuelo',       label:'Abuelo',           image: pic(25396), tts:'Abuelo',           category:'personas', order:9 },
  { id:'pic_profesora',    label:'Profesora',        image: pic(6872),  tts:'Profesora',        category:'personas', order:10 },
  { id:'pic_profesor',     label:'Profesor',         image: pic(6872),  tts:'Profesor',         category:'personas', order:11 },

  // ── APOYOS ─────────────────────────────────────────────────
  { id:'pic_fonoaudiologo',label:'Fonoaudiólogo',    image: pic(6861),  tts:'Fonoaudiólogo',    category:'apoyos', order:1 },
  { id:'pic_carnet',       label:'Carnet discap.',   image: pic(5523),  tts:'Carnet de discapacidad', category:'apoyos', order:2 },
  { id:'pic_psicopedagoga',label:'Psicopedagoga',    image: pic(6861),  tts:'Psicopedagoga',    category:'apoyos', order:3 },

  // ── LUGARES ────────────────────────────────────────────────
  { id:'pic_parque',       label:'Parque',           image: pic(8499),  tts:'Parque',           category:'lugares', order:1 },
  { id:'pic_teleferico',   label:'Teleférico',       image: pic(7941),  tts:'Teleférico',       category:'lugares', order:2 },
  { id:'pic_casa',         label:'Casa',             image: pic(6329),  tts:'Casa',             category:'lugares', order:3 },
  { id:'pic_micro',        label:'Micro',            image: pic(6324),  tts:'Micro',            category:'lugares', order:4 },
  { id:'pic_minibus',      label:'Minibús',          image: pic(6324),  tts:'Minibús',          category:'lugares', order:5 },
  { id:'pic_restaurante',  label:'Restaurante',      image: pic(8500),  tts:'Restaurante',      category:'lugares', order:6 },
];
