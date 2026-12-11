// =========================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (REGOLE 2024) - COMPENDIO, PDF & CLOUD
// =========================================================================

const LEGACY_STORAGE_KEY = 'dnd55e_character_sheet_v1';
const ARCHIVE_STORAGE_KEY = 'dnd55e_characters_archive_v1';
const RULES_CACHE_KEY = 'dnd55e_rules_cache_v1';
const DEFAULT_FIREBASE_URL = 'https://scheda-dnd-5-5e-default-rtdb.europe-west1.firebasedatabase.app';

// DIZIONARIO INTERFACCIA IT / EN
const I18N = {
  it: {
    appTitle: 'Scheda D&D 5.5e',
    localSaveActive: 'Salvataggio locale attivo',
    btnNewChar: '+ Nuovo',
    btnImportPdf: '⬆️ PDF',
    tabCombat: '1. Combattimento',
    tabBio: '2. Storia & Bio',
    tabAll: 'Tutte',
    editionTag: 'EDIZIONE 2024 • 5.5E',
    lblCharName: 'NOME PERSONAGGIO',
    phCharName: 'Nome del Personaggio',
    chooseClass: '— Scegli Classe —',
    chooseSubclass: '— Sottoclasse (Liv. 3+) —',
    lblClassLevel: 'CLASSE & LIVELLO',
    lblSubclass: 'SOTTOCLASSE',
    lblBackground: 'BACKGROUND',
    phBackground: 'es. Nobile, Accolito...',
    lblSpecies: 'SPECIE (RAZZA)',
    phSpecies: 'es. Umano, Elfo, Nano...',
    lblAlignment: 'ALLINEAMENTO',
    phAlignment: 'es. Caotico Buono',
    lblPlayerXp: 'GIOCATORE & PUNTI EXP',
    phPlayer: 'Giocatore',
    statStr: 'FORZA', statDex: 'DESTREZZA', statCon: 'COSTITUZIONE',
    statInt: 'INTELLIGENZA', statWis: 'SAGGEZZA', statCha: 'CARISMA',
    saveStr: 'Forza', saveDex: 'Destrezza', saveCon: 'Costituzione',
    saveInt: 'Intelligenza', saveWis: 'Saggezza', saveCha: 'Carisma',
    lblInspiration: 'ISPIRAZIONE EROICA',
    lblProfBonus: 'BONUS DI COMPETENZA',
    boxSavingThrows: 'TIRI SALVEZZA',
    profLegend: '● Comp.   ◉ Maestria',
    boxSkills: 'ABILITÀ',
    lblPassivePerception: 'SAGGEZZA (PERCEZIONE) PASSIVA',
    boxOtherProf: 'ALTRE COMPETENZE & LINGUAGGI',
    phOtherProf: 'Armature, Armi, Strumenti, Linguaggi (Comune...)',
    lblAc: 'CLASSE ARMATURA',
    lblInitiative: 'INIZIATIVA',
    lblSpeed: 'VELOCITÀ',
    lblHpMax: 'Massimo dei Punti Ferita',
    boxHpCurrent: 'PUNTI FERITA ATTUALI',
    boxHpTemp: 'PUNTI FERITA TEMPORANEI',
    lblTotal: 'Totale',
    boxHitDice: 'DADI VITA',
    lblSuccesses: 'SUCCESSI',
    lblFailures: 'FALLIMENTI',
    boxDeathSaves: 'TS CONTRO MORTE',
    phSearchWeapon: '🔍 Cerca arma manuale (es. Stocco, Arco...)',
    btnAddWeapon: '+ Arma',
    phSearchItem: '🔍 Cerca armatura, pozione, oggetto...',
    btnAddItem: '+ Oggetto',
    colAtkName: 'NOME',
    colAtkBonus: 'BONUS ATT.',
    colAtkDmg: 'DANNI / TIPO / MAESTRIA',
    phAttacksNotes: 'Note su Maestrie nelle Armi (Weapon Mastery 5.5e), munizioni o trucchetti d\'attacco...',
    boxAttacks: 'ATTACCHI & INCANTESIMI',
    coinCp: 'MR', coinSp: 'MA', coinEp: 'ME', coinGp: 'MO', coinPp: 'MP',
    phEquipment: 'Armatura, zaino, razioni, oggetti magici...',
    boxEquipment: 'EQUIPAGGIAMENTO',
    boxTraits: 'TRATTI CARATTERIALI', phTraits: 'Tratti caratteriali...',
    boxIdeals: 'IDEALI', phIdeals: 'Ideali...',
    boxBonds: 'LEGAMI', phBonds: 'Legami...',
    boxFlaws: 'DIFETTI', phFlaws: 'Difetti...',
    boxFeatures: 'PRIVILEGI & TRATTI',
    phFeatures: 'Privilegi di Classe, Sottoclasse, Specie e Talenti (Origin Feats 5.5e)...',
    footerP1: 'Scheda Personaggio D&D 5.5e (Regole 2024) • Pagina 1',
    lblAge: 'ETÀ', lblHeight: 'ALTEZZA', lblWeight: 'PESO',
    lblEyes: 'OCCHI', lblSkin: 'CARNAGIONE', lblHair: 'CAPELLI',
    btnUploadPortrait: '🖼️ Carica Ritratto',
    boxAppearance: 'ASPETTO', phAppearance: 'Descrizione fisica, abbigliamento, segni particolari...',
    boxBackstory: 'STORIA', phBackstory: 'La storia del tuo personaggio...',
    boxAllies: 'ALLEATI & ORGANIZZAZIONI', phAllies: 'Alleati, contatti, fazioni...',
    phOrgName: 'Nome Organizzazione', lblSymbol: 'SIMBOLO',
    boxExtraFeatures: 'TRATTI & PRIVILEGI AGGIUNTIVI', phExtraFeatures: 'Talenti aggiuntivi, privilegi di livello alto, note di campagna...',
    boxTreasure: 'TESORO', phTreasure: 'Gemme, opere d\'arte, oggetti magici custoditi...',
    footerP2: 'Pagina 2 • Dettagli Personaggio & Storia',
    modeAuto: 'Auto', modeMartial: 'Plancia Classe', modeSpells: 'Incantesimi',
    lblActiveClassSub: 'CLASSE & SOTTOCLASSE ATTIVA',
    lblSpellClass: 'CLASSE / SOTTOCLASSE DA INCANTATORE',
    lblSpellAbility: 'CARATTERISTICA DA INCANTATORE',
    lblSpellDc: 'CD TIRO SALVEZZA INCANTESIMI',
    lblSpellAtk: 'BONUS DI ATTACCO INCANTESIMI',
    optWis: 'SAG', optCha: 'CAR',
    cantrips: 'TRUCCHETTI', phCantrip: 'Trucchetto...', phSpell: 'Incantesimo...',
    tabSpells: '3. Incantesimi', tabClassFallback: '3. Classe',
    footerP3: 'Pagina 3 • Plancia Dinamica di Classe & Magia',
    skills: {
      acrobatics: 'Acrobazia <small>(Des)</small>',
      animal_handling: 'Addestrare Animali <small>(Sag)</small>',
      arcana: 'Arcano <small>(Int)</small>',
      athletics: 'Atletica <small>(For)</small>',
      stealth: 'Furtività <small>(Des)</small>',
      investigation: 'Indagare <small>(Int)</small>',
      deception: 'Inganno <small>(Car)</small>',
      intimidation: 'Intimidire <small>(Car)</small>',
      performance: 'Intrattenere <small>(Car)</small>',
      insight: 'Intuizione <small>(Sag)</small>',
      medicine: 'Medicina <small>(Sag)</small>',
      nature: 'Natura <small>(Int)</small>',
      perception: 'Percezione <small>(Sag)</small>',
      persuasion: 'Persuasione <small>(Car)</small>',
      sleight_of_hand: 'Rapidità di Mano <small>(Des)</small>',
      religion: 'Religione <small>(Int)</small>',
      survival: 'Sopravvivenza <small>(Sag)</small>',
      history: 'Storia <small>(Int)</small>'
    }
  },
  en: {
    appTitle: 'D&D 5.5e Sheet',
    localSaveActive: 'Local autosave active',
    btnNewChar: '+ New',
    btnImportPdf: '⬆️ PDF',
    tabCombat: '1. Combat',
    tabBio: '2. Story & Bio',
    tabAll: 'All Pages',
    editionTag: '2024 EDITION • 5.5E',
    lblCharName: 'CHARACTER NAME',
    phCharName: 'Character Name',
    chooseClass: '— Choose Class —',
    chooseSubclass: '— Subclass (Lvl 3+) —',
    lblClassLevel: 'CLASS & LEVEL',
    lblSubclass: 'SUBCLASS',
    lblBackground: 'BACKGROUND',
    phBackground: 'e.g. Noble, Acolyte...',
    lblSpecies: 'SPECIES (RACE)',
    phSpecies: 'e.g. Human, Elf, Dwarf...',
    lblAlignment: 'ALIGNMENT',
    phAlignment: 'e.g. Chaotic Good',
    lblPlayerXp: 'PLAYER & XP',
    phPlayer: 'Player Name',
    statStr: 'STRENGTH', statDex: 'DEXTERITY', statCon: 'CONSTITUTION',
    statInt: 'INTELLIGENCE', statWis: 'WISDOM', statCha: 'CHARISMA',
    saveStr: 'Strength', saveDex: 'Dexterity', saveCon: 'Constitution',
    saveInt: 'Intelligence', saveWis: 'Wisdom', saveCha: 'Charisma',
    lblInspiration: 'HEROIC INSPIRATION',
    lblProfBonus: 'PROFICIENCY BONUS',
    boxSavingThrows: 'SAVING THROWS',
    profLegend: '● Prof.   ◉ Expertise',
    boxSkills: 'SKILLS',
    lblPassivePerception: 'PASSIVE WISDOM (PERCEPTION)',
    boxOtherProf: 'OTHER PROFICIENCIES & LANGUAGES',
    phOtherProf: 'Armor, Weapons, Tools, Languages (Common...)',
    lblAc: 'ARMOR CLASS',
    lblInitiative: 'INITIATIVE',
    lblSpeed: 'SPEED',
    lblHpMax: 'Hit Point Maximum',
    boxHpCurrent: 'CURRENT HIT POINTS',
    boxHpTemp: 'TEMPORARY HIT POINTS',
    lblTotal: 'Total',
    boxHitDice: 'HIT DICE',
    lblSuccesses: 'SUCCESSES',
    lblFailures: 'FAILURES',
    boxDeathSaves: 'DEATH SAVES',
    phSearchWeapon: '🔍 Search manual weapon (e.g. Rapier, Bow...)',
    btnAddWeapon: '+ Weapon',
    phSearchItem: '🔍 Search armor, potion, gear...',
    btnAddItem: '+ Item',
    colAtkName: 'NAME',
    colAtkBonus: 'ATK BONUS',
    colAtkDmg: 'DAMAGE / TYPE / MASTERY',
    phAttacksNotes: 'Notes on Weapon Mastery (5.5e), ammunition, or attack cantrips...',
    boxAttacks: 'ATTACKS & SPELLCASTING',
    coinCp: 'CP', coinSp: 'SP', coinEp: 'EP', coinGp: 'GP', coinPp: 'PP',
    phEquipment: 'Armor, backpack, rations, magic items...',
    boxEquipment: 'EQUIPMENT',
    boxTraits: 'PERSONALITY TRAITS', phTraits: 'Personality traits...',
    boxIdeals: 'IDEALS', phIdeals: 'Ideals...',
    boxBonds: 'BONDS', phBonds: 'Bonds...',
    boxFlaws: 'FLAWS', phFlaws: 'Flaws...',
    boxFeatures: 'FEATURES & TRAITS',
    phFeatures: 'Class, Subclass, Species features and Origin Feats (5.5e)...',
    footerP1: 'D&D 5.5e Character Sheet (2024 Rules) • Page 1',
    lblAge: 'AGE', lblHeight: 'HEIGHT', lblWeight: 'WEIGHT',
    lblEyes: 'EYES', lblSkin: 'SKIN', lblHair: 'HAIR',
    btnUploadPortrait: '🖼️ Upload Portrait',
    boxAppearance: 'APPEARANCE', phAppearance: 'Physical description, clothing, distinguishing marks...',
    boxBackstory: 'BACKSTORY', phBackstory: 'Your character’s backstory...',
    boxAllies: 'ALLIES & ORGANIZATIONS', phAllies: 'Allies, contacts, factions...',
    phOrgName: 'Organization Name', lblSymbol: 'SYMBOL',
    boxExtraFeatures: 'ADDITIONAL FEATURES & TRAITS', phExtraFeatures: 'Extra feats, high-level features, campaign notes...',
    boxTreasure: 'TREASURE', phTreasure: 'Gems, art objects, stored magic items...',
    footerP2: 'Page 2 • Character Details & Backstory',
    modeAuto: 'Auto', modeMartial: 'Class Board', modeSpells: 'Spells',
    lblActiveClassSub: 'ACTIVE CLASS & SUBCLASS',
    lblSpellClass: 'SPELLCASTING CLASS / SUBCLASS',
    lblSpellAbility: 'SPELLCASTING ABILITY',
    lblSpellDc: 'SPELL SAVE DC',
    lblSpellAtk: 'SPELL ATTACK BONUS',
    optWis: 'WIS', optCha: 'CHA',
    cantrips: 'CANTRIPS', phCantrip: 'Cantrip...', phSpell: 'Spell...',
    tabSpells: '3. Spells', tabClassFallback: '3. Class',
    footerP3: 'Page 3 • Dynamic Class Board & Magic',
    skills: {
      acrobatics: 'Acrobatics <small>(Dex)</small>',
      animal_handling: 'Animal Handling <small>(Wis)</small>',
      arcana: 'Arcana <small>(Int)</small>',
      athletics: 'Athletics <small>(Str)</small>',
      stealth: 'Stealth <small>(Dex)</small>',
      investigation: 'Investigation <small>(Int)</small>',
      deception: 'Deception <small>(Cha)</small>',
      intimidation: 'Intimidation <small>(Cha)</small>',
      performance: 'Performance <small>(Cha)</small>',
      insight: 'Insight <small>(Wis)</small>',
      medicine: 'Medicine <small>(Wis)</small>',
      nature: 'Nature <small>(Int)</small>',
      perception: 'Perception <small>(Wis)</small>',
      persuasion: 'Persuasion <small>(Cha)</small>',
      sleight_of_hand: 'Sleight of Hand <small>(Dex)</small>',
      religion: 'Religion <small>(Int)</small>',
      survival: 'Survival <small>(Wis)</small>',
      history: 'History <small>(Int)</small>'
    }
  }
};

