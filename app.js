// =========================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (REGOLE 2024)
// =========================================================================

const STORAGE_KEY = 'dnd55e_character_sheet_v1';

// Dati base delle 12 classi (Regole 2024 / 5.5e) per autocompilazione immediata
const BASE_CLASSES_55E = {
  barbaro:   { hd: 12, saves: ['str', 'con'], spellAbility: '' },
  bardo:     { hd: 8,  saves: ['dex', 'cha'], spellAbility: 'cha' },
  chierico:  { hd: 8,  saves: ['wis', 'cha'], spellAbility: 'wis' },
  druido:    { hd: 8,  saves: ['int', 'wis'], spellAbility: 'wis' },
  guerriero: { hd: 10, saves: ['str', 'con'], spellAbility: '' },
  ladro:     { hd: 8,  saves: ['dex', 'int'], spellAbility: '' },
  mago:      { hd: 6,  saves: ['int', 'wis'], spellAbility: 'int' },
  monaco:    { hd: 8,  saves: ['str', 'dex'], spellAbility: '' },
  paladino:  { hd: 10, saves: ['wis', 'cha'], spellAbility: 'cha' },
  ranger:    { hd: 10, saves: ['str', 'dex'], spellAbility: 'wis' },
  stregone:  { hd: 6,  saves: ['con', 'cha'], spellAbility: 'cha' },
  warlock:   { hd: 8,  saves: ['wis', 'cha'], spellAbility: 'cha' }
};

// Stato dell'applicazione
let charData = {
  proficiencies: {}, // { prof_save_str: 1, skill_stealth: 2, ... }
  portraitBase64: '',
  firebaseUrl: '' // Verrà collegato al tuo Realtime Database
};

// Riferimento a un eventuale database esterno importato da Firebase
let rulesDatabase = null;

// =========================================================================
// INIZIALIZZAZIONE
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  buildSpellsGrid();
  loadFromLocalStorage();
  bindEvents();
  recalculateAll();
  registerServiceWorker();
});

// =========================================================================
// GENERAZIONE GRIGLIA INCANTESIMI (PAGINA 3)
// =========================================================================
function buildSpellsGrid() {
  const grid = document.getElementById('spells-grid');
  if (!grid) return;

  // Distribuzione su 3 colonne identica alla scheda classica
  const columns = [
    [ { lvl: 0, rows: 9 }, { lvl: 1, rows: 13 }, { lvl: 2, rows: 13 } ],
    [ { lvl: 3, rows: 13 }, { lvl: 4, rows: 13 }, { lvl: 5, rows: 9 } ],
    [ { lvl: 6, rows: 9 }, { lvl: 7, rows: 9 }, { lvl: 8, rows: 7 }, { lvl: 9, rows: 7 } ]
  ];

  grid.innerHTML = '';

  columns.forEach(colLevels => {
    const colEl = document.createElement('div');
    colEl.className = 'spell-col';

    colLevels.forEach(({ lvl, rows }) => {
      const card = document.createElement('div');
      card.className = 'spell-level-card';

      const header = document.createElement('div');
      header.className = 'spell-level-header';

      if (lvl === 0) {
        header.innerHTML = `
          <span class="lvl-badge">0</span>
          <span style="font-size:0.75rem;font-weight:800;letter-spacing:0.5px;">TRUCCHETTI</span>
        `;
      } else {
        header.innerHTML = `
          <span class="lvl-badge">${lvl}°</span>
          <div class="slots-tracker">
            <span>SLOT</span>
            <input type="number" min="0" max="9" value="0" data-field="slots_total_${lvl}" title="Slot Totali">
            <div class="slot-pips">
              <input type="checkbox" data-field="slot_used_${lvl}_1" title="Slot speso 1">
              <input type="checkbox" data-field="slot_used_${lvl}_2" title="Slot speso 2">
              <input type="checkbox" data-field="slot_used_${lvl}_3" title="Slot speso 3">
              <input type="checkbox" data-field="slot_used_${lvl}_4" title="Slot speso 4">
            </div>
          </div>
        `;
      }

      card.appendChild(header);

      for (let i = 1; i <= rows; i++) {
        const line = document.createElement('div');
        line.className = 'spell-line';
        const prepHtml = lvl === 0
          ? `<span style="width:12px;text-align:center;color:#78716c;font-size:0.7rem;">•</span>`
          : `<input type="checkbox" data-field="spell_prep_${lvl}_${i}" title="Incantesimo Preparato">`;

        line.innerHTML = `
          ${prepHtml}
          <input type="text" data-field="spell_name_${lvl}_${i}" placeholder="${lvl === 0 ? 'Trucchetto...' : 'Incantesimo...'}">
        `;
        card.appendChild(line);
      }

      colEl.appendChild(card);
    });

    grid.appendChild(colEl);
  });
}

