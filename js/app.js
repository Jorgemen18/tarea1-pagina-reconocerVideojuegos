// Lógica cliente para upload, preview y rellenado de paneles estáticos
const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ['image/jpeg','image/png','image/gif'];

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadBtn = document.getElementById('upload-btn');
const previewImg = document.getElementById('preview-img');
const errorMsg = document.getElementById('error-msg');
const resetBtn = document.getElementById('reset-btn');

// Panel elements
const titleEl = document.getElementById('game-title');
const platformEl = document.getElementById('game-platform');
const releaseEl = document.getElementById('game-release');
const synopsisEl = document.getElementById('game-synopsis');
const genreEl = document.getElementById('game-genre');
const developerEl = document.getElementById('game-developer');
const noteEl = document.getElementById('game-note');
const curiositiesEl = document.getElementById('game-curiosities');

let STATIC_GAMES = null;

async function loadStaticData(){
  try{
    const res = await fetch('data/games.json');
    if(!res.ok) throw new Error('no data');
    STATIC_GAMES = await res.json();
  }catch(e){
    // Fallback inline data if fetch fails
    STATIC_GAMES = {
      games:[{
        id:'mm2',
        title:'Mega Man 2',
        platform:'NES / Famicom',
        release:'1988',
        synopsis:'En Mega Man 2, el valiente robot Mega Man debe derrotar al malvado Dr. Wily y a sus ocho Robot Masters para salvar al mundo.',
        genre:'Acción / Plataformas',
        developer:'Capcom',
        note:'Clásico de la era 8-bits',
        curiosities:[
          'Mega Man 2 es considerado uno de los mejores juegos de la NES.',
          'Introdujo el sistema de E-Tanks y varios niveles icónicos.',
          'La banda sonora es recordada como una de las mejores de la época.'
        ]
      }]
    }
  }
}

function init(){
  loadStaticData();
  uploadBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e)=> handleFiles(e.target.files));

  ;['dragenter','dragover'].forEach(ev => {
    dropZone.addEventListener(ev, (e)=>{
      e.preventDefault();e.stopPropagation();dropZone.classList.add('drag-over');
    });
  });
  ;['dragleave','drop'].forEach(ev => {
    dropZone.addEventListener(ev, (e)=>{
      e.preventDefault();e.stopPropagation();dropZone.classList.remove('drag-over');
    });
  });
  dropZone.addEventListener('drop', (e)=>{
    const dt = e.dataTransfer;
    if(dt && dt.files && dt.files.length) handleFiles(dt.files);
  });

  resetBtn.addEventListener('click', reset);
}

function handleFiles(files){
  errorMsg.textContent = '';
  if(!files || !files.length) return;
  const file = files[0];
  const validation = validateFile(file);
  if(!validation.ok){
    errorMsg.textContent = validation.msg;
    return;
  }
  readAndPreview(file).then(dataUrl=>{
    previewImg.src = dataUrl;
    simulateAnalysis(file.name);
    // optional: store last preview
    try{ localStorage.setItem('lastPreview', dataUrl);}catch(e){}
  }).catch(err=>{
    errorMsg.textContent = 'No se pudo leer el archivo.';
  });
}

function validateFile(file){
  if(!ALLOWED_TYPES.includes(file.type)) return {ok:false,msg:'Tipo de archivo no permitido.'};
  if(file.size > MAX_SIZE) return {ok:false,msg:'El archivo supera el límite de 5 MB.'};
  return {ok:true};
}

function readAndPreview(file){
  return new Promise((resolve,reject)=>{
    if(!window.FileReader) return reject(new Error('FileReader no soportado'));
    const reader = new FileReader();
    reader.onload = ()=> resolve(reader.result);
    reader.onerror = ()=> reject(new Error('Error leyendo archivo'));
    reader.readAsDataURL(file);
  });
}

function simulateAnalysis(filename){
  // Simula un tiempo de "análisis" para mejorar la UX
  titleEl.textContent = 'Analizando...';
  synopsisEl.textContent = 'Analizando la imagen y buscando coincidencias...';
  setTimeout(()=>{
    // Heurística simple: si el nombre contiene "mega" -> mm2, si no -> defecto
    const name = filename ? filename.toLowerCase() : '';
    const game = (STATIC_GAMES && STATIC_GAMES.games && STATIC_GAMES.games[0]) || null;
    // Mapping básico: si contiene 'mega' y existe mm2 en data, úsalo
    let chosen = game;
    if(STATIC_GAMES && STATIC_GAMES.games){
      const found = STATIC_GAMES.games.find(g=> name.includes('mega') && g.id==='mm2');
      if(found) chosen = found;
    }
    if(chosen) fillPanels(chosen);
  },700);
}

function fillPanels(game){
  titleEl.textContent = game.title || '-';
  platformEl.textContent = game.platform || '-';
  releaseEl.textContent = game.release || '-';
  synopsisEl.textContent = game.synopsis || '-';
  genreEl.textContent = game.genre || '-';
  developerEl.textContent = game.developer || '-';
  noteEl.textContent = game.note || '-';
  curiositiesEl.innerHTML = '';
  (game.curiosities||[]).forEach(c=>{
    const li = document.createElement('li'); li.textContent = c; curiositiesEl.appendChild(li);
  });
}

function reset(){
  previewImg.src = 'assets/placeholder.svg';
  titleEl.textContent = '-';
  platformEl.textContent = '-';
  releaseEl.textContent = '-';
  synopsisEl.textContent = 'Sube una imagen para ver la sinopsis.';
  genreEl.textContent = '-';
  developerEl.textContent = '-';
  noteEl.textContent = '-';
  curiositiesEl.innerHTML = '<li>Sube una imagen para ver curiosidades.</li>';
  errorMsg.textContent = '';
  try{ fileInput.value = ''; localStorage.removeItem('lastPreview'); }catch(e){}
}

// Init on DOM ready
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