// 12 Classi e 48 Sottoclassi ufficiali D&D 5.5e (Edizione 2024) con nomi IT / EN
const BASE_CLASSES_55E = {
  barbaro: {
    hd: 12, saves: ['str', 'con'], spellAbility: '', p3Mode: 'martial',
    label: { it: 'Barbaro', en: 'Barbarian' },
    subclasses: {
      berserker:       { label: { it: 'Cammino del Berserker', en: 'Path of the Berserker' } },
      cuore_selvaggio: { label: { it: 'Cammino del Cuore Selvaggio', en: 'Path of the Wild Heart' } },
      albero_mondo:    { label: { it: 'Cammino dell’Albero del Mondo', en: 'Path of the World Tree' } },
      zelota:          { label: { it: 'Cammino dello Zelota', en: 'Path of the Zealot' } }
    }
  },
  bardo: {
    hd: 8, saves: ['dex', 'cha'], spellAbility: 'cha', p3Mode: 'spells',
    label: { it: 'Bardo', en: 'Bard' },
    subclasses: {
      danza:    { label: { it: 'Collegio della Danza', en: 'College of Dance' } },
      fascino:  { label: { it: 'Collegio del Fascino', en: 'College of Glamour' } },
      sapienza: { label: { it: 'Collegio della Sapienza', en: 'College of Lore' } },
      valore:   { label: { it: 'Collegio del Valore', en: 'College of Valor' } }
    }
  },
  chierico: {
    hd: 8, saves: ['wis', 'cha'], spellAbility: 'wis', p3Mode: 'spells',
    label: { it: 'Chierico', en: 'Cleric' },
    subclasses: {
      guerra:  { label: { it: 'Dominio della Guerra', en: 'War Domain' } },
      inganno: { label: { it: 'Dominio dell’Inganno', en: 'Trickery Domain' } },
      luce:    { label: { it: 'Dominio della Luce', en: 'Light Domain' } },
      vita:    { label: { it: 'Dominio della Vita', en: 'Life Domain' } }
    }
  },
  druido: {
    hd: 8, saves: ['int', 'wis'], spellAbility: 'wis', p3Mode: 'spells',
    label: { it: 'Druido', en: 'Druid' },
    subclasses: {
      astri: { label: { it: 'Circolo degli Astri', en: 'Circle of the Stars' } },
      luna:  { label: { it: 'Circolo della Luna', en: 'Circle of the Moon' } },
      mare:  { label: { it: 'Circolo del Mare', en: 'Circle of the Sea' } },
      terra: { label: { it: 'Circolo della Terra', en: 'Circle of the Land' } }
    }
  },
  guerriero: {
    hd: 10, saves: ['str', 'con'], spellAbility: '', p3Mode: 'martial',
    label: { it: 'Guerriero', en: 'Fighter' },
    subclasses: {
      campione:           { label: { it: 'Campione', en: 'Champion' } },
      cavaliere_mistico:  { label: { it: 'Cavaliere Mistico', en: 'Eldritch Knight' }, spellAbility: 'int', p3Mode: 'spells' },
      guerriero_psionico: { label: { it: 'Guerriero Psionico', en: 'Psi Warrior' } },
      maestro_battaglia:  { label: { it: 'Maestro di Battaglia', en: 'Battle Master' } }
    }
  },
  ladro: {
    hd: 8, saves: ['dex', 'int'], spellAbility: '', p3Mode: 'martial',
    label: { it: 'Ladro', en: 'Rogue' },
    subclasses: {
      assassino:            { label: { it: 'Assassino', en: 'Assassin' } },
      furfante:             { label: { it: 'Furfante', en: 'Thief' } },
      mistificatore_arcano: { label: { it: 'Mistificatore Arcano', en: 'Arcane Trickster' }, spellAbility: 'int', p3Mode: 'spells' },
      soulknife:            { label: { it: 'Soulknife', en: 'Soulknife' } }
    }
  },
  mago: {
    hd: 6, saves: ['int', 'wis'], spellAbility: 'int', p3Mode: 'spells',
    label: { it: 'Mago', en: 'Wizard' },
    subclasses: {
      abiurazione: { label: { it: 'Abiuratore', en: 'Abjurer' } },
      divinazione: { label: { it: 'Divinatore', en: 'Diviner' } },
      evocazione:  { label: { it: 'Invocatore', en: 'Evoker' } },
      illusione:   { label: { it: 'Illusionista', en: 'Illusionist' } }
    }
  },
  monaco: {
    hd: 8, saves: ['str', 'dex'], spellAbility: '', p3Mode: 'martial',
    label: { it: 'Monaco', en: 'Monk' },
    subclasses: {
      elementi:     { label: { it: 'Guerriero degli Elementi', en: 'Warrior of the Elements' } },
      mano_aperta:  { label: { it: 'Guerriero della Mano Aperta', en: 'Warrior of the Open Hand' } },
      misericordia: { label: { it: 'Guerriero della Misericordia', en: 'Warrior of Mercy' } },
      ombra:        { label: { it: 'Guerriero dell’Ombra', en: 'Warrior of Shadow' } }
    }
  },
  paladino: {
    hd: 10, saves: ['wis', 'cha'], spellAbility: 'cha', p3Mode: 'spells',
    label: { it: 'Paladino', en: 'Paladin' },
    subclasses: {
      antichi:   { label: { it: 'Giuramento degli Antichi', en: 'Oath of the Ancients' } },
      devozione: { label: { it: 'Giuramento di Devozione', en: 'Oath of Devotion' } },
      gloria:    { label: { it: 'Giuramento di Gloria', en: 'Oath of Glory' } },
      vendetta:  { label: { it: 'Giuramento di Vendetta', en: 'Oath of Vengeance' } }
    }
  },
  ranger: {
    hd: 10, saves: ['str', 'dex'], spellAbility: 'wis', p3Mode: 'spells',
    label: { it: 'Ranger', en: 'Ranger' },
    subclasses: {
      cacciatore:          { label: { it: 'Cacciatore', en: 'Hunter' } },
      cacciatore_oscurita: { label: { it: 'Cacciatore delle Tenebre', en: 'Gloom Stalker' } },
      signore_bestie:      { label: { it: 'Signore delle Bestie', en: 'Beast Master' } },
      viandante_fatato:    { label: { it: 'Viandante Fatato', en: 'Fey Wanderer' } }
    }
  },
  stregone: {
    hd: 6, saves: ['con', 'cha'], spellAbility: 'cha', p3Mode: 'spells',
    label: { it: 'Stregone', en: 'Sorcerer' },
    subclasses: {
      draconica:       { label: { it: 'Stregoneria Draconica', en: 'Draconic Sorcery' } },
      magia_selvaggia: { label: { it: 'Magia Selvaggia', en: 'Wild Magic Sorcery' } },
      mente_aberrante: { label: { it: 'Mente Aberrante', en: 'Aberrant Sorcery' } },
      meccanica:       { label: { it: 'Anima Meccanica', en: 'Clockwork Sorcery' } }
    }
  },
  warlock: {
    hd: 8, saves: ['wis', 'cha'], spellAbility: 'cha', p3Mode: 'spells',
    label: { it: 'Warlock', en: 'Warlock' },
    subclasses: {
      archfey:       { label: { it: 'Patrono Signore Fatato', en: 'Archfey Patron' } },
      celestiale:    { label: { it: 'Patrono Celestiale', en: 'Celestial Patron' } },
      immondo:       { label: { it: 'Patrono Immondo', en: 'Fiend Patron' } },
      grande_antico: { label: { it: 'Patrono Grande Antico', en: 'Great Old One Patron' } }
    }
  }
};

