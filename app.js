// =========================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (REGOLE 2024)
// =========================================================================

const STORAGE_KEY = 'dnd55e_character_sheet_v1';

// Dati delle 12 classi (Regole 2024 / 5.5e)
const BASE_CLASSES_55E = {
  barbaro:   { hd: 12, saves: ['str', 'con'], spellAbility: '',    p3Mode: 'martial', label: 'Barbaro' },
  bardo:     { hd: 8,  saves: ['dex', 'cha'], spellAbility: 'cha', p3Mode: 'spells',  label: 'Bardo' },
  chierico:  { hd: 8,  saves: ['wis', 'cha'], spellAbility: 'wis', p3Mode: 'spells',  label: 'Chierico' },
  druido:    { hd: 8,  saves: ['int', 'wis'], spellAbility: 'wis', p3Mode: 'spells',  label: 'Druido' },
  guerriero: { hd: 10, saves: ['str', 'con'], spellAbility: '',    p3Mode: 'martial', label: 'Guerriero' },
  ladro:     { hd: 8,  saves: ['dex', 'int'], spellAbility: '',    p3Mode: 'martial', label: 'Ladro' },
  mago:      { hd: 6,  saves: ['int', 'wis'], spellAbility: 'int', p3Mode: 'spells',  label: 'Mago' },
  monaco:    { hd: 8,  saves: ['str', 'dex'], spellAbility: '',    p3Mode: 'martial', label: 'Monaco' },
  paladino:  { hd: 10, saves: ['wis', 'cha'], spellAbility: 'cha', p3Mode: 'spells',  label: 'Paladino' },
  ranger:    { hd: 10, saves: ['str', 'dex'], spellAbility: 'wis', p3Mode: 'spells',  label: 'Ranger' },
  stregone:  { hd: 6,  saves: ['con', 'cha'], spellAbility: 'cha', p3Mode: 'spells',  label: 'Stregone' },
  warlock:   { hd: 8,  saves: ['wis', 'cha'], spellAbility: 'cha', p3Mode: 'spells',  label: 'Warlock' }
};