// =========================================================================
// EVENTI INTERFACCIA E NAVIGAZIONE
// =========================================================================
function bindEvents() {
  // Tab navigazione pagine
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.dataset.target;
      const wrapper = document.querySelector('.sheets-wrapper');
      const pages = document.querySelectorAll('.sheet-page');

      if (target === 'all') {
        wrapper.classList.add('show-all');
      } else {
        wrapper.classList.remove('show-all');
        pages.forEach(p => p.classList.toggle('active-page', p.id === target));
      }
    });
  });

  // Cambio Classe -> autocompilazione TS, Dado Vita, Caratteristica Incantesimi
  const classSelect = document.getElementById('select-class');
  if (classSelect) {
    classSelect.addEventListener('change', (e) => {
      applyClassDefaults(e.target.value);
      saveAndRecalc();
    });
  }

  // Cambio Livello -> aggiorna dadi vita totali
  const levelInput = document.getElementById('input-level');
  if (levelInput) {
    levelInput.addEventListener('change', () => {
      updateHitDiceByLevel();
      saveAndRecalc();
    });
  }

  // Pallini competenza / maestria (ciclo 0 -> 1 -> 2 -> 0)
  document.querySelectorAll('.prof-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const key = dot.dataset.profField;
      const isSave = key.startsWith('prof_save_');
      const current = parseInt(dot.dataset.state || '0', 10);
      // I Tiri Salvezza hanno solo 0 o 1; le Abilità hanno 0, 1 (Comp) o 2 (Maestria)
      const next = isSave ? (current === 1 ? 0 : 1) : ((current + 1) % 3);
      dot.dataset.state = String(next);
      charData.proficiencies[key] = next;
      saveAndRecalc();
    });
  });

  // Ascolto su tutti gli input, select e textarea con data-field
  document.querySelectorAll('[data-field]').forEach(el => {
    const eventType = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input';
    el.addEventListener(eventType, (e) => {
      const field = e.target.dataset.field;
      const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      charData[field] = val;

      // Sincronizza il Nome Personaggio tra Pagina 1 e Pagina 2
      if (field === 'charName') {
        document.querySelectorAll('[data-field="charName"]').forEach(inp => {
          if (inp !== e.target) inp.value = val;
        });
      }
      saveAndRecalc();
    });
  });

  // Upload ritratto Pagina 2
  const portraitInput = document.getElementById('input-portrait');
  if (portraitInput) {
    portraitInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        charData.portraitBase64 = ev.target.result;
        renderPortrait();
        saveToLocalStorage();
      };
      reader.readAsDataURL(file);
    });
  }

  // Pulsanti Toolbar
  document.getElementById('btn-print')?.addEventListener('click', () => window.print());
  document.getElementById('btn-export-json')?.addEventListener('click', exportCharacterJson);
  document.getElementById('input-import-json')?.addEventListener('change', importCharacterJson);
  document.getElementById('btn-firebase-sync')?.addEventListener('click', configureOrSyncFirebase);
}

// =========================================================================
// LOGICA REGOLE D&D 5.5E (AUTOCOMPILAZIONE & CALCOLI)
// =========================================================================
function getMod(score) {
  const s = parseInt(score, 10);
  if (isNaN(s)) return 0;
  return Math.floor((s - 10) / 2);
}

function formatBonus(num) {
  return num >= 0 ? `+${num}` : `${num}`;
}

function getProficiencyBonus(level) {
  const lvl = Math.max(1, Math.min(20, parseInt(level, 10) || 1));
  return Math.ceil(lvl / 4) + 1;
}