function createEmptyCharData(lang = 'it', firebaseUrl = DEFAULT_FIREBASE_URL) {
  return {
    id: 'char_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    lang,
    firebaseUrl,
    updatedAt: new Date().toISOString(),
    charName: '',
    charClass: '',
    charLevel: 1,
    charSubclass: '',
    background: '',
    species: '',
    alignment: '',
    playerName: '',
    xp: 0,
    score_str: 10,
    score_dex: 10,
    score_con: 10,
    score_int: 10,
    score_wis: 10,
    score_cha: 10,
    inspiration: false,
    ac: 10,
    initiative: '+0',
    speed: '9 m',
    hpMax: 10,
    hpCurrent: 10,
    hpTemp: 0,
    hitDiceTotal: '1d8',
    hitDiceCurrent: '1',
    coin_cp: 0, coin_sp: 0, coin_ep: 0, coin_gp: 0, coin_pp: 0,
    proficiencies: {},
    spentPips: {},
    p3Override: 'auto',
    portraitBase64: ''
  };
}

let archiveState = {
  activeId: null,
  characters: {}
};

let charData = createEmptyCharData();
let rulesDatabase = null;

function getLang() {
  return charData.lang === 'en' ? 'en' : 'it';
}

function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.it[key] || key;
}

function getLocalizedLabel(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  const lang = getLang();
  return obj[lang] || obj.it || obj.en || '';
}

// =========================================================================
// INIZIALIZZAZIONE
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadArchiveFromStorage();
  loadCachedRulesDatabase();

  const langSel = document.getElementById('select-lang');
  if (langSel) langSel.value = getLang();

  buildSpellsGrid();
  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateFormFromData();
  refreshCharacterSelector();
  applyLanguage();
  bindEvents();
  recalculateAll();
  registerServiceWorker();

  // Scarica silenziosamente il compendio aggiornato da Firebase all'avvio
  fetchRulesDatabaseSilently();
});

// =========================================================================
// GESTIONE COMPENDIO MANUALE (SPECIES, BACKGROUNDS, WEAPONS, ITEMS, SPELLS)
// =========================================================================
function loadCachedRulesDatabase() {
  try {
    const cached = localStorage.getItem(RULES_CACHE_KEY);
    if (cached) {
      rulesDatabase = JSON.parse(cached);
    }
  } catch (err) {
    console.warn('Errore lettura cache regole:', err);
  }
}

async function fetchRulesDatabaseSilently() {
  const baseUrl = charData.firebaseUrl || DEFAULT_FIREBASE_URL;
  if (!baseUrl) return;
  try {
    const res = await fetch(`${baseUrl}/dnd_rules_55e.json`);
    if (!res.ok) return;
    const data = await res.json();
    if (data && typeof data === 'object') {
      rulesDatabase = data;
      localStorage.setItem(RULES_CACHE_KEY, JSON.stringify(data));
      populateDatalistsFromFirebase();
      recalculateAll();
    }
  } catch (err) {
    console.warn('Offline o errore lettura compendio Firebase:', err);
  }
}

function populateDatalistsFromFirebase() {
  if (!rulesDatabase) return;
  const lang = getLang();

  // 1. Specie
  const spList = document.getElementById('list-species');
  if (spList && rulesDatabase.species) {
    spList.innerHTML = Object.values(rulesDatabase.species)
      .map(s => `<option value="${getLocalizedLabel(s.name)}">`).join('');
  }

  // 2. Background
  const bgList = document.getElementById('list-backgrounds');
  if (bgList && rulesDatabase.backgrounds) {
    bgList.innerHTML = Object.values(rulesDatabase.backgrounds)
      .map(b => `<option value="${getLocalizedLabel(b.name)}">`).join('');
  }

  // 3. Armi
  const wpList = document.getElementById('list-weapons');
  if (wpList && rulesDatabase.weapons) {
    wpList.innerHTML = Object.values(rulesDatabase.weapons)
      .map(w => {
        const wName = getLocalizedLabel(w.name);
        const dmgType = getLocalizedLabel(w.dmgType);
        const label = `${wName} (${w.dice} ${dmgType} • ${w.mastery || ''})`;
        return `<option value="${wName}" label="${label}">`;
      }).join('');
  }

  // 4. Oggetti, Armature, Scudi e Pozioni
  const itList = document.getElementById('list-items');
  if (itList && rulesDatabase.items) {
    itList.innerHTML = Object.values(rulesDatabase.items)
      .map(it => {
        const iName = getLocalizedLabel(it.name);
        const iNote = getLocalizedLabel(it.note);
        return `<option value="${iName}" label="${iName} — ${iNote}">`;
      }).join('');
  }

  // 5. Incantesimi (per ciascun livello 0..9)
  if (rulesDatabase.spells) {
    for (let lvl = 0; lvl <= 9; lvl++) {
      const dl = document.getElementById(`list-spells-${lvl}`);
      const lvlSpells = rulesDatabase.spells[String(lvl)];
      if (dl && lvlSpells) {
        dl.innerHTML = Object.values(lvlSpells)
          .map(sp => {
            const spName = getLocalizedLabel(sp.name);
            return `<option value="${spName}" label="${spName} (${sp.school || ''}) — ${sp.desc || ''}">`;
          }).join('');
      }
    }
  }
}

function findWeaponByQuery(query) {
  if (!rulesDatabase || !rulesDatabase.weapons || !query) return null;
  const q = query.trim().toLowerCase();
  return Object.values(rulesDatabase.weapons).find(w => {
    const itName = (w.name?.it || '').toLowerCase();
    const enName = (w.name?.en || '').toLowerCase();
    return q === itName || q === enName || q.startsWith(itName + ' ') || q.startsWith(enName + ' ');
  }) || null;
}

function buildWeaponAttackStats(weapon) {
  const lang = getLang();
  const lvl = Math.max(1, Math.min(20, parseInt(charData.charLevel || 1, 10)));
  const prof = getProficiencyBonus(lvl);
  const strMod = getMod(charData.score_str || 10);
  const dexMod = getMod(charData.score_dex || 10);

  let abilityMod = strMod;
  if (weapon.ranged) {
    abilityMod = dexMod;
  } else if (weapon.finesse) {
    abilityMod = Math.max(strMod, dexMod);
  }

  const atkBonus = formatBonus(abilityMod + prof);
  const dmgModStr = abilityMod === 0 ? '' : (abilityMod > 0 ? `+${abilityMod}` : `${abilityMod}`);
  const dmgType = getLocalizedLabel(weapon.dmgType);
  const masteryTag = weapon.mastery ? ` (${weapon.mastery})` : '';

  return {
    name: getLocalizedLabel(weapon.name),
    bonus: atkBonus,
    dmg: `${weapon.dice}${dmgModStr} ${dmgType}${masteryTag}`
  };
}

function addWeaponFromSearch() {
  const input = document.getElementById('search-weapon');
  if (!input || !input.value.trim()) return;

  const rawQuery = input.value.trim();
  const weapon = findWeaponByQuery(rawQuery);

  let rowIdx = [1, 2, 3, 4].find(n => !(charData[`atk_name_${n}`] || '').trim());
  if (!rowIdx) rowIdx = 4;

  if (weapon) {
    const stats = buildWeaponAttackStats(weapon);
    charData[`atk_name_${rowIdx}`] = stats.name;
    charData[`atk_bonus_${rowIdx}`] = stats.bonus;
    charData[`atk_dmg_${rowIdx}`] = stats.dmg;
  } else {
    // Supporto immediato anche se l'utente scrive un'arma custom nella barra
    charData[`atk_name_${rowIdx}`] = rawQuery;
  }

  input.value = '';
  populateFormFromData();
  saveToLocalStorage();
}

function findItemByQuery(query) {
  if (!rulesDatabase || !rulesDatabase.items || !query) return null;
  const q = query.trim().toLowerCase();
  return Object.values(rulesDatabase.items).find(it => {
    const itName = (it.name?.it || '').toLowerCase();
    const enName = (it.name?.en || '').toLowerCase();
    return q === itName || q === enName || q.startsWith(itName + ' ') || q.startsWith(enName + ' ');
  }) || null;
}

function addItemFromSearch() {
  const input = document.getElementById('search-item');
  if (!input || !input.value.trim()) return;

  const lang = getLang();
  const rawQuery = input.value.trim();
  const item = findItemByQuery(rawQuery);

  let entryLine = rawQuery;
  if (item) {
    const iName = getLocalizedLabel(item.name);
    const iNote = getLocalizedLabel(item.note);
    entryLine = iNote ? `• ${iName} (${iNote})` : `• ${iName}`;

    // Se è un'armatura o uno scudo, propone l'aggiornamento automatico della CA
    const dexMod = getMod(charData.score_dex || 10);
    if (item.cat === 'armor' && typeof item.acBase === 'number') {
      const dexContrib = item.dexCap === null ? dexMod : Math.min(dexMod, item.dexCap);
      const newAc = item.acBase + dexContrib;
      const askMsg = lang === 'en'
        ? `Equip "${iName}" and update Armor Class (AC) to ${newAc}?`
        : `Vuoi equipaggiare "${iName}" e aggiornare la Classe Armatura (CA) a ${newAc}?`;
      if (confirm(askMsg)) {
        charData.ac = newAc;
      }
    } else if (item.cat === 'shield' && typeof item.acBonus === 'number') {
      const currentAc = parseInt(charData.ac || 10, 10);
      const newAc = currentAc + item.acBonus;
      const askMsg = lang === 'en'
        ? `Equip "${iName}" (+${item.acBonus} AC) and update AC to ${newAc}?`
        : `Vuoi equipaggiare "${iName}" (+${item.acBonus} CA) e aggiornare la CA a ${newAc}?`;
      if (confirm(askMsg)) {
        charData.ac = newAc;
      }
    }
  } else {
    entryLine = `• ${rawQuery}`;
  }

  const currentGear = (charData.equipment || '').trim();
  charData.equipment = currentGear ? `${currentGear}\n${entryLine}` : entryLine;

  input.value = '';
  populateFormFromData();
  saveToLocalStorage();
}