let charData = {
  proficiencies: {},
  spentPips: {},
  p3Override: 'auto',
  portraitBase64: '',
  firebaseUrl: ''
};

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
// GENERAZIONE GRIGLIA INCANTESIMI (PAGINA 3 - VISTA INCANTATORI)
// =========================================================================
function buildSpellsGrid() {
  const grid = document.getElementById('spells-grid');
  if (!grid) return;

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
              <input type="checkbox" data-field="slot_used_${lvl}_1">
              <input type="checkbox" data-field="slot_used_${lvl}_2">
              <input type="checkbox" data-field="slot_used_${lvl}_3">
              <input type="checkbox" data-field="slot_used_${lvl}_4">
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
          : `<input type="checkbox" data-field="spell_prep_${lvl}_${i}">`;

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
// COSTRUZIONE DINAMICA PAGINA 3 (PLANCIA CLASSE MARZIALE / SPECIALISTICA)
// =========================================================================
function renderDynamicPage3(classKey, level, profBonus, mods) {
  const info = BASE_CLASSES_55E[classKey];
  const mode = charData.p3Override === 'auto'
    ? (info ? info.p3Mode : 'spells')
    : charData.p3Override;

  const martialView = document.getElementById('p3-martial-view');
  const spellsView = document.getElementById('p3-spells-view');
  const tabBtn = document.getElementById('tab-page-3');
  const modeLabel = document.getElementById('p3-mode-label');

  // Aggiorna pulsante switch attivo
  document.querySelectorAll('.mini-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.p3Mode === charData.p3Override);
  });

  if (mode === 'spells') {
    if (martialView) martialView.hidden = true;
    if (spellsView) spellsView.hidden = false;
    if (tabBtn) tabBtn.textContent = '3. Incantesimi';
    if (modeLabel) modeLabel.textContent = 'Vista Grimorio & Slot Incantesimo';
    return;
  }

  // Modalità Plancia di Classe
  if (martialView) martialView.hidden = false;
  if (spellsView) spellsView.hidden = true;
  if (tabBtn) tabBtn.textContent = info ? `3. ${info.label}` : '3. Classe';
  if (modeLabel) modeLabel.textContent = `Plancia di Classe • ${info ? info.label : 'Personalizzata'} (Liv. ${level})`;

  const kpiBar = document.getElementById('martial-kpi-bar');
  const grid = document.getElementById('martial-panels-grid');
  if (!kpiBar || !grid) return;

  // Configurazioni specifiche per classe (5.5e)
  if (classKey === 'ladro') {
    const sneakDice = `${Math.ceil(level / 2)}d6`;
    const psiDiceCount = level >= 17 ? 12 : level >= 11 ? 10 : level >= 5 ? 8 : level >= 3 ? 6 : 0;
    const psiDieSize = level >= 17 ? 'd12' : level >= 11 ? 'd10' : level >= 5 ? 'd8' : 'd6';
    const cunningDc = 8 + profBonus + mods.dex;

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${sneakDice}</div><label>ATTACCO FURTIVO</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${cunningDc}</div><label>CD COLPO SCALTRO (DES)</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${psiDiceCount > 0 ? psiDiceCount + psiDieSize : '—'}</div><label>RISORSA SOTTOCLASSE</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <p style="font-size:0.76rem;color:var(--ink-muted);text-align:center;">Clicca sui riquadri per segnare i dadi spesi (riposo breve: +1 dado)</p>
          <div class="resource-pips-row" id="class-resource-pips">
            ${buildPipsHtml('rogue_psi', Math.max(psiDiceCount, 6), psiDieSize)}
          </div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="Privilegi di Sottoclasse (es. Lame Psichiche, Telepatia, Balzo Psionico, Schivata Prodigiosa, Elusione)...">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">RISORSE &amp; PRIVILEGI SOTTOCLASSE</div>
      </div>

      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>Azione Scaltra (Azione Bonus):</strong> Scatto, Disimpegno o Nascondersi.</li>
          <li><strong>Mira Stabile (Azione Bonus):</strong> Vantaggio al prossimo tiro per colpire se non ti muovi.</li>
          <li><strong>Veleno (-1d6 Furtivo):</strong> TS Costituzione o Avvelenato per 1 min.</li>
          <li><strong>Sbilanciare (-1d6 Furtivo):</strong> TS Destrezza o Prono (creature Grandi o inferiori).</li>
          <li><strong>Ritirata (-1d6 Furtivo):</strong> Muoviti fino a metà velocità senza provocare attacchi d'opportunità.</li>
        </ul>
        <div class="box-footer-title">AZIONE SCALTRA &amp; COLPO SCALTRO (5.5E)</div>
      </div>

      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="Strumenti da Scasso, Veleni, Maestrie nelle Armi attive (Vex, Nick) e appunti tattici...">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">MAESTRIE ARMI, STRUMENTI &amp; NOTE</div>
      </div>
    `;
  } else if (classKey === 'guerriero') {
    const secondWindUses = level >= 10 ? 4 : level >= 4 ? 3 : 2;
    const actionSurgeUses = level >= 17 ? 2 : 1;
    const maneuverDc = 8 + profBonus + Math.max(mods.str, mods.dex);

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">1d10+${level}</div><label>RECUPERARE ENERGIE</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${maneuverDc}</div><label>CD MANOVRE / MAESTRIE</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${level >= 20 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1}</div><label>ATTACCHI PER AZIONE</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">Recuperare Energie (Second Wind)</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_sw', secondWindUses, 'SW')}</div>
          <strong style="font-size:0.72rem;">Azione Impetuosa &amp; Indomito</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_as', actionSurgeUses + (level >= 9 ? 1 : 0), '⚡')}</div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="Dadi Superiorità, Manovre del Maestro di Battaglia o privilegi di sottoclasse...">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">RISORSE DEL GUERRIERO</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="Maestrie nelle Armi (Weapon Mastery 5.5e) e Padronanza Tattica...">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">MAESTRIE NELLE ARMI (5.5E)</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classTacticsNotes" placeholder="Stile di Combattimento, talenti marziali e combo...">${charData.classTacticsNotes || ''}</textarea>
        <div class="box-footer-title">STILE DI COMBATTIMENTO &amp; NOTE</div>
      </div>
    `;
  } else if (classKey === 'barbaro') {
    const rages = level >= 17 ? 6 : level >= 12 ? 5 : level >= 6 ? 4 : level >= 3 ? 3 : 2;
    const rageDmg = level >= 16 ? '+4' : level >= 9 ? '+3' : '+2';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${rages}</div><label>USI DI IRA</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${rageDmg}</div><label>DANNI EXTRA IRA</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${8 + profBonus + mods.str}</div><label>CD COLPO BRUTALE</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">Contatore Ire Giornaliere</strong>
          <div class="resource-pips-row">${buildPipsHtml('brb_rage', rages, '🔥')}</div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="Cammino Primordiale, Resistenze attive in Ira...">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">IRA &amp; CAMMINO</div>
      </div>
      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>Ira (Azione Bonus):</strong> Resistenza ai danni Contundenti, Perforanti e Taglienti; vantaggio prove/TS Forza.</li>
          <li><strong>Attacco Irruento:</strong> Vantaggio agli attacchi su Forza, ma i nemici hanno vantaggio contro di te.</li>
          <li><strong>Colpo Brutale (Liv. 9+):</strong> Rinuncia al vantaggio per +1d10 danni ed effetti di spinta/rallentamento.</li>
        </ul>
        <div class="box-footer-title">MANOVRE DEL BARBARO (5.5E)</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="Maestrie nelle Armi e note di combattimento...">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">MAESTRIE ARMI &amp; NOTE</div>
      </div>
    `;
  } else {
    // Monaco o altra classe marziale
    const focusPts = level >= 2 ? level : 0;
    const maDie = level >= 17 ? '1d12' : level >= 11 ? '1d10' : level >= 5 ? '1d8' : '1d6';
    const focusDc = 8 + profBonus + mods.wis;

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${focusPts}</div><label>PUNTI CONCENTRAZIONE</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${maDie}</div><label>DADO ARTI MARZIALI</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${focusDc}</div><label>CD CONCENTRAZIONE (SAG)</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">Punti Concentrazione (Focus)</strong>
          <div class="resource-pips-row">${buildPipsHtml('mnk_focus', Math.max(focusPts, 2), '☯')}</div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="Tradizione Monastica e tecniche speciali...">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">CONCENTRAZIONE &amp; TRADIZIONE</div>
      </div>
      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>Raffica di Colpi (1 Punto):</strong> Due attacchi senz'armi con Azione Bonus (3 dal liv. 10).</li>
          <li><strong>Difesa Paziente (Azione Bonus):</strong> Disimpegno gratis; 1 Punto per aggiungere Schivata.</li>
          <li><strong>Passo del Vento (Azione Bonus):</strong> Scatto gratis; 1 Punto per Disimpegno + Scatto e salto raddoppiato.</li>
          <li><strong>Deviare Attacchi (Reazione):</strong> Riduci i danni subiti di 1d10 + mod Des + livello Monaco.</li>
        </ul>
        <div class="box-footer-title">DISCIPLINA DEL MONACO (5.5E)</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="Maestrie nelle Armi da Monaco e note...">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">NOTE TATTICHE</div>
      </div>
    `;
  }

  // Riattacca gli event listener ai nuovi pip e textarea creati dinamicamente
  grid.querySelectorAll('.resource-pip').forEach(pip => {
    pip.addEventListener('click', () => {
      const id = pip.dataset.pipId;
      charData.spentPips[id] = !charData.spentPips[id];
      pip.classList.toggle('spent', charData.spentPips[id]);
      saveToLocalStorage();
    });
  });

  grid.querySelectorAll('textarea[data-field]').forEach(ta => {
    ta.addEventListener('input', (e) => {
      charData[e.target.dataset.field] = e.target.value;
      saveToLocalStorage();
    });
  });
}

