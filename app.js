// =========================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (REGOLE 2024)
// =========================================================================

const STORAGE_KEY = 'dnd55e_character_sheet_v1';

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

  if (martialView) martialView.hidden = false;
  if (spellsView) spellsView.hidden = true;
  if (tabBtn) tabBtn.textContent = info ? `3. ${info.label}` : '3. Classe';
  if (modeLabel) modeLabel.textContent = `Plancia di Classe • ${info ? info.label : 'Personalizzata'} (Liv. ${level})`;

  const kpiBar = document.getElementById('martial-kpi-bar');
  const grid = document.getElementById('martial-panels-grid');
  if (!kpiBar || !grid) return;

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

  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const key = `prof_save_${stat}`;
    const active = info.saves.includes(stat) ? 1 : 0;
    charData.proficiencies[key] = active;
    const dot = document.querySelector(`.prof-dot[data-prof-field="${key}"]`);
    if (dot) dot.dataset.state = String(active);
  });

  updateProgressionByLevel();

  const spellClassEl = document.getElementById('input-spell-class');
  const spellAbilEl = document.getElementById('select-spell-ability');
  if (info.spellAbility) {
    if (spellClassEl) { spellClassEl.value = info.label; charData.spellcastingClass = info.label; }
    if (spellAbilEl) { spellAbilEl.value = info.spellAbility; charData.spellAbility = info.spellAbility; }
  }
}

function updateProgressionByLevel() {
  const classKey = document.getElementById('select-class')?.value;
  const info = BASE_CLASSES_55E[classKey];
  if (!info) return;

  const lvl = Math.max(1, Math.min(20, parseInt(document.getElementById('input-level')?.value || '1', 10)));
  const hdTotal = `${lvl}d${info.hd}`;
  const hdInput = document.getElementById('input-hd-total');
  if (hdInput) {
    hdInput.value = hdTotal;
    charData.hitDiceTotal = hdTotal;
  }

  const conMod = getMod(charData.score_con || 10);
  const avgGain = (info.hd / 2) + 1;
  const calcMaxHp = Math.max(1, (info.hd + conMod) + ((lvl - 1) * (avgGain + conMod)));

  const hpMaxEl = document.getElementById('input-hp-max');
  const hpCurEl = document.getElementById('input-hp-current');
  if (hpMaxEl) { hpMaxEl.value = calcMaxHp; charData.hpMax = calcMaxHp; }
  if (hpCurEl) { hpCurEl.value = calcMaxHp; charData.hpCurrent = calcMaxHp; }
}

function recalculateAll() {
  const lvl = Math.max(1, Math.min(20, parseInt(document.querySelector('[data-field="charLevel"]')?.value || '1', 10)));
  const prof = getProficiencyBonus(lvl);

  const profEl = document.getElementById('prof-bonus');
  if (profEl) profEl.textContent = formatBonus(prof);

  const mods = {};
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const score = document.querySelector(`[data-field="score_${stat}"]`)?.value || 10;
    const mod = getMod(score);
    mods[stat] = mod;
    const modEl = document.getElementById(`mod-${stat}`);
    if (modEl) modEl.textContent = formatBonus(mod);
  });

  const initEl = document.getElementById('input-initiative');
  if (initEl && !charData.initiativeManual) {
    initEl.value = formatBonus(mods.dex);
  }

  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const state = parseInt(charData.proficiencies[`prof_save_${stat}`] || 0, 10);
    const total = mods[stat] + (state * prof);
    const valEl = document.getElementById(`val-save-${stat}`);
    if (valEl) valEl.textContent = formatBonus(total);
  });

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

  const passiveEl = document.getElementById('passive-perception');
  if (passiveEl) passiveEl.textContent = String(perceptionTotal);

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

  const classKey = document.getElementById('select-class')?.value || '';
  renderDynamicPage3(classKey, lvl, prof, mods);
}

function saveAndRecalc() {
  recalculateAll();
  saveToLocalStorage();
}

// =========================================================================
// PERSISTENZA LOCALE, EXPORT/IMPORT JSON E FIREBASE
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
    charData = { ...charData, ...parsed, proficiencies: parsed.proficiencies || {}, spentPips: parsed.spentPips || {} };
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
      charData = { ...charData, ...imported, proficiencies: imported.proficiencies || {}, spentPips: imported.spentPips || {} };
      populateFormFromData();
      saveAndRecalc();
      alert('Scheda personaggio importata con successo!');
    } catch (err) {
      alert('File JSON non valido.');
    }
  };
  reader.readAsText(file);
}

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

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