function handleSpeciesAutoFill(speciesText) {
  if (!rulesDatabase || !rulesDatabase.species || !speciesText) return;
  const q = speciesText.trim().toLowerCase();
  const found = Object.values(rulesDatabase.species).find(s =>
    (s.name?.it || '').toLowerCase() === q || (s.name?.en || '').toLowerCase() === q
  );
  if (!found) return;

  if (found.speed) {
    charData.speed = found.speed;
    const speedEl = document.getElementById('input-speed');
    if (speedEl) speedEl.value = found.speed;
  }

  const traitText = getLocalizedLabel(found.traits);
  const spName = getLocalizedLabel(found.name);
  const currentFeats = charData.featuresTraits || '';
  if (traitText && !currentFeats.includes(spName)) {
    const header = `[${spName}] ${traitText}`;
    charData.featuresTraits = currentFeats.trim() ? `${header}\n\n${currentFeats}` : header;
    const featEl = document.getElementById('textarea-features');
    if (featEl) featEl.value = charData.featuresTraits;
  }
}

function handleBackgroundAutoFill(bgText) {
  if (!rulesDatabase || !rulesDatabase.backgrounds || !bgText) return;
  const q = bgText.trim().toLowerCase();
  const found = Object.values(rulesDatabase.backgrounds).find(b =>
    (b.name?.it || '').toLowerCase() === q || (b.name?.en || '').toLowerCase() === q
  );
  if (!found) return;

  if (Array.isArray(found.skills)) {
    found.skills.forEach(sk => {
      const key = `skill_${sk}`;
      if (!charData.proficiencies[key]) {
        charData.proficiencies[key] = 1;
        const dot = document.querySelector(`.prof-dot[data-prof-field="${key}"]`);
        if (dot) dot.dataset.state = '1';
      }
    });
  }

  const bgName = getLocalizedLabel(found.name);
  const currentFeats = charData.featuresTraits || '';
  if (found.feat && !currentFeats.includes(bgName)) {
    const line = `[Background: ${bgName}] Talento / Feat: ${found.feat}`;
    charData.featuresTraits = currentFeats.trim() ? `${currentFeats}\n${line}` : line;
    const featEl = document.getElementById('textarea-features');
    if (featEl) featEl.value = charData.featuresTraits;
  }
}

// =========================================================================
// GESTIONE ARCHIVIO MULTI-PERSONAGGIO
// =========================================================================
function loadArchiveFromStorage() {
  try {
    const rawArchive = localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (rawArchive) {
      const parsed = JSON.parse(rawArchive);
      if (parsed && parsed.characters && Object.keys(parsed.characters).length > 0) {
        archiveState = parsed;
        const activeId = archiveState.activeId && archiveState.characters[archiveState.activeId]
          ? archiveState.activeId
          : Object.keys(archiveState.characters)[0];
        archiveState.activeId = activeId;
        const loaded = archiveState.characters[activeId];
        charData = {
          ...createEmptyCharData(loaded.lang || 'it', loaded.firebaseUrl || DEFAULT_FIREBASE_URL),
          ...loaded,
          firebaseUrl: loaded.firebaseUrl || DEFAULT_FIREBASE_URL,
          proficiencies: loaded.proficiencies || {},
          spentPips: loaded.spentPips || {}
        };
        return;
      }
    }

    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      const migrated = {
        ...createEmptyCharData(legacyParsed.lang || 'it', legacyParsed.firebaseUrl || DEFAULT_FIREBASE_URL),
        ...legacyParsed,
        firebaseUrl: legacyParsed.firebaseUrl || DEFAULT_FIREBASE_URL,
        proficiencies: legacyParsed.proficiencies || {},
        spentPips: legacyParsed.spentPips || {}
      };
      archiveState.activeId = migrated.id;
      archiveState.characters[migrated.id] = migrated;
      charData = migrated;
      saveArchiveToStorage();
      return;
    }

    charData = createEmptyCharData('it', DEFAULT_FIREBASE_URL);
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = charData;
    saveArchiveToStorage();
  } catch (err) {
    console.warn('Errore caricamento archivio personaggi:', err);
  }
}

function saveArchiveToStorage() {
  try {
    if (!charData.id) {
      charData.id = 'char_' + Date.now();
    }
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = { ...charData };
    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));
  } catch (err) {
    console.warn('Errore salvataggio archivio personaggi:', err);
  }
}

function refreshCharacterSelector() {
  const selector = document.getElementById('select-character');
  if (!selector) return;
  const lang = getLang();
  selector.innerHTML = '';

  Object.values(archiveState.characters).forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    const name = (c.charName && c.charName.trim()) ? c.charName.trim() : (lang === 'en' ? 'Unnamed Hero' : 'Personaggio Senza Nome');
    const clsObj = BASE_CLASSES_55E[c.charClass];
    const clsLabel = clsObj ? ` • ${clsObj.label[lang]}` : '';
    const lvl = c.charLevel || 1;
    opt.textContent = `${name} (Lv.${lvl}${clsLabel})`;
    if (c.id === charData.id) opt.selected = true;
    selector.appendChild(opt);
  });
}

function switchCharacter(targetId) {
  if (!targetId || !archiveState.characters[targetId]) return;
  saveArchiveToStorage();

  const target = archiveState.characters[targetId];
  charData = {
    ...createEmptyCharData(target.lang || getLang(), target.firebaseUrl || charData.firebaseUrl || DEFAULT_FIREBASE_URL),
    ...target,
    proficiencies: target.proficiencies || {},
    spentPips: target.spentPips || {}
  };
  archiveState.activeId = charData.id;
  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));

  const langSel = document.getElementById('select-lang');
  if (langSel) langSel.value = getLang();

  buildSpellsGrid();
  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateFormFromData();
  applyLanguage();
  recalculateAll();
  refreshCharacterSelector();
}

function createNewCharacter() {
  saveArchiveToStorage();
  const newChar = createEmptyCharData(getLang(), charData.firebaseUrl || DEFAULT_FIREBASE_URL);
  charData = newChar;
  archiveState.activeId = newChar.id;
  archiveState.characters[newChar.id] = newChar;
  saveArchiveToStorage();

  buildSpellsGrid();
  populateClassDropdown('');
  populateSubclassDropdown('', '');
  populateFormFromData();
  applyLanguage();
  recalculateAll();
  refreshCharacterSelector();
  scheduleCloudAutoSync();
}

function deleteCurrentCharacter() {
  const lang = getLang();
  const name = charData.charName || (lang === 'en' ? 'this character' : 'questo personaggio');

  const msg = lang === 'en'
    ? `Delete "${name}" permanently?`
    : `Vuoi eliminare definitivamente "${name}"?`;
  if (!confirm(msg)) return;

  const deletedId = charData.id;
  delete archiveState.characters[deletedId];
  deleteCharacterFromCloud(deletedId);

  const remainingIds = Object.keys(archiveState.characters);
  if (remainingIds.length > 0) {
    const nextId = remainingIds[0];
    const nextChar = archiveState.characters[nextId];
    charData = {
      ...createEmptyCharData(nextChar.lang || lang, nextChar.firebaseUrl || DEFAULT_FIREBASE_URL),
      ...nextChar,
      proficiencies: nextChar.proficiencies || {},
      spentPips: nextChar.spentPips || {}
    };
    archiveState.activeId = nextId;
  } else {
    charData = createEmptyCharData(lang, charData.firebaseUrl || DEFAULT_FIREBASE_URL);
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = charData;
  }

  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));
  buildSpellsGrid();
  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateFormFromData();
  applyLanguage();
  recalculateAll();
  refreshCharacterSelector();
}

// =========================================================================
// APPLICAZIONE LINGUA (IT / EN)
// =========================================================================
function applyLanguage() {
  const lang = getLang();
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (I18N[lang][key]) el.placeholder = I18N[lang][key];
  });

  document.querySelectorAll('[data-i18n-skill]').forEach(el => {
    const sk = el.dataset.i18nSkill;
    if (I18N[lang].skills[sk]) el.innerHTML = I18N[lang].skills[sk];
  });

  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateDatalistsFromFirebase();
  refreshCharacterSelector();
}

function populateClassDropdown(selectedClass = '') {
  const clsSelect = document.getElementById('select-class');
  if (!clsSelect) return;
  const lang = getLang();

  clsSelect.innerHTML = `<option value="">${t('chooseClass')}</option>`;
  Object.entries(BASE_CLASSES_55E).forEach(([key, obj]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = obj.label[lang];
    if (key === selectedClass) opt.selected = true;
    clsSelect.appendChild(opt);
  });
}

function populateSubclassDropdown(classKey, selectedSub = '') {
  const subSelect = document.getElementById('select-subclass');
  if (!subSelect) return;
  const lang = getLang();

  const info = BASE_CLASSES_55E[classKey];
  subSelect.innerHTML = `<option value="">${t('chooseSubclass')}</option>`;

  if (!info || !info.subclasses) return;

  Object.entries(info.subclasses).forEach(([subKey, subObj]) => {
    const opt = document.createElement('option');
    opt.value = subKey;
    opt.textContent = subObj.label[lang];
    if (subKey === selectedSub) opt.selected = true;
    subSelect.appendChild(opt);
  });
}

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

      // Datalist dedicata per gli incantesimi di questo livello
      const dl = document.createElement('datalist');
      dl.id = `list-spells-${lvl}`;
      card.appendChild(dl);

      const header = document.createElement('div');
      header.className = 'spell-level-header';

      if (lvl === 0) {
        header.innerHTML = `
          <span class="lvl-badge">0</span>
          <span style="font-size:0.75rem;font-weight:800;letter-spacing:0.5px;">${t('cantrips')}</span>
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
          <input type="text" data-field="spell_name_${lvl}_${i}" list="list-spells-${lvl}" placeholder="${lvl === 0 ? t('phCantrip') : t('phSpell')}">
        `;
        card.appendChild(line);
      }

      colEl.appendChild(card);
    });

    grid.appendChild(colEl);
  });

  grid.querySelectorAll('[data-field]').forEach(el => {
    const eventType = el.type === 'checkbox' ? 'change' : 'input';
    el.addEventListener(eventType, (e) => {
      const field = e.target.dataset.field;
      charData[field] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      saveToLocalStorage();
    });
  });

  populateDatalistsFromFirebase();
}