function applyClassDefaults(classKey) {
  const info = BASE_CLASSES_55E[classKey];
  if (!info) return;

  // Reset tiri salvezza e imposta quelli della classe
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const key = `prof_save_${stat}`;
    const active = info.saves.includes(stat) ? 1 : 0;
    charData.proficiencies[key] = active;
    const dot = document.querySelector(`.prof-dot[data-prof-field="${key}"]`);
    if (dot) dot.dataset.state = String(active);
  });

  // Imposta Dado Vita e PF massimi al livello 1
  const lvl = parseInt(document.getElementById('input-level')?.value || '1', 10);
  const hdTotal = `${lvl}d${info.hd}`;
  const hdInput = document.getElementById('input-hd-total');
  if (hdInput) {
    hdInput.value = hdTotal;
    charData.hitDiceTotal = hdTotal;
  }

  if (lvl === 1) {
    const conMod = getMod(charData.score_con || 10);
    const maxHp = Math.max(1, info.hd + conMod);
    const hpMaxEl = document.getElementById('input-hp-max');
    const hpCurEl = document.getElementById('input-hp-current');
    if (hpMaxEl) { hpMaxEl.value = maxHp; charData.hpMax = maxHp; }
    if (hpCurEl) { hpCurEl.value = maxHp; charData.hpCurrent = maxHp; }
  }

  // Imposta Pagina 3 (Classe da incantatore e caratteristica)
  const spellClassEl = document.getElementById('input-spell-class');
  const spellAbilEl = document.getElementById('select-spell-ability');
  if (info.spellAbility) {
    const label = classKey.charAt(0).toUpperCase() + classKey.slice(1);
    if (spellClassEl) { spellClassEl.value = label; charData.spellcastingClass = label; }
    if (spellAbilEl) { spellAbilEl.value = info.spellAbility; charData.spellAbility = info.spellAbility; }
  }
}

function updateHitDiceByLevel() {
  const classKey = document.getElementById('select-class')?.value;
  const info = BASE_CLASSES_55E[classKey];
  if (!info) return;
  const lvl = parseInt(document.getElementById('input-level')?.value || '1', 10);
  const hdTotal = `${lvl}d${info.hd}`;
  const hdInput = document.getElementById('input-hd-total');
  if (hdInput) {
    hdInput.value = hdTotal;
    charData.hitDiceTotal = hdTotal;
  }
}

function recalculateAll() {
  const lvl = parseInt(document.querySelector('[data-field="charLevel"]')?.value || '1', 10);
  const prof = getProficiencyBonus(lvl);

  const profEl = document.getElementById('prof-bonus');
  if (profEl) profEl.textContent = formatBonus(prof);

  // Calcola modificatori delle 6 caratteristiche
  const mods = {};
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const score = document.querySelector(`[data-field="score_${stat}"]`)?.value || 10;
    const mod = getMod(score);
    mods[stat] = mod;
    const modEl = document.getElementById(`mod-${stat}`);
    if (modEl) modEl.textContent = formatBonus(mod);
  });

  // Iniziativa (di base = mod Destrezza se non modificata manualmente)
  const initEl = document.getElementById('input-initiative');
  if (initEl && !charData.initiativeManual) {
    initEl.value = formatBonus(mods.dex);
  }

  // Calcola Tiri Salvezza
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const state = parseInt(charData.proficiencies[`prof_save_${stat}`] || 0, 10);
    const total = mods[stat] + (state * prof);
    const valEl = document.getElementById(`val-save-${stat}`);
    if (valEl) valEl.textContent = formatBonus(total);
  });

  // Calcola le 18 Abilità
  let perceptionTotal = 10 + mods.wis;
  document.querySelectorAll('#skills-list li').forEach(li => {
    const skillKey = li.dataset.skill;
    const stat = li.dataset.stat;
    const state = parseInt(charData.proficiencies[`skill_${skillKey}`] || 0, 10);
    const total = mods[stat] + (state * prof);
    const valEl = document.getElementById(`val-skill-${skillKey}`);
    if (valEl) valEl.textContent = formatBonus(total);

    if (skillKey === 'perception') {
      perceptionTotal = 10 + total;
    }
  });

  // Saggezza (Percezione) Passiva
  const passiveEl = document.getElementById('passive-perception');
  if (passiveEl) passiveEl.textContent = String(perceptionTotal);

  // Calcoli Incantesimi (Pagina 3)
  const spellStat = document.getElementById('select-spell-ability')?.value;
  const dcEl = document.getElementById('spell-save-dc');
  const atkEl = document.getElementById('spell-atk-bonus');
  if (spellStat && mods[spellStat] !== undefined) {
    const spellMod = mods[spellStat];
    if (dcEl) dcEl.textContent = String(8 + prof + spellMod);
    if (atkEl) atkEl.textContent = formatBonus(prof + spellMod);
  } else {
    if (dcEl) dcEl.textContent = '8';
    if (atkEl) atkEl.textContent = '+0';
  }
}