function buildPipsHtml(prefix, count, label) {
  let html = '';
  for (let i = 1; i <= count; i++) {
    const id = `${prefix}_${i}`;
    const isSpent = Boolean(charData.spentPips[id]);
    html += `<button type="button" class="resource-pip ${isSpent ? 'spent' : ''}" data-pip-id="${id}">${label}</button>`;
  }
  return html;
}

// =========================================================================
// EVENTI INTERFACCIA E NAVIGAZIONE
// =========================================================================
function bindEvents() {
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

  // Switch manuale Pagina 3 (Auto / Plancia Classe / Incantesimi)
  document.querySelectorAll('.mini-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      charData.p3Override = btn.dataset.p3Mode;
      saveAndRecalc();
    });
  });

  const classSelect = document.getElementById('select-class');
  if (classSelect) {
    classSelect.addEventListener('change', (e) => {
      applyClassDefaults(e.target.value);
      saveAndRecalc();
    });
  }

  const levelInput = document.getElementById('input-level');
  if (levelInput) {
    levelInput.addEventListener('change', () => {
      updateProgressionByLevel();
      saveAndRecalc();
    });
  }

  document.querySelectorAll('.prof-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const key = dot.dataset.profField;
      const isSave = key.startsWith('prof_save_');
      const current = parseInt(dot.dataset.state || '0', 10);
      const next = isSave ? (current === 1 ? 0 : 1) : ((current + 1) % 3);
      dot.dataset.state = String(next);
      charData.proficiencies[key] = next;
      saveAndRecalc();
    });
  });

  document.querySelectorAll('[data-field]').forEach(el => {
    const eventType = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input';
    el.addEventListener(eventType, (e) => {
      const field = e.target.dataset.field;
      const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      charData[field] = val;

      if (field === 'charName') {
        document.querySelectorAll('[data-field="charName"]').forEach(inp => {
          if (inp !== e.target) inp.value = val;
        });
      }
      saveAndRecalc();
    });
  });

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

  ['str