// =========================================================================
// COSTRUZIONE DINAMICA PAGINA 3 (PLANCIA CLASSE & SOTTOCLASSE)
// =========================================================================
function renderDynamicPage3(classKey, subKey, level, profBonus, mods) {
  const lang = getLang();
  const isEn = lang === 'en';
  const info = BASE_CLASSES_55E[classKey];
  const subInfo = (info && info.subclasses && info.subclasses[subKey]) ? info.subclasses[subKey] : null;

  const defaultMode = (subInfo && subInfo.p3Mode) ? subInfo.p3Mode : (info ? info.p3Mode : 'spells');
  const mode = charData.p3Override === 'auto' ? defaultMode : charData.p3Override;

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
    if (tabBtn) tabBtn.textContent = t('tabSpells');
    if (modeLabel) {
      modeLabel.textContent = subInfo
        ? `${isEn ? 'Spellbook & Slots' : 'Grimorio & Slot'} • ${info.label[lang]} (${subInfo.label[lang]})`
        : (isEn ? 'Spellbook & Spell Slots View' : 'Vista Grimorio & Slot Incantesimo');
    }
    return;
  }

  if (martialView) martialView.hidden = false;
  if (spellsView) spellsView.hidden = true;
  if (tabBtn) tabBtn.textContent = info ? `3. ${info.label[lang]}` : t('tabClassFallback');

  const fullTitle = info
    ? (subInfo ? `${info.label[lang]} — ${subInfo.label[lang]} (Lvl. ${level})` : `${info.label[lang]} (Lvl. ${level})`)
    : (isEn ? 'Class Board' : 'Plancia di Classe');

  if (modeLabel) modeLabel.textContent = `${isEn ? 'Dynamic Board' : 'Plancia Dinamica'} • ${fullTitle}`;
  const subDisplay = document.getElementById('p3-subclass-display');
  if (subDisplay) subDisplay.value = fullTitle;

  const kpiBar = document.getElementById('martial-kpi-bar');
  const grid = document.getElementById('martial-panels-grid');
  if (!kpiBar || !grid) return;

  if (classKey === 'ladro') {
    const sneakDice = `${Math.ceil(level / 2)}d6`;
    const cunningDc = 8 + profBonus + mods.dex;
    const isSoulknife = subKey === 'soulknife' && level >= 3;
    const isAssassin = subKey === 'assassino' && level >= 3;

    const psiDiceCount = level >= 17 ? 12 : level >= 11 ? 10 : level >= 5 ? 8 : 6;
    const psiDieSize = level >= 17 ? 'd12' : level >= 11 ? 'd10' : level >= 5 ? 'd8' : 'd6';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${sneakDice}</div><label>${isEn ? 'SNEAK ATTACK' : 'ATTACCO FURTIVO'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${cunningDc}</div><label>${isEn ? 'CUNNING STRIKE DC (DEX)' : 'CD COLPO SCALTRO (DES)'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${isSoulknife ? psiDiceCount + psiDieSize : (subInfo ? subInfo.label[lang].split(' ')[0] : '—')}</div><label>${isSoulknife ? (isEn ? 'PSIONIC ENERGY' : 'ENERGIA PSIONICA') : (isEn ? 'SPECIALIZATION' : 'SPECIALIZZAZIONE')}</label></div>
    `;

    let leftPanelHtml = '';
    if (isSoulknife) {
      leftPanelHtml = `
        <p style="font-size:0.76rem;color:var(--ink-muted);text-align:center;">${isEn ? `Psionic Energy Dice (${psiDieSize}) • Short Rest: +1 die` : `Dadi Energia Psionica (${psiDieSize}) • Riposo Breve: +1 dado`}</p>
        <div class="resource-pips-row">${buildPipsHtml('rogue_psi', psiDiceCount, psiDieSize)}</div>
        <ul class="maneuver-list" style="margin-bottom:8px;">
          <li><strong>${isEn ? 'Psychic Blades:' : 'Lame Psichiche:'}</strong> ${isEn ? '1d6 Psychic (60 ft) + Bonus Action 1d4 Psychic.' : '1d6 Psichico (18 m) + Azione Bonus 1d4 Psichico.'}</li>
          <li><strong>${isEn ? 'Psi-Bolstered Knack:' : 'Abilità Potenziata:'}</strong> ${isEn ? 'Add 1 Psionic die to a failed skill check (expended only if it succeeds).' : 'Aggiungi 1 dado psionico a una prova fallita (speso solo se riesce).'}</li>
          <li><strong>${isEn ? 'Psychic Whispers:' : 'Sussurri Psichici:'}</strong> ${isEn ? `Telepathy up to ${profBonus} creatures for hours = die roll.` : `Telepatia fino a ${profBonus} creature per ore = risultato dado.`}</li>
          ${level >= 9 ? `<li><strong>${isEn ? 'Soul Blades:' : 'Lame Guidate & Teletrasporto:'}</strong> ${isEn ? 'Add die to missed attack roll or teleport up to 10 × roll ft.' : 'Aggiungi dado al tiro per colpire o teletrasportati fino a 3 × dado metri.'}</li>` : ''}
        </ul>
        <textarea style="min-height:110px;" data-field="classResourceNotes" placeholder="${isEn ? 'Additional Soulknife notes...' : 'Note aggiuntive Soulknife...'}">${charData.classResourceNotes || ''}</textarea>
      `;
    } else if (isAssassin) {
      leftPanelHtml = `
        <ul class="maneuver-list" style="margin-bottom:8px;">
          <li><strong>${isEn ? 'Assassinate:' : 'Assassinare:'}</strong> ${isEn ? `Advantage on Initiative and attacks vs creatures that haven't acted in round 1 (+${level} extra damage on first Sneak Attack).` : `Vantaggio all'Iniziativa e agli attacchi contro chi non ha ancora agito nel 1° turno (+${level} danni extra al primo Furtivo).`}</li>
          <li><strong>${isEn ? 'Assassin’s Tools:' : 'Strumenti dell’Assassino:'}</strong> ${isEn ? 'Proficiency with Disguise Kit and Poisoner’s Kit.' : 'Competenza nel Kit da Camuffamento e Kit da Avvelenatore.'}</li>
          ${level >= 9 ? `<li><strong>${isEn ? 'Infiltrating Weapons:' : 'Armi Infiltranti:'}</strong> ${isEn ? 'Cunning Strike Poison ignores Poison resistance and deals +2d6 extra damage.' : 'Colpo Scaltro Veleno ignora la resistenza al veleno e infligge +2d6 danni extra.'}</li>` : ''}
        </ul>
        <textarea style="min-height:140px;" data-field="classResourceNotes" placeholder="${isEn ? 'Cover identities, poisons and targets...' : 'Identità false, veleni preparati e bersagli...'}">${charData.classResourceNotes || ''}</textarea>
      `;
    } else {
      leftPanelHtml = `
        <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="${isEn ? 'Subclass features, Uncanny Dodge, Evasion, Stroke of Luck...' : 'Privilegi di Sottoclasse, Schivata Prodigiosa, Elusione, Colpo di Fortuna...'}">${charData.classResourceNotes || ''}</textarea>
      `;
    }

    grid.innerHTML = `
      <div class="box-panel">
        <div>${leftPanelHtml}</div>
        <div class="box-footer-title">${isEn ? 'SUBCLASS RESOURCES & FEATURES' : 'RISORSE & PRIVILEGI SOTTOCLASSE'}</div>
      </div>

      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>${isEn ? 'Cunning Action (Bonus Action):' : 'Azione Scaltra (Azione Bonus):'}</strong> ${isEn ? 'Dash, Disengage, or Hide.' : 'Scatto, Disimpegno o Nascondersi.'}</li>
          <li><strong>${isEn ? 'Steady Aim (Bonus Action):' : 'Mira Stabile (Azione Bonus):'}</strong> ${isEn ? 'Advantage on next attack roll if you don’t move.' : 'Vantaggio al prossimo tiro per colpire se non ti muovi.'}</li>
          <li><strong>${isEn ? 'Poison (-1d6 Sneak):' : 'Veleno (-1d6 Furtivo):'}</strong> ${isEn ? 'Con save or Poisoned for 1 min.' : 'TS Costituzione o Avvelenato per 1 min.'}</li>
          <li><strong>${isEn ? 'Trip (-1d6 Sneak):' : 'Sbilanciare (-1d6 Furtivo):'}</strong> ${isEn ? 'Dex save or Prone (Large or smaller).' : 'TS Destrezza o Prono (creature Grandi o inferiori).'}</li>
          <li><strong>${isEn ? 'Withdraw (-1d6 Sneak):' : 'Ritirata (-1d6 Furtivo):'}</strong> ${isEn ? 'Move up to half speed without provoking Opportunity Attacks.' : 'Muoviti fino a metà velocità senza provocare attacchi d\'opportunità.'}</li>
          ${level >= 14 ? `<li><strong>${isEn ? 'Devious Strikes (Lvl 14+):' : 'Colpi Implacabili (Liv. 14+):'}</strong> ${isEn ? 'Use up to two Cunning Strike effects on the same attack.' : 'Usa fino a due effetti di Colpo Scaltro sullo stesso attacco.'}</li>` : ''}
        </ul>
        <div class="box-footer-title">${isEn ? 'CUNNING ACTION & CUNNING STRIKE (5.5E)' : 'AZIONE SCALTRA & COLPO SCALTRO (5.5E)'}</div>
      </div>

      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="${isEn ? 'Thieves’ Tools, active Weapon Masteries (Vex, Nick) and tactical notes...' : 'Strumenti da Scasso, Maestrie nelle Armi attive (Vex, Nick) e appunti tattici...'}">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">${isEn ? 'WEAPON MASTERIES, TOOLS & NOTES' : 'MAESTRIE ARMI, STRUMENTI & NOTE'}</div>
      </div>
    `;
  } else if (classKey === 'guerriero') {
    const secondWindUses = level >= 10 ? 4 : level >= 4 ? 3 : 2;
    const actionSurgeUses = level >= 17 ? 2 : 1;
    const maneuverDc = 8 + profBonus + Math.max(mods.str, mods.dex);
    const isBattleMaster = subKey === 'maestro_battaglia' && level >= 3;
    const supDiceCount = level >= 15 ? 6 : level >= 7 ? 5 : 4;
    const supDieSize = level >= 18 ? 'd12' : level >= 10 ? 'd10' : 'd8';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">1d10+${level}</div><label>${isEn ? 'SECOND WIND' : 'RECUPERARE ENERGIE'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${maneuverDc}</div><label>${isEn ? 'MANEUVER / MASTERY DC' : 'CD MANOVRE / MAESTRIE'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${isBattleMaster ? supDiceCount + supDieSize : (level >= 20 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1)}</div><label>${isBattleMaster ? (isEn ? 'SUPERIORITY DICE' : 'DADI SUPERIORITÀ') : (isEn ? 'ATTACKS PER ACTION' : 'ATTACCHI PER AZIONE')}</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">${isEn ? 'Second Wind Uses' : 'Recuperare Energie (Second Wind)'}</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_sw', secondWindUses, 'SW')}</div>
          <strong style="font-size:0.72rem;">${isEn ? 'Action Surge & Indomitable' : 'Azione Impetuosa & Indomito'}</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_as', actionSurgeUses + (level >= 9 ? 1 : 0), '⚡')}</div>
          ${isBattleMaster ? `<strong style="font-size:0.72rem;">${isEn ? `Superiority Dice (${supDieSize})` : `Dadi Superiorità (${supDieSize})`}</strong><div class="resource-pips-row">${buildPipsHtml('ftr_sup', supDiceCount, supDieSize)}</div>` : ''}
          <textarea style="min-height:140px;" data-field="classResourceNotes" placeholder="${isEn ? 'Known maneuvers or subclass features...' : 'Manovre conosciute o privilegi di sottoclasse...'}">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">${isEn ? 'FIGHTER RESOURCES' : 'RISORSE DEL GUERRIERO'}</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="${isEn ? 'Weapon Masteries (5.5e) and Tactical Master...' : 'Maestrie nelle Armi (Weapon Mastery 5.5e) e Padronanza Tattica...'}">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">${isEn ? 'WEAPON MASTERIES (5.5E)' : 'MAESTRIE NELLE ARMI (5.5E)'}</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classTacticsNotes" placeholder="${isEn ? 'Fighting Style, martial feats and combos...' : 'Stile di Combattimento, talenti marziali e combo...'}">${charData.classTacticsNotes || ''}</textarea>
        <div class="box-footer-title">${isEn ? 'FIGHTING STYLE & NOTES' : 'STILE DI COMBATTIMENTO & NOTE'}</div>
      </div>
    `;
  } else if (classKey === 'barbaro') {
    const rages = level >= 17 ? 6 : level >= 12 ? 5 : level >= 6 ? 4 : level >= 3 ? 3 : 2;
    const rageDmg = level >= 16 ? '+4' : level >= 9 ? '+3' : '+2';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${rages}</div><label>${isEn ? 'RAGE USES' : 'USI DI IRA'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${rageDmg}</div><label>${isEn ? 'RAGE DAMAGE' : 'DANNI EXTRA IRA'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${8 + profBonus + mods.str}</div><label>${isEn ? 'BRUTAL STRIKE DC' : 'CD COLPO BRUTALE'}</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">${isEn ? 'Daily Rages Counter' : 'Contatore Ire Giornaliere'}</strong>
          <div class="resource-pips-row">${buildPipsHtml('brb_rage', rages, '🔥')}</div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="${isEn ? 'Primal Path features and active resistances...' : 'Privilegi del Cammino Primordiale e resistenze attive...'}">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">${isEn ? 'RAGE & PRIMAL PATH' : 'IRA & CAMMINO PRIMORDIALE'}</div>
      </div>
      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>${isEn ? 'Rage (Bonus Action):' : 'Ira (Azione Bonus):'}</strong> ${isEn ? 'Resistance to Bludgeoning, Piercing, Slashing; Advantage on Str checks/saves.' : 'Resistenza ai danni Contundenti, Perforanti e Taglienti; vantaggio prove/TS Forza.'}</li>
          <li><strong>${isEn ? 'Reckless Attack:' : 'Attacco Irruento:'}</strong> ${isEn ? 'Advantage on Str attacks, enemies have Advantage against you.' : 'Vantaggio agli attacchi su Forza, ma i nemici hanno vantaggio contro di te.'}</li>
          <li><strong>${isEn ? 'Brutal Strike (Lvl 9+):' : 'Colpo Brutale (Liv. 9+):'}</strong> ${isEn ? 'Forgo Advantage for +1d10 damage and push/hamstring effects.' : 'Rinuncia al vantaggio per +1d10 danni ed effetti di spinta/rallentamento.'}</li>
        </ul>
        <div class="box-footer-title">${isEn ? 'BARBARIAN MANEUVERS (5.5E)' : 'MANOVRE DEL BARBARO (5.5E)'}</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="${isEn ? 'Weapon Masteries and combat notes...' : 'Maestrie nelle Armi e note di combattimento...'}">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">${isEn ? 'WEAPON MASTERIES & NOTES' : 'MAESTRIE ARMI & NOTE'}</div>
      </div>
    `;
  } else {
    const focusPts = level >= 2 ? level : 0;
    const maDie = level >= 17 ? '1d12' : level >= 11 ? '1d10' : level >= 5 ? '1d8' : '1d6';
    const focusDc = 8 + profBonus + mods.wis;

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${focusPts}</div><label>${isEn ? 'FOCUS POINTS' : 'PUNTI CONCENTRAZIONE'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${maDie}</div><label>${isEn ? 'MARTIAL ARTS DIE' : 'DADO ARTI MARZIALI'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${focusDc}</div><label>${isEn ? 'FOCUS SAVE DC (WIS)' : 'CD CONCENTRAZIONE (SAG)'}</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">${isEn ? 'Focus Points' : 'Punti Concentrazione (Focus)'}</strong>
          <div class="resource-pips-row">${buildPipsHtml('mnk_focus', Math.max(focusPts, 2), '☯')}</div>
          <textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="${isEn ? 'Monastic Subclass features...' : 'Privilegi della Sottoclasse Monastica...'}">${charData.classResourceNotes || ''}</textarea>
        </div>
        <div class="box-footer-title">${isEn ? 'FOCUS & SUBCLASS' : 'CONCENTRAZIONE & SOTTOCLASSE'}</div>
      </div>
      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>${isEn ? 'Flurry of Blows (1 Focus):' : 'Raffica di Colpi (1 Punto):'}</strong> ${isEn ? 'Two unarmed strikes as Bonus Action (3 at lvl 10).' : 'Due attacchi senz\'armi con Azione Bonus (3 dal liv. 10).'}</li>
          <li><strong>${isEn ? 'Patient Defense (Bonus Action):' : 'Difesa Paziente (Azione Bonus):'}</strong> ${isEn ? 'Free Disengage; 1 Focus to add Dodge.' : 'Disimpegno gratis; 1 Punto per aggiungere Schivata.'}</li>
          <li><strong>${isEn ? 'Step of the Wind (Bonus Action):' : 'Passo del Vento (Azione Bonus):'}</strong> ${isEn ? 'Free Dash; 1 Focus for Disengage + Dash and doubled jump.' : 'Scatto gratis; 1 Punto per Disimpegno + Scatto e salto raddoppiato.'}</li>
          <li><strong>${isEn ? 'Deflect Attacks (Reaction):' : 'Deviare Attacchi (Reazione):'}</strong> ${isEn ? 'Reduce damage by 1d10 + Dex mod + Monk level.' : 'Riduci i danni subiti di 1d10 + mod Des + livello Monaco.'}</li>
        </ul>
        <div class="box-footer-title">${isEn ? 'MONK DISCIPLINE (5.5E)' : 'DISCIPLINA DEL MONACO (5.5E)'}</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="${isEn ? 'Monk Weapon Masteries and tactical notes...' : 'Maestrie nelle Armi da Monaco e note...'}">${charData.classExtraNotes || ''}</textarea>
        <div class="box-footer-title">${isEn ? 'TACTICAL NOTES' : 'NOTE TATTICHE'}</div>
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

  // Multi-Personaggio
  document.getElementById('select-character')?.addEventListener('change', (e) => {
    switchCharacter(e.target.value);
  });
  document.getElementById('btn-new-char')?.addEventListener('click', createNewCharacter);
  document.getElementById('btn-delete-char')?.addEventListener('click', deleteCurrentCharacter);

  // Ricerca rapida Armi e Oggetti dal manuale
  document.getElementById('btn-add-weapon')?.addEventListener('click', addWeaponFromSearch);
  document.getElementById('search-weapon')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addWeaponFromSearch();
    }
  });

  document.getElementById('btn-add-item')?.addEventListener('click', addItemFromSearch);
  document.getElementById('search-item')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addItemFromSearch();
    }
  });

  // Se l'utente sceglie un'arma direttamente dal tendina nelle righe d'attacco, compila bonus e danni
  [1, 2, 3, 4].forEach(n => {
    const atkInput = document.querySelector(`[data-field="atk_name_${n}"]`);
    if (atkInput) {
      atkInput.addEventListener('change', (e) => {
        const w = findWeaponByQuery(e.target.value);
        if (w) {
          const stats = buildWeaponAttackStats(w);
          charData[`atk_name_${n}`] = stats.name;
          charData[`atk_bonus_${n}`] = stats.bonus;
          charData[`atk_dmg_${n}`] = stats.dmg;
          populateFormFromData();
          saveToLocalStorage();
        }
      });
    }
  });

  // Autocompilazione Specie & Background
  document.getElementById('input-species')?.addEventListener('change', (e) => {
    handleSpeciesAutoFill(e.target.value);
    saveAndRecalc();
  });
  document.getElementById('input-background')?.addEventListener('change', (e) => {
    handleBackgroundAutoFill(e.target.value);
    saveAndRecalc();
  });

  // Cambio lingua IT / EN
  const langSelect = document.getElementById('select-lang');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      charData.lang = e.target.value;
      buildSpellsGrid();
      populateFormFromData();
      applyLanguage();
      saveAndRecalc();
    });
  }

  document.querySelectorAll('.mini-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      charData.p3Override = btn.dataset.p3Mode;
      saveAndRecalc();
    });
  });

  const classSelect = document.getElementById('select-class');
  if (classSelect) {
    classSelect.addEventListener('change', (e) => {
      const newClass = e.target.value;
      charData.charClass = newClass;
      charData.charSubclass = '';
      populateSubclassDropdown(newClass, '');
      applyClassDefaults(newClass, '');
      saveAndRecalc();
    });
  }

  const subSelect = document.getElementById('select-subclass');
  if (subSelect) {
    subSelect.addEventListener('change', (e) => {
      const newSub = e.target.value;
      charData.charSubclass = newSub;
      applyClassDefaults(charData.charClass || '', newSub);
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
    if (el.id === 'select-class' || el.id === 'select-subclass') return;
    const eventType = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input';
    el.addEventListener(eventType, (e) => {
      const field = e.target.dataset.field;
      const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      charData[field] = val;

      if (field === 'charName') {
        document.querySelectorAll('[data-field="charName"]').forEach(inp => {
          if (inp !== e.target) inp.value = val;
        });
        refreshCharacterSelector();
      }
      if (field === 'charLevel') {
        refreshCharacterSelector();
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
  document.getElementById('btn-export-pdf')?.addEventListener('click', exportSmartPdf);
  document.getElementById('input-import-pdf')?.addEventListener('change', importSmartPdf);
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

function applyClassDefaults(classKey, subKey = '') {
  const info = BASE_CLASSES_55E[classKey];
  if (!info) return;
  const lang = getLang();

  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach(stat => {
    const key = `prof_save_${stat}`;
    const active = info.saves.includes(stat) ? 1 : 0;
    charData.proficiencies[key] = active;
    const dot = document.querySelector(`.prof-dot[data-prof-field="${key}"]`);
    if (dot) dot.dataset.state = String(active);
  });

  updateProgressionByLevel();

  const subInfo = (info.subclasses && info.subclasses[subKey]) ? info.subclasses[subKey] : null;
  const effectiveSpellAbility = (subInfo && subInfo.spellAbility) ? subInfo.spellAbility : info.spellAbility;

  const spellClassEl = document.getElementById('input-spell-class');
  const spellAbilEl = document.getElementById('select-spell-ability');
  if (effectiveSpellAbility) {
    const label = subInfo && subInfo.spellAbility ? `${info.label[lang]} (${subInfo.label[lang]})` : info.label[lang];
    if (spellClassEl) { spellClassEl.value = label; charData.spellcastingClass = label; }
    if (spellAbilEl) { spellAbilEl.value = effectiveSpellAbility; charData.spellAbility = effectiveSpellAbility; }
  }
  refreshCharacterSelector();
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
  const subKey = document.getElementById('select-subclass')?.value || '';
  renderDynamicPage3(classKey, subKey, lvl, prof, mods);
  renderDatabaseFeatures(classKey, subKey, lvl);
}

function renderDatabaseFeatures(classKey, subKey, lvl) {
  const container = document.getElementById('auto-features-badges');
  if (!container) return;
  const lang = getLang();

  if (!rulesDatabase || !rulesDatabase.classes || !rulesDatabase.classes[classKey]) {
    container.innerHTML = '';
    return;
  }

  const clsData = rulesDatabase.classes[classKey];
  let badges = [];

  if (clsData.features) {
    Object.entries(clsData.features).forEach(([fLvl, feats]) => {
      if (parseInt(fLvl, 10) <= lvl && Array.isArray(feats)) {
        feats.forEach(f => {
          const title = (typeof f.name === 'object') ? (f.name[lang] || f.name.it) : f.name;
          const desc = (typeof f.summary === 'object') ? (f.summary[lang] || f.summary.it) : (f.summary || '');
          badges.push({ title: `${title} (${lang === 'en' ? 'Lvl' : 'Liv.'} ${fLvl})`, desc });
        });
      }
    });
  }

  if (subKey && clsData.subclasses && clsData.subclasses[subKey] && clsData.subclasses[subKey].features) {
    Object.entries(clsData.subclasses[subKey].features).forEach(([fLvl, feats]) => {
      if (parseInt(fLvl, 10) <= lvl && Array.isArray(feats)) {
        feats.forEach(f => {
          const title = (typeof f.name === 'object') ? (f.name[lang] || f.name.it) : f.name;
          const desc = (typeof f.summary === 'object') ? (f.summary[lang] || f.summary.it) : (f.summary || '');
          badges.push({ title: `${title} (${lang === 'en' ? 'Subclass Lvl' : 'Sottoclasse Liv.'} ${fLvl})`, desc });
        });
      }
    });
  }

  container.innerHTML = badges
    .map(b => `<div class="auto-feature-item"><strong>${b.title}</strong>${b.desc}</div>`)
    .join('');
}

function saveAndRecalc() {
  recalculateAll();
  saveToLocalStorage();
}

function saveToLocalStorage() {
  charData.updatedAt = new Date().toISOString();
  saveArchiveToStorage();
  const status = document.getElementById('sync-status');
  if (status) {
    const prefix = getLang() === 'en' ? 'Saved locally • ' : 'Salvato in locale • ';
    status.textContent = prefix + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  scheduleCloudAutoSync();
}

function populateFormFromData() {
  document.querySelectorAll('[data-field]').forEach(el => {
    const field = el.dataset.field;
    if (el.type === 'checkbox') {
      el.checked = Boolean(charData[field]);
    } else {
      el.value = charData[field] !== undefined ? charData[field] : '';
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

// =========================================================================
// ESPORTAZIONE E IMPORTAZIONE PDF SMART CON PDF-LIB
// =========================================================================
function sanitizeWinAnsi(text) {
  return String(text || '')
    .replace(/[—–]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, '*')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '');
}

function wrapTextLines(text, font, fontSize, maxWidth) {
  const clean = sanitizeWinAnsi(text);
  const paragraphs = clean.split(/\r?\n/);
  const lines = [];

  paragraphs.forEach(para => {
    if (!para.trim()) {
      lines.push('');
      return;
    }
    const words = para.split(/\s+/);
    let current = '';
    words.forEach(word => {
      const test = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(test, fontSize) <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
  });

  return lines;
}

async function exportSmartPdf() {
  if (typeof PDFLib === 'undefined') {
    alert(getLang() === 'en' ? 'pdf-lib library not loaded yet.' : 'Libreria pdf-lib non ancora caricata.');
    return;
  }

  saveArchiveToStorage();
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const lang = getLang();
  const isEn = lang === 'en';
  const charName = (charData.charName && charData.charName.trim()) ? charData.charName.trim() : (isEn ? 'Unnamed Hero' : 'Personaggio D&D 5.5e');
  const clsObj = BASE_CLASSES_55E[charData.charClass];
  const clsName = clsObj ? clsObj.label[lang] : (charData.charClass || '—');
  const subName = (clsObj && clsObj.subclasses && clsObj.subclasses[charData.charSubclass])
    ? clsObj.subclasses[charData.charSubclass].label[lang]
    : '';
  const lvl = charData.charLevel || 1;

  const payload = JSON.stringify({
    format: 'dnd55e-smart-pdf-v1',
    exportedAt: new Date().toISOString(),
    charData
  });
  const encodedPayload = btoa(unescape(encodeURIComponent(payload)));

  pdfDoc.setTitle(sanitizeWinAnsi(`${charName} - D&D 5.5e`));
  pdfDoc.setAuthor(sanitizeWinAnsi(charData.playerName || 'D&D 5.5e Sheet App'));
  pdfDoc.setSubject('DND55E_SMART_SHEET');
  pdfDoc.setKeywords([encodedPayload]);

  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN = 38;
  const CONTENT_W = PAGE_W - MARGIN * 2;
  const crimson = rgb(0.48, 0.11, 0.11);
  const darkInk = rgb(0.11, 0.10, 0.09);
  const mutedInk = rgb(0.35, 0.33, 0.31);
  const tintBg = rgb(0.95, 0.93, 0.90);

  let page = pdfDoc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const ensureSpace = (needed) => {
    if (y - needed < MARGIN) {
      page = pdfDoc.addPage([PAGE_W, PAGE_H]);
      y = PAGE_H - MARGIN;
    }
  };

  const drawSectionTitle = (title) => {
    ensureSpace(26);
    y -= 6;
    page.drawRectangle({ x: MARGIN, y: y - 4, width: CONTENT_W, height: 18, color: tintBg });
    page.drawText(sanitizeWinAnsi(title.toUpperCase()), {
      x: MARGIN + 6,
      y: y + 1,
      size: 9.5,
      font: fontBold,
      color: crimson
    });
    y -= 18;
  };

  const drawBlockText = (label, value) => {
    if (value === undefined || value === null || String(value).trim() === '') return;
    const labelClean = sanitizeWinAnsi(`${label}: `);
    const labelW = fontBold.widthOfTextAtSize(labelClean, 9.5);
    const lines = wrapTextLines(String(value), fontRegular, 9.5, CONTENT_W - labelW - 4);
    ensureSpace(lines.length * 13 + 6);

    page.drawText(labelClean, { x: MARGIN, y, size: 9.5, font: fontBold, color: darkInk });
    lines.forEach((line, idx) => {
      if (idx > 0) ensureSpace(13);
      page.drawText(line, {
        x: idx === 0 ? MARGIN + labelW : MARGIN + 10,
        y,
        size: 9.5,
        font: fontRegular,
        color: darkInk
      });
      y -= 13;
    });
    y -= 2;
  };

  page.drawRectangle({ x: MARGIN, y: y - 42, width: CONTENT_W, height: 48, color: crimson });
  page.drawText(sanitizeWinAnsi(charName.toUpperCase()), {
    x: MARGIN + 12,
    y: y - 16,
    size: 16,
    font: fontBold,
    color: rgb(1, 1, 1)
  });
  const subtitle = `${clsName}${subName ? ' (' + subName + ')' : ''} • Liv. ${lvl} • ${charData.species || ''} • ${charData.background || ''}`;
  page.drawText(sanitizeWinAnsi(subtitle), {
    x: MARGIN + 12,
    y: y - 33,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.96, 0.92, 0.92)
  });
  y -= 56;

  drawSectionTitle(isEn ? 'Abilities & Combat Vitals' : 'Caratteristiche & Parametri Vitali');
  const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
  const statNames = isEn ? ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'] : ['FOR', 'DES', 'COS', 'INT', 'SAG', 'CAR'];
  const colW = CONTENT_W / 6;

  ensureSpace(42);
  stats.forEach((st, i) => {
    const score = charData[`score_${st}`] || 10;
    const mod = formatBonus(getMod(score));
    const bx = MARGIN + i * colW;
    page.drawRectangle({ x: bx + 2, y: y - 32, width: colW - 4, height: 36, color: tintBg });
    page.drawText(statNames[i], { x: bx + 26, y: y - 7, size: 8, font: fontBold, color: mutedInk });
    page.drawText(`${mod} (${score})`, { x: bx + 16, y: y - 23, size: 10.5, font: fontBold, color: darkInk });
  });
  y -= 44;

  const profBonus = formatBonus(getProficiencyBonus(lvl));
  const vitalsLine = isEn
    ? `AC: ${charData.ac || 10}   |   Initiative: ${document.getElementById('input-initiative')?.value || '+0'}   |   Speed: ${charData.speed || '9 m'}   |   HP: ${charData.hpCurrent || 10}/${charData.hpMax || 10}   |   Hit Dice: ${charData.hitDiceTotal || '1d8'}   |   Prof. Bonus: ${profBonus}`
    : `CA: ${charData.ac || 10}   |   Iniziativa: ${document.getElementById('input-initiative')?.value || '+0'}   |   Velocita: ${charData.speed || '9 m'}   |   PF: ${charData.hpCurrent || 10}/${charData.hpMax || 10}   |   Dadi Vita: ${charData.hitDiceTotal || '1d8'}   |   Bonus Comp.: ${profBonus}`;
  drawBlockText(isEn ? 'Combat' : 'Combattimento', vitalsLine);

  const activeSaves = stats
    .filter(s => (charData.proficiencies[`prof_save_${s}`] || 0) > 0)
    .map(s => `${s.toUpperCase()} (${document.getElementById(`val-save-${s}`)?.textContent || '+0'})`);
  drawBlockText(isEn ? 'Proficient Saving Throws' : 'Tiri Salvezza con Competenza', activeSaves.join(', ') || '—');

  const activeSkills = [];
  document.querySelectorAll('#skills-list li').forEach(li => {
    const sk = li.dataset.skill;
    const state = charData.proficiencies[`skill_${sk}`] || 0;
    if (state > 0) {
      const label = li.querySelector('.prof-name')?.textContent?.trim() || sk;
      const val = document.getElementById(`val-skill-${sk}`)?.textContent || '+0';
      activeSkills.push(`${label} ${val}${state === 2 ? ' [M]' : ''}`);
    }
  });
  drawBlockText(isEn ? 'Proficient Skills' : 'Abilita con Competenza', activeSkills.join(', ') || '—');

  drawSectionTitle(isEn ? 'Attacks & Spellcasting' : 'Attacchi & Incantesimi');
  [1, 2, 3, 4].forEach(n => {
    const aName = charData[`atk_name_${n}`];
    if (aName) {
      drawBlockText(aName, `${charData[`atk_bonus_${n}`] || ''}  |  ${charData[`atk_dmg_${n}`] || ''}`);
    }
  });
  drawBlockText(isEn ? 'Combat Notes' : 'Note Attacchi', charData.attacksNotes);

  drawSectionTitle(isEn ? 'Equipment & Coins' : 'Equipaggiamento & Monete');
  const coins = `MR:${charData.coin_cp || 0}  MA:${charData.coin_sp || 0}  ME:${charData.coin_ep || 0}  MO:${charData.coin_gp || 0}  MP:${charData.coin_pp || 0}`;
  drawBlockText(isEn ? 'Coins' : 'Monete', coins);
  drawBlockText(isEn ? 'Gear' : 'Equipaggiamento', charData.equipment);
  drawBlockText(isEn ? 'Other Proficiencies & Languages' : 'Altre Competenze & Linguaggi', charData.otherProficiencies);

  drawSectionTitle(isEn ? 'Features, Traits & Personality' : 'Privilegi, Tratti & Personalita');
  drawBlockText(isEn ? 'Features & Traits' : 'Privilegi & Tratti', charData.featuresTraits);
  drawBlockText(isEn ? 'Additional Features' : 'Privilegi Aggiuntivi', charData.extraFeatures);
  drawBlockText(isEn ? 'Class Notes' : 'Note di Classe', charData.classResourceNotes);
  drawBlockText(isEn ? 'Tactical Notes' : 'Note Tattiche', charData.classExtraNotes);

  if (charData.appearance || charData.backstory || charData.allies || charData.treasure) {
    drawSectionTitle(isEn ? 'Appearance, Backstory & Treasure' : 'Aspetto, Storia & Tesoro');
    drawBlockText(isEn ? 'Appearance' : 'Aspetto', charData.appearance);
    drawBlockText(isEn ? 'Backstory' : 'Storia', charData.backstory);
    drawBlockText(isEn ? 'Allies' : 'Alleati', charData.allies);
    drawBlockText(isEn ? 'Treasure' : 'Tesoro', charData.treasure);
  }

  const spellsByLvl = [];
  for (let l = 0; l <= 9; l++) {
    const names = [];
    for (let r = 1; r <= 13; r++) {
      const sp = charData[`spell_name_${l}_${r}`];
      if (sp && sp.trim()) {
        const prep = charData[`spell_prep_${l}_${r}`] ? '[*] ' : '';
        names.push(`${prep}${sp.trim()}`);
      }
    }
    if (names.length > 0) {
      spellsByLvl.push({ lvl: l, list: names.join(', ') });
    }
  }
  if (spellsByLvl.length > 0) {
    drawSectionTitle(isEn ? 'Spellbook' : 'Grimorio Incantesimi');
    spellsByLvl.forEach(item => {
      drawBlockText(item.lvl === 0 ? (isEn ? 'Cantrips' : 'Trucchetti') : `${isEn ? 'Level' : 'Livello'} ${item.lvl}`, item.list);
    });
  }

  ensureSpace(20);
  page.drawText(sanitizeWinAnsi('Smart PDF • D&D 5.5e Character Sheet (ricaricabile nella web app)'), {
    x: MARGIN,
    y: MARGIN - 15,
    size: 7.5,
    font: fontRegular,
    color: mutedInk
  });

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const safeFile = charName.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeFile}_dnd55e.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}

async function importSmartPdf(e) {
  const file = e.target.files[0];
  if (!file) return;

  const lang = getLang();
  try {
    if (typeof PDFLib === 'undefined') {
      throw new Error('pdf-lib not loaded');
    }

    const arrayBuffer = await file.arrayBuffer();
    const { PDFDocument } = PDFLib;
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const rawKeywords = pdfDoc.getKeywords();

    if (!rawKeywords) {
      alert(lang === 'en'
        ? 'This PDF does not contain saved character data from this app.'
        : 'Questo PDF non contiene dati salvati da questa web app.');
      return;
    }

    const decodedJson = decodeURIComponent(escape(atob(rawKeywords.trim())));
    const parsed = JSON.parse(decodedJson);

    if (!parsed || !parsed.charData) {
      throw new Error('Invalid payload');
    }

    const imported = parsed.charData;
    const newId = 'char_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    charData = {
      ...createEmptyCharData(imported.lang || lang, charData.firebaseUrl || imported.firebaseUrl || DEFAULT_FIREBASE_URL),
      ...imported,
      id: newId,
      updatedAt: new Date().toISOString(),
      proficiencies: imported.proficiencies || {},
      spentPips: imported.spentPips || {}
    };

    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = { ...charData };
    saveArchiveToStorage();
    scheduleCloudAutoSync();

    const langSel = document.getElementById('select-lang');
    if (langSel) langSel.value = getLang();

    buildSpellsGrid();
    populateClassDropdown(charData.charClass || '');
    populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
    populateFormFromData();
    applyLanguage();
    recalculateAll();
    refreshCharacterSelector();

    alert(lang === 'en'
      ? `Character "${charData.charName || 'Hero'}" loaded from PDF!`
      : `Personaggio "${charData.charName || 'Eroe'}" ricaricato dal PDF con successo!`);
  } catch (err) {
    console.error('Errore importazione PDF:', err);
    alert(lang === 'en'
      ? 'Could not read character data from this PDF.'
      : 'Impossibile leggere i dati dal PDF. Assicurati di selezionare un PDF esportato da questa app.');
  } finally {
    e.target.value = '';
  }
}

// =========================================================================
// FIREBASE REALTIME DATABASE (SYNC MULTI-PERSONAGGIO + MANUALE REGOLE)
// =========================================================================
let cloudSyncTimer = null;

function scheduleCloudAutoSync() {
  if (!charData.firebaseUrl) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    pushActiveCharacterToCloud(true);
  }, 1500);
}

async function pushActiveCharacterToCloud(silent = false) {
  const baseUrl = charData.firebaseUrl;
  if (!baseUrl || !charData.id) return;

  const status = document.getElementById('sync-status');
  try {
    const res = await fetch(`${baseUrl}/characters/${encodeURIComponent(charData.id)}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...charData,
        updatedAt: charData.updatedAt || new Date().toISOString()
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    if (status) {
      const prefix = getLang() === 'en' ? '☁️ Cloud synced • ' : '☁️ Cloud sincronizzato • ';
      status.textContent = prefix + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  } catch (err) {
    console.warn('Errore autosync Cloud:', err);
    if (!silent && status) {
      status.textContent = getLang() === 'en' ? '⚠️ Cloud sync error' : '⚠️ Errore sync Cloud';
    }
  }
}

async function deleteCharacterFromCloud(charId) {
  const baseUrl = charData.firebaseUrl;
  if (!baseUrl || !charId) return;
  try {
    await fetch(`${baseUrl}/characters/${encodeURIComponent(charId)}.json`, {
      method: 'DELETE'
    });
  } catch (err) {
    console.warn('Errore eliminazione dal Cloud:', err);
  }
}

async function configureOrSyncFirebase() {
  const lang = getLang();
  const currentUrl = charData.firebaseUrl || DEFAULT_FIREBASE_URL;
  const promptMsg = lang === 'en'
    ? 'Firebase Realtime Database URL (click OK to sync now):'
    : 'URL del tuo Firebase Realtime Database (premi OK per sincronizzare ora):';

  const url = prompt(promptMsg, currentUrl);
  if (url === null) return;

  const cleanUrl = url.trim().replace(/\/+$/, '');
  if (!cleanUrl) {
    charData.firebaseUrl = '';
    saveToLocalStorage();
    return;
  }

  charData.firebaseUrl = cleanUrl;
  Object.values(archiveState.characters).forEach(c => { c.firebaseUrl = cleanUrl; });
  saveArchiveToStorage();

  const status = document.getElementById('sync-status');
  if (status) status.textContent = lang === 'en' ? '☁️ Syncing with Firebase...' : '☁️ Sincronizzazione con Firebase...';

  try {
    const charsRes = await fetch(`${cleanUrl}/characters.json`);
    if (!charsRes.ok) throw new Error(`HTTP ${charsRes.status}`);
    const cloudChars = (await charsRes.json()) || {};

    Object.entries(cloudChars).forEach(([id, remoteChar]) => {
      if (!remoteChar || typeof remoteChar !== 'object') return;
      const localChar = archiveState.characters[id];
      if (!localChar) {
        archiveState.characters[id] = {
          ...createEmptyCharData(remoteChar.lang || lang, cleanUrl),
          ...remoteChar,
          id,
          firebaseUrl: cleanUrl,
          proficiencies: remoteChar.proficiencies || {},
          spentPips: remoteChar.spentPips || {}
        };
      } else {
        const remoteTime = new Date(remoteChar.updatedAt || 0).getTime();
        const localTime = new Date(localChar.updatedAt || 0).getTime();
        if (remoteTime > localTime) {
          archiveState.characters[id] = {
            ...createEmptyCharData(remoteChar.lang || lang, cleanUrl),
            ...remoteChar,
            id,
            firebaseUrl: cleanUrl,
            proficiencies: remoteChar.proficiencies || {},
            spentPips: remoteChar.spentPips || {}
          };
        }
      }
    });

    if (archiveState.characters[charData.id]) {
      charData = {
        ...createEmptyCharData(lang, cleanUrl),
        ...archiveState.characters[charData.id],
        firebaseUrl: cleanUrl
      };
    }

    await fetch(`${cleanUrl}/characters.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(archiveState.characters)
    });

    saveArchiveToStorage();
    buildSpellsGrid();
    populateClassDropdown(charData.charClass || '');
    populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
    populateFormFromData();
    applyLanguage();
    recalculateAll();
    refreshCharacterSelector();

    const rulesRes = await fetch(`${cleanUrl}/dnd_rules_55e.json`);
    if (rulesRes.ok) {
      const dataRules = await rulesRes.json();
      if (dataRules) {
        rulesDatabase = dataRules;
        localStorage.setItem(RULES_CACHE_KEY, JSON.stringify(dataRules));
        populateDatalistsFromFirebase();
        recalculateAll();
      }
    }

    if (status) {
      status.textContent = lang === 'en'
        ? `☁️ Cloud synced (${Object.keys(archiveState.characters).length} chars)`
        : `☁️ Cloud sincronizzato (${Object.keys(archiveState.characters).length} PG)`;
    }
    alert(lang === 'en' ? 'Cloud sync completed!' : 'Sincronizzazione Cloud completata!');
  } catch (err) {
    console.error('Errore Firebase:', err);
    if (status) status.textContent = lang === 'en' ? '⚠️ Firebase connection error' : '⚠️ Errore connessione Firebase';
    alert(lang === 'en'
      ? 'Cannot connect to Firebase. Check the URL and Database Rules.'
      : 'Impossibile connettersi a Firebase. Controlla l’URL e le regole del Database.');
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