function saveAndRecalc() {
  recalculateAll();
  saveToLocalStorage();
}

// =========================================================================
// PERSISTENZA LOCALE, EXPORT/IMPORT JSON E PREDISPOSIZIONE FIREBASE
// =========================================================================
function saveToLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(charData));
    const status = document.getElementById('sync-status');
    if (status && !charData.firebaseUrl) {
      status.textContent = 'Salvato in locale • ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  } catch (err) {
    console.warn('Errore salvataggio locale:', err);
  }
}

function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    charData = { ...charData, ...parsed, proficiencies: parsed.proficiencies || {} };
    populateFormFromData();
  } catch (err) {
    console.warn('Errore caricamento locale:', err);
  }
}

function populateFormFromData() {
  document.querySelectorAll('[data-field]').forEach(el => {
    const field = el.dataset.field;
    if (charData[field] === undefined) return;
    if (el.type === 'checkbox') {
      el.checked = Boolean(charData[field]);
    } else {
      el.value = charData[field];
    }
  });

  document.querySelectorAll('.prof-dot').forEach(dot => {
    const key = dot.dataset.profField;
    const state = charData.proficiencies[key] || 0;
    dot.dataset.state = String(state);
  });

  renderPortrait();
}

function renderPortrait() {
  const img = document.getElementById('portrait-preview');
  if (!img) return;
  if (charData.portraitBase64) {
    img.src = charData.portraitBase64;
    img.hidden = false;
  } else {
    img.hidden = true;
  }
}

function exportCharacterJson() {
  const name = (charData.charName || 'personaggio_dnd55e').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const blob = new Blob([JSON.stringify(charData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importCharacterJson(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      charData = { ...charData, ...imported, proficiencies: imported.proficiencies || {} };
      populateFormFromData();
      saveAndRecalc();
      alert('Scheda personaggio importata con successo!');
    } catch (err) {
      alert('File JSON non valido.');
    }
  };
  reader.readAsText(file);
}

// =========================================================================
// COLLEGAMENTO A FIREBASE REALTIME DATABASE (PRONTO PER IL MANUALE 5.5E)
// =========================================================================
async function configureOrSyncFirebase() {
  const currentUrl = charData.firebaseUrl || '';
  const url = prompt(
    'Incolla l’URL del tuo Firebase Realtime Database (es. https://tuo-progetto-default-rtdb.europe-west1.firebasedatabase.app):',
    currentUrl
  );
  if (!url) return;

  const cleanUrl = url.replace(/\/+$/, '');
  charData.firebaseUrl = cleanUrl;
  saveToLocalStorage();

  const status = document.getElementById('sync-status');
  if (status) status.textContent = 'Connessione a Firebase...';

  try {
    // Legge i dati del manuale dal nodo /dnd_rules_55e.json se già caricati
    const res = await fetch(`${cleanUrl}/dnd_rules_55e.json`);
    if (res.ok) {
      rulesDatabase = await res.json();
      populateDatalistsFromFirebase();
      if (status) status.textContent = 'Connesso a Firebase (Manuale 5.5e attivo)';
      alert('Collegamento a Firebase riuscito!');
    } else {
      if (status) status.textContent = 'Firebase salvato (nodo regole non ancora popolato)';
      alert('URL salvato! Ora possiamo caricare i file JSON del manuale su Firebase.');
    }
  } catch (err) {
    if (status) status.textContent = 'Errore connessione Firebase';
    alert('Impossibile raggiungere il database. Verifica URL e regole di lettura.');
  }
}

function populateDatalistsFromFirebase() {
  if (!rulesDatabase) return;
  const spList = document.getElementById('list-species');
  const bgList = document.getElementById('list-backgrounds');

  if (spList && rulesDatabase.species) {
    spList.innerHTML = Object.values(rulesDatabase.species)
      .map(s => `<option value="${s.name}">`).join('');
  }
  if (bgList && rulesDatabase.backgrounds) {
    bgList.innerHTML = Object.values(rulesDatabase.backgrounds)
      .map(b => `<option value="${b.name}">`).join('');
  }
}

// =========================================================================
// SERVICE WORKER (PWA INSTALLABILE)
// =========================================================================
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
