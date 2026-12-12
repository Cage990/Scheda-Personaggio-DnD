// ============================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (4 PAGINE) - COMPENDIO INTEGRALE 2024
// ============================================================================

const ARCHIVE_STORAGE_KEY = 'dnd55e_characters_archive_v1';
const DELETED_CHARS_KEY = 'dnd55e_deleted_char_ids_v1';
const RULES_CACHE_KEY = 'dnd55e_rules_2024_cache_v1';
const DEFAULT_FIREBASE_URL = 'https://scheda-dnd-5-5e-default-rtdb.europe-west1.firebasedatabase.app';

const XP_NEXT_LEVEL = {
  1: 300, 2: 900, 3: 2700, 4: 6500, 5: 14000,
  6: 23000, 7: 34000, 8: 48000, 9: 64000, 10: 85000,
  11: 100000, 12: 120000, 13: 140000, 14: 165000, 15: 195000,
  16: 225000, 17: 265000, 18: 305000, 19: 355000, 20: 'MAX'
};

const CLASS_BASE_SCORES_2024 = {
  barbaro:   { str: 15, dex: 13, con: 14, int: 8,  wis: 12, cha: 10 },
  bardo:     { str: 8,  dex: 14, con: 12, int: 10, wis: 13, cha: 15 },
  chierico:  { str: 14, dex: 10, con: 13, int: 8,  wis: 15, cha: 12 },
  druido:    { str: 8,  dex: 13, con: 14, int: 12, wis: 15, cha: 10 },
  guerriero: { str: 15, dex: 13, con: 14, int: 10, wis: 12, cha: 8  },
  monaco:    { str: 10, dex: 15, con: 13, int: 8,  wis: 14, cha: 12 },
  paladino:  { str: 15, dex: 10, con: 13, int: 8,  wis: 12, cha: 14 },
  ranger:    { str: 12, dex: 15, con: 13, int: 8,  wis: 14, cha: 10 },
  ladro:     { str: 10, dex: 15, con: 13, int: 12, wis: 14, cha: 8  },
  stregone:  { str: 8,  dex: 13, con: 14, int: 10, wis: 12, cha: 15 },
  warlock:   { str: 8,  dex: 13, con: 14, int: 12, wis: 10, cha: 15 },
  mago:      { str: 8,  dex: 13, con: 14, int: 15, wis: 12, cha: 10 }
};

const CLASS_RECOMMENDED_SKILLS_2024 = {
  barbaro: {
    prof: ['athletics', 'perception', 'intimidation', 'survival'],
    expLevel6: ['athletics', 'intimidation']
  },
  bardo: {
    prof: ['performance', 'persuasion', 'deception', 'insight', 'acrobatics', 'perception'],
    exp: ['persuasion', 'deception'],
    expLevel6: ['insight', 'perception']
  },
  chierico: {
    prof: ['insight', 'religion', 'medicine', 'perception'],
    exp: []
  },
  druido: {
    prof: ['nature', 'perception', 'survival', 'medicine'],
    exp: []
  },
  guerriero: {
    prof: ['athletics', 'perception', 'intimidation'],
    exp: []
  },
  monaco: {
    prof: ['acrobatics', 'stealth', 'insight', 'perception'],
    exp: []
  },
  paladino: {
    prof: ['athletics', 'persuasion', 'insight', 'religion'],
    exp: []
  },
  ranger: {
    prof: ['perception', 'stealth', 'survival', 'nature', 'athletics'],
    exp: ['survival', 'stealth'],
    expLevel6: ['perception', 'nature']
  },
  ladro: {
    prof: ['stealth', 'sleight_of_hand', 'acrobatics', 'perception', 'investigation', 'deception'],
    exp: ['stealth', 'sleight_of_hand'],
    expLevel6: ['acrobatics', 'perception']
  },
  stregone: {
    prof: ['arcana', 'persuasion', 'deception', 'insight'],
    exp: []
  },
  warlock: {
    prof: ['arcana', 'deception', 'intimidation', 'investigation'],
    exp: []
  },
  mago: {
    prof: ['arcana', 'investigation', 'history', 'insight'],
    exp: []
  }
};

// Configurazione incantesimi, caratteristica e slot per classe incantatrice
const CLASS_SPELLCASTING_CONFIG_2024 = {
  mago: {
    ability: 'int',
    role: 'full',
    cantrips: ['Dardo di Fuoco', 'Mano Magica', 'Prestidigitazione'],
    spellsByLevel: {
      1: ['Dardo Incantato', 'Scudo'],
      2: ['Passo Velato'],
      3: ['Palla di Fuoco', 'Dissolvi Magie']
    }
  },
  stregone: {
    ability: 'cha',
    role: 'full',
    cantrips: ['Dardo di Fuoco', 'Prestidigitazione', 'Mano Magica'],
    spellsByLevel: {
      1: ['Dardo Incantato', 'Scudo'],
      2: ['Passo Velato'],
      3: ['Palla di Fuoco']
    }
  },
  bardo: {
    ability: 'cha',
    role: 'full',
    cantrips: ['Prestidigitazione', 'Mano Magica'],
    spellsByLevel: {
      1: ['Parola Guaritrice', 'Dardo Incantato'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  },
  chierico: {
    ability: 'wis',
    role: 'full',
    cantrips: ['Fiamma Sacra', 'Prestidigitazione'],
    spellsByLevel: {
      1: ['Cura Ferite', 'Parola Guaritrice'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  },
  druido: {
    ability: 'wis',
    role: 'full',
    cantrips: ['Fiamma Sacra', 'Mano Magica'],
    spellsByLevel: {
      1: ['Cura Ferite', 'Parola Guaritrice'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  },
  warlock: {
    ability: 'cha',
    role: 'pact',
    cantrips: ['Dardo di Fuoco', 'Prestidigitazione'],
    spellsByLevel: {
      1: ['Dardo Incantato', 'Scudo'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  },
  paladino: {
    ability: 'cha',
    role: 'half',
    cantrips: [],
    spellsByLevel: {
      1: ['Cura Ferite', 'Scudo'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  },
  ranger: {
    ability: 'wis',
    role: 'half',
    cantrips: [],
    spellsByLevel: {
      1: ['Cura Ferite'],
      2: ['Passo Velato'],
      3: ['Dissolvi Magie']
    }
  }
};

function computeSlotsForClassLevel(role, lvl) {
  const slots = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  if (role === 'full') {
    if (lvl >= 1) slots[1] = lvl >= 2 ? (lvl >= 3 ? 4 : 3) : 2;
    if (lvl >= 3) slots[2] = lvl >= 4 ? 3 : 2;
    if (lvl >= 5) slots[3] = lvl >= 6 ? 3 : 2;
    if (lvl >= 7) slots[4] = lvl >= 9 ? 3 : (lvl >= 8 ? 2 : 1);
    if (lvl >= 9) slots[5] = lvl >= 18 ? 3 : (lvl >= 10 ? 2 : 1);
    if (lvl >= 11) slots[6] = lvl >= 19 ? 2 : 1;
    if (lvl >= 13) slots[7] = lvl >= 20 ? 2 : 1;
    if (lvl >= 15) slots[8] = 1;
    if (lvl >= 17) slots[9] = 1;
  } else if (role === 'half') {
    const effLvl = Math.floor((lvl + 1) / 2);
    if (lvl >= 1) slots[1] = effLvl >= 2 ? (effLvl >= 3 ? 4 : 3) : 2;
    if (effLvl >= 3) slots[2] = effLvl >= 4 ? 3 : 2;
    if (effLvl >= 5) slots[3] = effLvl >= 6 ? 3 : 2;
    if (effLvl >= 7) slots[4] = effLvl >= 9 ? 3 : (effLvl >= 8 ? 2 : 1);
    if (effLvl >= 9) slots[5] = effLvl >= 18 ? 3 : (effLvl >= 10 ? 2 : 1);
  } else if (role === 'pact') {
    const pactSlots = lvl >= 17 ? 4 : (lvl >= 11 ? 3 : (lvl >= 2 ? 2 : 1));
    const pactSlotLevel = lvl >= 9 ? 5 : (lvl >= 7 ? 4 : (lvl >= 5 ? 3 : (lvl >= 3 ? 2 : 1)));
    slots[pactSlotLevel] = pactSlots;
  }
  return slots;
}

function toNameString(val, lang = 'it') {
  if (typeof val === 'string') return val.trim();
  if (val && typeof val === 'object') {
    const picked = val[lang] || val.it || val.en || '';
    return typeof picked === 'string' ? picked.trim() : '';
  }
  return '';
}

function toArraySafe(val) {
  if (Array.isArray(val)) return val.flat(2).filter((x) => x !== null && x !== undefined);
  if (val && typeof val === 'object') {
    return Object.values(val).flat(2).filter((x) => x !== null && x !== undefined);
  }
  return [];
}

const EXTRA_FEATS_2024 = {
  robusto: {
    name: { it: 'Robusto', en: 'Tough' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 202',
    desc: 'Prerequisito: Nessuno (Talento di Origine).\n\nQuando acquisisci questo talento, il tuo massimo dei Punti Ferita aumenta di un valore pari al doppio del tuo livello. Ogni volta che successivamente guadagni un livello di personaggio, il tuo massimo dei Punti Ferita aumenta di ulteriori 2 punti ferita.'
  },
  abile: {
    name: { it: 'Abile', en: 'Skilled' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 202',
    desc: 'Prerequisito: Nessuno (Talento di Origine).\n\nOttieni competenza in una combinazione di tre abilità o strumenti a tua scelta.'
  },
  fortunato: {
    name: { it: 'Fortunato', en: 'Lucky' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: 'Prerequisito: Nessuno (Talento di Origine).\n\nHai un numero di Punti Fortuna pari al tuo bonus di competenza. Puoi spendere un Punto Fortuna per avere Vantaggio a un tiro di d20 o imporre Svantaggio a un tiro di d20 di un nemico contro di te.'
  },
  sentinella: {
    name: { it: 'Sentinella', en: 'Sentinel' },
    cat: 'Talento Generale',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 208',
    desc: 'Prerequisito: Livello 4+, Forza o Destrezza 13+.\n\n• Colpo di Guardia: Quando colpisci una creatura con un attacco di opportunità, la sua velocità scende a 0 per il resto del turno.\n• Reazione per Attacchi Vicini: Le creature entro 1,5 m da te provocano un attacco di opportunità anche se usano l\'azione Disimpegno.\n• Reazione contro Bersagli Vicini: Quando una creatura entro 1,5 m da te attacca un bersaglio diverso da te (e non ha Sentinella), puoi usare la tua Reazione per effettuare un attacco con un\'arma da mischia contro di essa.'
  },
  maestro_armi_pesanti: {
    name: { it: 'Maestro delle Armi Pesanti', en: 'Great Weapon Master' },
    cat: 'Talento Generale',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 205',
    desc: 'Prerequisito: Livello 4+, Forza 13+.\n\n• Colpo Pesante: Quando colpisci con un\'arma con la proprietà Pesante, puoi aggiungere il tuo bonus di competenza ai danni dell\'attacco.\n• Fendente con Azione Bonus: Subito dopo aver inflitto un colpo critico con un\'arma da mischia o ridotto una creatura a 0 PF con essa, puoi effettuare un attacco con un\'arma da mischia come Azione Bonus.'
  },
  tiratore_scelto: {
    name: { it: 'Tiratore Scelto', en: 'Sharpshooter' },
    cat: 'Talento Generale',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 208',
    desc: 'Prerequisito: Livello 4+, Destrezza 13+.\n\n• Ignorare Copertura: I tuoi attacchi a distanza con le armi ignorano la copertura parziale e la copertura tre quarti.\n• Tiro Ravvicinato: Non subisci Svantaggio per aver effettuato un attacco a distanza con un\'arma entro 1,5 m da un nemico.'
  }
};

const WEAPONS_2024 = [
  { name: 'Pugnale', stat: 'finesse', damage: '1d4 perforanti', range: '1,5 m (6/18 m)', weight: 0.5, desc: 'Arma Semplice da Mischia (1d4 perforanti). Proprietà: Accurata, Leggera, Lancio (6/18 m). Maestria: Nick (Tacca).' },
  { name: 'Spada Corta', stat: 'finesse', damage: '1d6 perforanti', range: '1,5 m', weight: 1, desc: 'Arma da Guerra da Mischia (1d6 perforanti). Proprietà: Accurata, Leggera. Maestria: Vex (Vessare).' },
  { name: 'Scimitarra', stat: 'finesse', damage: '1d6 taglienti', range: '1,5 m', weight: 1.5, desc: 'Arma da Guerra da Mischia (1d6 taglienti). Proprietà: Accurata, Leggera. Maestria: Nick (Tacca).' },
  { name: 'Stocco', stat: 'finesse', damage: '1d8 perforanti', range: '1,5 m', weight: 1, desc: 'Arma da Guerra da Mischia (1d8 perforanti). Proprietà: Accurata. Maestria: Vex (Vessare).' },
  { name: 'Spada Lunga', stat: 'str', damage: '1d8 taglienti', range: '1,5 m', weight: 1.5, desc: 'Arma da Guerra da Mischia (1d8 taglienti; 1d10 a due mani). Proprietà: Versatile (1d10). Maestria: Sap (Spossare).' },
  { name: 'Spadone', stat: 'str', damage: '2d6 taglienti', range: '1,5 m', weight: 3, desc: 'Arma da Guerra da Mischia (2d6 taglienti). Proprietà: Pesante, A Due Mani. Maestria: Graze (Strisciare).' },
  { name: 'Ascia Bipenne', stat: 'str', damage: '1d12 taglienti', range: '1,5 m', weight: 3.5, desc: 'Arma da Guerra da Mischia (1d12 taglienti). Proprietà: Pesante, A Due Mani. Maestria: Cleave (Fendere).' },
  { name: 'Ascia d\'Arme', stat: 'str', damage: '1d8 taglienti', range: '1,5 m', weight: 2, desc: 'Arma da Guerra da Mischia (1d8 taglienti; 1d10 a due mani). Proprietà: Versatile (1d10). Maestria: Topple (Abbattere).' },
  { name: 'Mazza', stat: 'str', damage: '1d6 contundenti', range: '1,5 m', weight: 2, desc: 'Arma Semplice da Mischia (1d6 contundenti). Maestria: Sap (Spossare).' },
  { name: 'Martello da Guerra', stat: 'str', damage: '1d8 contundenti', range: '1,5 m', weight: 2.5, desc: 'Arma da Guerra da Mischia (1d8 contundenti; 1d10 a due mani). Proprietà: Versatile (1d10). Maestria: Push (Spingere).' },
  { name: 'Giavellotto', stat: 'str', damage: '1d6 perforanti', range: '1,5 m (9/36 m)', weight: 1, desc: 'Arma Semplice da Mischia (1d6 perforanti). Proprietà: Lancio (9/36 m). Maestria: Slow (Rallentare).' },
  { name: 'Lancia', stat: 'str', damage: '1d6 perforanti', range: '1,5 m (6/18 m)', weight: 1.5, desc: 'Arma Semplice da Mischia (1d6 perforanti). Proprietà: Lancio (6/18 m), Versatile (1d8). Maestria: Sap (Spossare).' },
  { name: 'Arco Corto', stat: 'dex', damage: '1d6 perforanti', range: '24/96 m', weight: 1, desc: 'Arma Semplice a Distanza (1d6 perforanti). Proprietà: Munizioni, A Due Mani. Maestria: Vex (Vessare).' },
  { name: 'Arco Lungo', stat: 'dex', damage: '1d8 perforanti', range: '45/180 m', weight: 1, desc: 'Arma da Guerra a Distanza (1d8 perforanti). Proprietà: Pesante, Munizioni, A Due Mani. Maestria: Slow (Rallentare).' },
  { name: 'Balestra Leggera', stat: 'dex', damage: '1d8 perforanti', range: '24/96 m', weight: 2.5, desc: 'Arma Semplice a Distanza (1d8 perforanti). Proprietà: Munizioni, Ricarica, A Due Mani. Maestria: Slow (Rallentare).' },
  { name: 'Balestra a Mano', stat: 'dex', damage: '1d6 perforanti', range: '9/36 m', weight: 1.5, desc: 'Arma da Guerra a Distanza (1d6 perforanti). Proprietà: Munizioni, Leggera, Ricarica. Maestria: Vex (Vessare).' }
];

const ITEMS_2024 = [
  { name: 'Scudo', weight: 3, qty: 1, kind: 'shield', acBonus: 2, backpack: false, pocket: false, equipped: false, desc: 'Scudo (PHB 2024): +2 alla Classe Armatura. Richiede una mano per essere impugnato.' },
  { name: 'Armatura di Cuoio', weight: 5, qty: 1, kind: 'light', acBase: 11, backpack: false, pocket: false, equipped: false, desc: 'Armatura Leggera: CA 11 + modificatore di Destrezza.' },
  { name: 'Armatura di Cuoio Borchiato', weight: 6.5, qty: 1, kind: 'light', acBase: 12, backpack: false, pocket: false, equipped: false, desc: 'Armatura Leggera: CA 12 + modificatore di Destrezza.' },
  { name: 'Cotta di Maglia (Shirt)', weight: 10, qty: 1, kind: 'medium', acBase: 13, backpack: false, pocket: false, equipped: false, desc: 'Armatura Media: CA 13 + modificatore di Destrezza (max +2).' },
  { name: 'Corazza a Scaglie', weight: 22.5, qty: 1, kind: 'medium', acBase: 14, backpack: false, pocket: false, equipped: false, desc: 'Armatura Media: CA 14 + modificatore di Destrezza (max +2). Svantaggio alle prove di Furtività.' },
  { name: 'Mezza Corazza', weight: 20, qty: 1, kind: 'medium', acBase: 15, backpack: false, pocket: false, equipped: false, desc: 'Armatura Media: CA 15 + modificatore di Destrezza (max +2). Svantaggio alle prove di Furtività.' },
  { name: 'Cotta di Maglia (Chain Mail)', weight: 27.5, qty: 1, kind: 'heavy', acBase: 16, backpack: false, pocket: false, equipped: false, desc: 'Armatura Pesante: CA 16. Richiede Forza 13. Svantaggio alle prove di Furtività.' },
  { name: 'Corazza a Piastre', weight: 32.5, qty: 1, kind: 'heavy', acBase: 18, backpack: false, pocket: false, equipped: false, desc: 'Armatura Pesante: CA 18. Richiede Forza 15. Svantaggio alle prove di Furtività.' },
  { name: 'Zaino', weight: 2.5, qty: 1, kind: 'gear', backpack: false, pocket: false, equipped: true, desc: 'Zaino da avventuriero (capienza standard ~15 kg di oggetti).' },
  { name: 'Razioni (1 giorno)', weight: 1, qty: 5, kind: 'gear', backpack: true, pocket: false, equipped: false, desc: 'Viveri da viaggio per 1 giorno.' },
  { name: 'Corda di Canapa (15 m)', weight: 5, qty: 1, kind: 'gear', backpack: true, pocket: false, equipped: false, desc: 'Corda resistente in canapa lunga 15 metri.' },
  { name: 'Borsa da Cintura', weight: 0.5, qty: 1, kind: 'gear', backpack: false, pocket: true, equipped: true, desc: 'Borsa legata alla cintura per monete o piccoli oggetti.' },
  { name: 'Focilino / Acciarino', weight: 0.2, qty: 1, kind: 'gear', backpack: false, pocket: true, equipped: false, desc: 'Utensile per accendere fuochi o lanterne.' },
  { name: 'Pozione di Guarigione', weight: 0.25, qty: 1, kind: 'gear', backpack: false, pocket: true, equipped: false, desc: 'Azione Bonus: recupera 2d4 + 2 Punti Ferita (PHB 2024).' }
];

const SPELLS_2024 = [
  { level: 0, name: 'Dardo di Fuoco', school: 'Invocazione', pageRef: 'PHB 2024', desc: 'Trucchetto • Attacco a distanza con incantesimo (36 m): 1d10 danni da fuoco (scala a 5°/11°/17° liv.).' },
  { level: 0, name: 'Fiamma Sacra', school: 'Invocazione', pageRef: 'PHB 2024', desc: 'Trucchetto • TS Destrezza su bersaglio entro 18 m: 1d8 danni radianti (ignora copertura).' },
  { level: 0, name: 'Prestidigitazione', school: 'Trasmutazione', pageRef: 'PHB 2024', desc: 'Trucchetto • Effetti magici minori inoffensivi entro 3 m per 1 ora.' },
  { level: 0, name: 'Mano Magica', school: 'Evocazione', pageRef: 'PHB 2024', desc: 'Trucchetto • Crea una mano spettrale entro 9 m per 1 minuto.' },
  { level: 1, name: 'Dardo Incantato', school: 'Invocazione', pageRef: 'PHB 2024', desc: '1° livello • Crea 3 dardi di forza che colpiscono automaticamente bersagli visibili entro 36 m (1d4 + 1 ciascuno).' },
  { level: 1, name: 'Scudo', school: 'Abiurazione', pageRef: 'PHB 2024', desc: '1° livello • Reazione quando vieni colpito o bersagliato da Dardo Incantato: +5 alla CA fino all\'inizio del tuo prossimo turno.' },
  { level: 1, name: 'Cura Ferite', school: 'Abiurazione', pageRef: 'PHB 2024', desc: '1° livello • A contatto: il bersaglio recupera 2d8 + mod. caratteristica da incantatore Punti Ferita.' },
  { level: 1, name: 'Parola Guaritrice', school: 'Abiurazione', pageRef: 'PHB 2024', desc: '1° livello • Azione Bonus entro 18 m: il bersaglio recupera 2d4 + mod. caratteristica da incantatore Punti Ferita.' },
  { level: 2, name: 'Passo Velato', school: 'Evocazione', pageRef: 'PHB 2024', desc: '2° livello • Azione Bonus: ti teletrasporti fino a 9 m in uno spazio libero visibile.' },
  { level: 3, name: 'Palla di Fuoco', school: 'Invocazione', pageRef: 'PHB 2024', desc: '3° livello • Esplosione di raggio 6 m entro 45 m: 8d6 danni da fuoco (TS Destrezza dimezza).' },
  { level: 3, name: 'Dissolvi Magie', school: 'Abiurazione', pageRef: 'PHB 2024', desc: '3° livello • Termina incantesimi di 3° livello o inferiore su un bersaglio entro 36 m.' }
];

const ALL_SKILLS = [
  'athletics', 'acrobatics', 'stealth', 'sleight_of_hand',
  'arcana', 'investigation', 'nature', 'religion', 'history',
  'animal_handling', 'insight', 'medicine', 'perception', 'survival',
  'deception', 'intimidation', 'performance', 'persuasion'
];

const MARTIAL_CLASSES = ['barbaro', 'monaco', 'guerriero', 'ladro'];

const CLASS_PANELS_CONFIG = {
  barbaro: {
    title: 'Plancia del Barbaro (2024)',
    kpis: [
      { label: 'IRF / ROUND', fn: (lvl) => lvl >= 16 ? '+4' : lvl >= 9 ? '+3' : '+2' },
      { label: 'DADO RABBIA', fn: (lvl) => lvl >= 17 ? '1d12' : lvl >= 10 ? '1d10' : '1d8' },
      { label: 'RABBIE / GIORNO', fn: (lvl) => lvl >= 20 ? 'Illimitate' : lvl >= 17 ? '6' : lvl >= 12 ? '5' : lvl >= 6 ? '4' : lvl >= 3 ? '3' : '2' }
    ],
    panels: [
      { title: 'Rabbia & Attacco Irruento', items: ['Ira (Azione Bonus): Vantaggio prove/TS Forza, danni extra, resistenza Contundente/Pugnalata/Tagliente.', 'Attacco Irruento (2024): Vantaggio ai tiri per colpire in mischia con FOR questo turno; i nemici hanno Vantaggio contro di te fino al prossimo turno.'] },
      { title: 'Maestria nelle Armi & Difesa', items: ['Difesa Senza Armatura: CA = 10 + DES + COS (senza armatura; compatibile con Scudo).', 'Attacco Extra (Liv. 5+): 2 attacchi per azione Attacco.'] },
      { title: 'Note Sottoclasse & Istinto', items: ['Istinto Felino / Senso del Pericolo / Tratti di Sottoclasse (Liv. 3+).'] }
    ]
  },
  monaco: {
    title: 'Plancia del Monaco (2024)',
    kpis: [
      { label: 'ARTI MARZIALI', fn: (lvl) => lvl >= 17 ? '1d12' : lvl >= 11 ? '1d10' : lvl >= 5 ? '1d8' : '1d6' },
      { label: 'PUNTI FOCUS', fn: (lvl) => lvl >= 2 ? String(lvl) : '—' },
      { label: 'MOVIMENTO EXTRA', fn: (lvl) => lvl >= 18 ? '+9 m' : lvl >= 14 ? '+7,5 m' : lvl >= 10 ? '+6 m' : lvl >= 6 ? '+4,5 m' : lvl >= 2 ? '+3 m' : '0 m' }
    ],
    panels: [
      { title: 'Arti Marziali & Focus (2024)', items: ['Colpo Senz\'Armi: usa DES o FOR, dado Arti Marziali; Azione Bonus per 1 attacco senz\'armi.', 'Raffiche di Colpi (1 Focus): fino a 2 (o 3 da Liv. 10+) attacchi senz\'armi come Azione Bonus.', 'Passo del Vento / Difesa Paziente (1 Focus).'] },
      { title: 'Difesa & Deviare Attacchi', items: ['Difesa Senza Armatura: CA = 10 + DES + SAG (senza armatura né scudo).', 'Deviare Attacchi (2024): Reazione per ridurre danni da attacco; a 1 Focus puoi deviare anche contro altre creature.'] },
      { title: 'Note Sottoclasse & Disciplina', items: ['Tratti di Sottoclasse Monastica (Liv. 3+).'] }
    ]
  },
  guerriero: {
    title: 'Plancia del Guerriero (2024)',
    kpis: [
      { label: 'SECONDO FIATO', fn: (lvl) => lvl >= 10 ? '4' : lvl >= 4 ? '3' : '2' },
      { label: 'AZIONE IMPETUOSA', fn: (lvl) => lvl >= 17 ? '2 usi' : lvl >= 2 ? '1 uso' : '—' },
      { label: 'ATTACCHI / AZIONE', fn: (lvl) => lvl >= 20 ? '4' : lvl >= 11 ? '3' : lvl >= 5 ? '2' : '1' }
    ],
    panels: [
      { title: 'Secondo Fiato & Azione Impetuosa', items: ['Secondo Fiato: Azione Bonus per recuperare 1d10 + livello PF.', 'Azione Impetuosa (Liv. 2+): un\'azione aggiuntiva in questo turno (1/riposo breve o lungo).'] },
      { title: 'Maestria nelle Armi & Stili', items: ['Maestria nelle Armi (2024): usa le proprietà di Maestria delle armi in cui hai competenza.', 'Stile di Combattimento & Indomabile.'] },
      { title: 'Manovre / Note Sottoclasse', items: ['Dadi Superiorità / Magia / Tratti di Sottoclasse (Liv. 3+).'] }
    ]
  },
  ladro: {
    title: 'Plancia del Ladro (2024)',
    kpis: [
      { label: 'ATTACCO FURTIVO', fn: (lvl) => `${Math.ceil(lvl / 2)}d6` },
      { label: 'MAESTRIE ABILITÀ', fn: (lvl) => lvl >= 6 ? '4' : '2' },
      { label: 'SCHIVATA PRODIGIOSA', fn: (lvl) => lvl >= 5 ? 'Reazione' : '—' }
    ],
    panels: [
      { title: 'Attacco Furtivo & Colpo Scaltro (2024)', items: ['Attacco Furtivo: danni extra 1/turno con arma Accurata o a distanza se hai Vantaggio o un alleato entro 1,5 m dal bersaglio.', 'Colpo Scaltro (Liv. 5+): rinuncia a dadi di Attacco Furtivo per applicare effetti (Avvelenato, Disarmato, Ritirata).'] },
      { title: 'Azione Scaltra & Mira Stabile', items: ['Azione Scaltra (Liv. 2+): Azione Bonus per Corsa, Disimpegno o Nascondersi.', 'Mira Stabile (2024, Liv. 3+): Azione Bonus per ottenere Vantaggio al prossimo tiro per colpire riducendo la velocità a 0.'] },
      { title: 'Note Sottoclasse & Gergo', items: ['Gergo Ladresco & Tratti di Sottoclasse (Liv. 3+).'] }
    ]
  }
};

function getCompendium() {
  return window.DND_COMPENDIUM_2024 || {
    species: {},
    classes: {},
    backgrounds: {},
    feats: {},
    equipment: { weapons: [], items: [] },
    spells: []
  };
}

function resolveClassEntry(clsKey) {
  const classes = getCompendium().classes || {};
  if (!clsKey) return null;
  if (classes[clsKey]) return { key: clsKey, data: classes[clsKey] };
  const foundKey = Object.keys(classes).find((k) => k.toLowerCase() === String(clsKey).toLowerCase());
  return foundKey ? { key: foundKey, data: classes[foundKey] } : null;
}

function getAllFeatsCatalog() {
  const comp = getCompendium();
  return { ...(comp.feats || {}), ...EXTRA_FEATS_2024 };
}

function getAllWeaponsCatalog() {
  const comp = getCompendium();
  const fromComp = toArraySafe(comp.equipment && comp.equipment.weapons);
  const map = new Map();
  [...WEAPONS_2024, ...fromComp].forEach((w) => {
    if (!w || typeof w !== 'object') return;
    const n = toNameString(w.name, currentLang);
    if (n) map.set(n.toLowerCase(), { ...w, name: n });
  });
  return Array.from(map.values());
}

function getAllItemsCatalog() {
  const comp = getCompendium();
  const fromComp = toArraySafe(comp.equipment && comp.equipment.items);
  const map = new Map();
  [...ITEMS_2024, ...fromComp].forEach((it) => {
    if (!it || typeof it !== 'object') return;
    const n = toNameString(it.name, currentLang);
    if (n) map.set(n.toLowerCase(), { ...it, name: n });
  });
  return Array.from(map.values());
}

function getAllSpellsCatalog() {
  const comp = getCompendium();
  const fromComp = toArraySafe(comp.spells);
  const map = new Map();
  [...SPELLS_2024, ...fromComp].forEach((sp) => {
    if (!sp || typeof sp !== 'object') return;
    const n = toNameString(sp.name, currentLang);
    const lvl = Number(sp.level) || 0;
    if (n) map.set(`${lvl}_${n.toLowerCase()}`, { ...sp, name: n, level: lvl });
  });
  return Array.from(map.values());
}

function emptyCustomMods() {
  return {
    str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0,
    ac: 0, init: 0, hp: 0, speed: 0
  };
}

function createDefaultCharacterData(name = 'Personaggio Senza Nome') {
  const spells = {};
  for (let lvl = 0; lvl <= 9; lvl++) {
    spells[lvl] = {
      slotsTotal: 0,
      slotsUsed: 0,
      list: Array.from({ length: 6 }, () => ({ prepared: false, name: '', desc: '', pageRef: '' }))
    };
  }

  return {
    charName: name,
    charClass: '',
    charLevel: 1,
    charSubclass: '',
    customSubclassData: null,
    background: '',
    customBackgroundData: null,
    species: '',
    customSpeciesData: null,
    alignment: '',
    playerName: '',
    xp: 0,
    inspiration: false,
    scoresAutoAppliedFor: '',
    skillsAutoAppliedFor: '',
    spellsAutoAppliedFor: '',
    score_str: 10, score_dex: 10, score_con: 10,
    score_int: 10, score_wis: 10, score_cha: 10,
    prof_save_str: 0, prof_save_dex: 0, prof_save_con: 0,
    prof_save_int: 0, prof_save_wis: 0, prof_save_cha: 0,
    skill_athletics: 0, skill_acrobatics: 0, skill_stealth: 0, skill_sleight_of_hand: 0,
    skill_arcana: 0, skill_investigation: 0, skill_nature: 0, skill_religion: 0, skill_history: 0,
    skill_animal_handling: 0, skill_insight: 0, skill_medicine: 0, skill_perception: 0, skill_survival: 0,
    skill_deception: 0, skill_intimidation: 0, skill_performance: 0, skill_persuasion: 0,
    ac: 10,
    initiative: '+0',
    armorProtections: '',
    resistances: '',
    hpMax: 10,
    hpCurrent: 10,
    hpTemp: 0,
    hitDiceTotal: '1d8',
    hitDiceCurrent: '1',
    death_s1: false, death_s2: false, death_s3: false,
    death_f1: false, death_f2: false, death_f3: false,
    attacksNotes: '',
    vision: 'Normale',
    specialMovement: '',
    speed: '9 m',
    speedHour: '4,5 km',
    speedDay: '36 km',
    prof_armor_light: false, prof_armor_medium: false, prof_armor_heavy: false, prof_armor_shield: false,
    prof_wp_simple: false, prof_wp_martial: false,
    otherProficiencies: '',
    languages: 'Comune + 2 linguaggi standard a scelta',
    age: '', height: '', weight: '', eyes: '', skin: '', hair: '',
    size: 'Media', gender: '', faith: '',
    personalityTraits: '', ideals: '', bonds: '', flaws: '',
    appearance: '', portraitDataUrl: '', backstory: '',
    coin_pp: 0, coin_gp: 0, coin_ep: 0, coin_sp: 0, coin_cp: 0,
    magicItemsAttuned: '', treasure: '',
    spellcastingClass: '', spellAbility: '', sorceryPoints: '0 / 0',
    p3Mode: 'auto',
    martialTrackers: {
      rageActive: false,
      usedDice: [],
      customNote: ''
    },
    weaponsList: [],
    quickRefList: [],
    racialTraitsList: [],
    classFeaturesList: [],
    featsList: [],
    inventoryList: [],
    spells
  };
}

function getDeletedIdsSet() {
  try {
    const arr = JSON.parse(localStorage.getItem(DELETED_CHARS_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function markCharacterIdDeleted(id) {
  const set = getDeletedIdsSet();
  set.add(id);
  localStorage.setItem(DELETED_CHARS_KEY, JSON.stringify(Array.from(set)));
}

function unmarkCharacterIdDeleted(id) {
  const set = getDeletedIdsSet();
  set.delete(id);
  localStorage.setItem(DELETED_CHARS_KEY, JSON.stringify(Array.from(set)));
}

function loadArchive() {
  const deletedSet = getDeletedIdsSet();
  try {
    const raw = localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.characters && typeof parsed.characters === 'object') {
        Object.keys(parsed.characters).forEach((k) => {
          if (deletedSet.has(k)) delete parsed.characters[k];
        });
        const ids = Object.keys(parsed.characters);
        if (ids.length > 0) {
          if (!parsed.activeId || !parsed.characters[parsed.activeId]) {
            parsed.activeId = ids[0];
          }
          return parsed;
        }
      }
    }
  } catch (e) {
    console.warn('Errore lettura archivio:', e);
  }
  const firstId = 'char_' + Date.now();
  return {
    activeId: firstId,
    characters: { [firstId]: createDefaultCharacterData('Eroe di Waterdeep') }
  };
}

let archive = loadArchive();
let state = archive.characters[archive.activeId];
let currentLang = localStorage.getItem('dnd55e_lang') || 'it';
let activeInfoTarget = null;
let customEditorContext = null;

function saveArchive(syncCloud = false) {
  archive.characters[archive.activeId] = state;
  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archive));
  if (syncCloud) {
    scheduleFirebasePush();
  }
}

function getFirebaseBaseUrl() {
  return DEFAULT_FIREBASE_URL.replace(/\/+$/, '');
}

function updateSyncStatus(text, isError = false) {
  const el = document.getElementById('sync-status');
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? '#fca5a5' : '#a1a1aa';
}

// ============================================================================
// SINCRONIZZAZIONE FIREBASE REALTIME DATABASE
// ============================================================================
let firebasePushTimer = null;
function scheduleFirebasePush() {
  clearTimeout(firebasePushTimer);
  firebasePushTimer = setTimeout(() => {
    pushCharacterToFirebase(archive.activeId, state).catch(() => {});
  }, 800);
}

async function pushCharacterToFirebase(charId, charData) {
  if (!charId || !charData || getDeletedIdsSet().has(charId)) return;
  const base = getFirebaseBaseUrl();
  const payload = {
    ...charData,
    updatedAt: Date.now()
  };
  const res = await fetch(`${base}/characters/${encodeURIComponent(charId)}.json`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
}

async function deleteCharacterFromFirebase(charId) {
  if (!charId) return;
  const base = getFirebaseBaseUrl();
  await fetch(`${base}/characters/${encodeURIComponent(charId)}.json`, {
    method: 'DELETE'
  });
}

async function seedModularCompendiumToFirebase() {
  const base = getFirebaseBaseUrl();
  const comp = getCompendium();
  const branches = ['species', 'classes', 'backgrounds', 'feats', 'equipment', 'spells'];

  for (const branch of branches) {
    if (!comp[branch]) continue;
    const res = await fetch(`${base}/dnd_2024/${branch}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        version: comp.version || '2024.2.0',
        updatedAt: Date.now(),
        data: comp[branch]
      })
    });
    if (!res.ok) throw new Error(`Errore ramo dnd_2024/${branch} (HTTP ${res.status})`);
  }
  localStorage.setItem(RULES_CACHE_KEY, JSON.stringify({
    version: comp.version || '2024.2.0',
    savedAt: Date.now()
  }));
}

async function syncWithFirebaseCloud(forceFull = false) {
  const base = getFirebaseBaseUrl();
  updateSyncStatus('Sincronizzazione Cloud...');
  try {
    const deletedSet = getDeletedIdsSet();
    const res = await fetch(`${base}/characters.json`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const remoteChars = await res.json();

    if (remoteChars && typeof remoteChars === 'object') {
      for (const [id, rChar] of Object.entries(remoteChars)) {
        if (!rChar || typeof rChar !== 'object') continue;
        if (deletedSet.has(id)) {
          await deleteCharacterFromFirebase(id).catch(() => {});
          continue;
        }
        const localChar = archive.characters[id];
        if (!localChar || (rChar.updatedAt || 0) > (localChar.updatedAt || 0)) {
          archive.characters[id] = { ...createDefaultCharacterData(), ...rChar };
        }
      }
    }

    const ids = Object.keys(archive.characters);
    if (ids.length === 0) {
      const newId = 'char_' + Date.now();
      archive.activeId = newId;
      archive.characters[newId] = createDefaultCharacterData('Eroe di Waterdeep');
    } else if (!archive.characters[archive.activeId]) {
      archive.activeId = ids[0];
    }
    state = archive.characters[archive.activeId];

    if (forceFull) {
      await seedModularCompendiumToFirebase();
    }
    await pushCharacterToFirebase(archive.activeId, state);

    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archive));
    renderCharacterSelect();
    applyStateToUI();
    const now = new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    updateSyncStatus(`Cloud sincronizzato • ${now}`);
  } catch (err) {
    console.warn('Sync Firebase:', err);
    updateSyncStatus('Cloud non raggiungibile (Locale attivo)', true);
  }
}

// ============================================================================
// GESTIONE MULTI-PERSONAGGIO
// ============================================================================
function renderCharacterSelect() {
  const sel = document.getElementById('select-character');
  if (!sel) return;
  sel.innerHTML = '';
  Object.entries(archive.characters).forEach(([id, ch]) => {
    const opt = document.createElement('option');
    opt.value = id;
    const nm = (ch.charName || 'Personaggio Senza Nome').trim();
    const resolved = resolveClassEntry(ch.charClass);
    const clLabel = resolved ? (toNameString(resolved.data.name, currentLang) || resolved.key) : (ch.charClass || '');
    const cl = clLabel ? `${clLabel} Lv.${ch.charLevel || 1}` : `Lv.${ch.charLevel || 1}`;
    opt.textContent = `${nm} (${cl})`;
    if (id === archive.activeId) opt.selected = true;
    sel.appendChild(opt);
  });
}

function createNewCharacter() {
  saveArchive(false);
  const newId = 'char_' + Date.now();
  unmarkCharacterIdDeleted(newId);
  const idx = Object.keys(archive.characters).length + 1;
  const fresh = createDefaultCharacterData(`Avventuriero ${idx}`);
  archive.characters[newId] = fresh;
  archive.activeId = newId;
  state = fresh;
  saveArchive(false);
  renderCharacterSelect();
  applyStateToUI();
}

async function deleteCurrentCharacter() {
  const idToDelete = archive.activeId;
  if (!idToDelete) return;
  const chName = (state.charName || 'Personaggio Senza Nome').trim();
  const ok = confirm(`Vuoi eliminare DEFINITIVAMENTE "${chName}" sia da questo dispositivo che dal database Firebase Cloud?`);
  if (!ok) return;

  markCharacterIdDeleted(idToDelete);
  delete archive.characters[idToDelete];

  const remainingIds = Object.keys(archive.characters);
  if (remainingIds.length === 0) {
    const fallbackId = 'char_' + Date.now();
    unmarkCharacterIdDeleted(fallbackId);
    archive.characters[fallbackId] = createDefaultCharacterData('Nuovo Personaggio');
    archive.activeId = fallbackId;
  } else {
    archive.activeId = remainingIds[0];
  }
  state = archive.characters[archive.activeId];
  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archive));

  renderCharacterSelect();
  applyStateToUI();
  updateSyncStatus('Eliminazione dal Cloud...');

  try {
    await deleteCharacterFromFirebase(idToDelete);
    await pushCharacterToFirebase(archive.activeId, state);
    updateSyncStatus('Scheda eliminata dal Cloud');
  } catch (e) {
    console.warn('Errore delete cloud:', e);
    updateSyncStatus('Eliminata in locale', true);
  }
}

// ============================================================================
// POPOLAMENTO SELETTORI CLASSI, SOTTOCLASSI, SPECIE, BACKGROUND & DATALIST
// ============================================================================
function populateDropdownsAndDatalists() {
  const comp = getCompendium();

  const classSel = document.getElementById('select-class');
  if (classSel) {
    const prev = state.charClass || '';
    classSel.innerHTML = '<option value="">— Scegli Classe —</option>';
    Object.entries(comp.classes || {}).forEach(([key, cls]) => {
      if (!cls || typeof cls !== 'object') return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = toNameString(cls.name, currentLang) || key;
      classSel.appendChild(opt);
    });
    classSel.value = prev;
  }

  populateSubclassesDropdown();

  const bgSel = document.getElementById('select-background');
  if (bgSel) {
    const prev = state.background || '';
    bgSel.innerHTML = '<option value="">— Scegli Background —</option>';
    Object.entries(comp.backgrounds || {}).forEach(([key, bg]) => {
      if (!bg || typeof bg !== 'object') return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = toNameString(bg.name, currentLang) || key;
      bgSel.appendChild(opt);
    });
    if (prev && !comp.backgrounds?.[prev] && prev !== '__custom__') {
      const opt = document.createElement('option');
      opt.value = prev;
      opt.textContent = prev;
      bgSel.appendChild(opt);
    }
    const customBgOpt = document.createElement('option');
    customBgOpt.value = '__custom__';
    customBgOpt.textContent = '✨ Background Personalizzato...';
    bgSel.appendChild(customBgOpt);
    bgSel.value = prev;
  }

  const spSel = document.getElementById('select-species');
  if (spSel) {
    const prev = state.species || '';
    spSel.innerHTML = '<option value="">— Scegli Razza / Specie —</option>';
    Object.entries(comp.species || {}).forEach(([key, sp]) => {
      if (!sp || typeof sp !== 'object') return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = toNameString(sp.name, currentLang) || key;
      spSel.appendChild(opt);
    });
    if (prev && !comp.species?.[prev] && prev !== '__custom__') {
      const opt = document.createElement('option');
      opt.value = prev;
      opt.textContent = prev;
      spSel.appendChild(opt);
    }
    const customSpOpt = document.createElement('option');
    customSpOpt.value = '__custom__';
    customSpOpt.textContent = '✨ Razza / Specie Personalizzata...';
    spSel.appendChild(customSpOpt);
    spSel.value = prev;
  }

  const alignSel = document.getElementById('select-alignment');
  if (alignSel && state.alignment) {
    const exists = Array.from(alignSel.options).some((o) => o.value === state.alignment);
    if (!exists) {
      const customOpt = document.createElement('option');
      customOpt.value = state.alignment;
      customOpt.textContent = `${state.alignment} (Custom)`;
      alignSel.insertBefore(customOpt, alignSel.querySelector('option[value="__custom__"]'));
    }
    alignSel.value = state.alignment;
  }

  const wpList = document.getElementById('list-weapons');
  if (wpList) {
    wpList.innerHTML = '';
    getAllWeaponsCatalog().forEach((w) => {
      const opt = document.createElement('option');
      opt.value = w.name;
      wpList.appendChild(opt);
    });
  }

  const itemList = document.getElementById('list-items');
  if (itemList) {
    itemList.innerHTML = '';
    getAllItemsCatalog().forEach((it) => {
      const opt = document.createElement('option');
      opt.value = it.name;
      itemList.appendChild(opt);
    });
  }

  const featList = document.getElementById('list-feats');
  if (featList) {
    featList.innerHTML = '';
    Object.values(getAllFeatsCatalog()).forEach((f) => {
      const n = toNameString(f?.name, currentLang);
      if (!n) return;
      const opt = document.createElement('option');
      opt.value = n;
      featList.appendChild(opt);
    });
  }

  const cfList = document.getElementById('list-class-features');
  if (cfList) {
    cfList.innerHTML = '';
    Object.values(comp.classes || {}).forEach((cls) => {
      if (!cls || typeof cls !== 'object') return;
      toArraySafe(cls.features).forEach((f) => {
        const n = toNameString(f?.name, currentLang);
        if (!n) return;
        const opt = document.createElement('option');
        opt.value = n;
        cfList.appendChild(opt);
      });
      if (cls.subclasses && typeof cls.subclasses === 'object') {
        Object.values(cls.subclasses).forEach((sub) => {
          if (!sub || typeof sub !== 'object') return;
          toArraySafe(sub.features).forEach((sf) => {
            const n = toNameString(sf?.name, currentLang);
            if (!n) return;
            const opt = document.createElement('option');
            opt.value = n;
            cfList.appendChild(opt);
          });
        });
      }
    });
  }

  const qrList = document.getElementById('list-all-abilities');
  if (qrList) {
    qrList.innerHTML = '';
    Object.values(getAllFeatsCatalog()).forEach((f) => {
      const n = toNameString(f?.name, currentLang);
      if (!n) return;
      const opt = document.createElement('option');
      opt.value = n;
      qrList.appendChild(opt);
    });
    Object.values(comp.classes || {}).forEach((cls) => {
      if (!cls || typeof cls !== 'object') return;
      toArraySafe(cls.features).forEach((f) => {
        const n = toNameString(f?.name, currentLang);
        if (!n) return;
        const opt = document.createElement('option');
        opt.value = n;
        qrList.appendChild(opt);
      });
    });
  }
}

function populateSubclassesDropdown() {
  const subSel = document.getElementById('select-subclass');
  if (!subSel) return;
  const prev = state.charSubclass || '';
  const lvl = Math.max(1, Math.min(20, parseInt(state.charLevel, 10) || 1));
  subSel.innerHTML = `<option value="">${lvl < 3 ? '— Sottoclasse (Liv. 3+, anteprima) —' : '— Scegli Sottoclasse —'}</option>`;

  const resolved = resolveClassEntry(state.charClass);
  const subclasses = resolved?.data?.subclasses;
  if (subclasses && typeof subclasses === 'object') {
    Object.entries(subclasses).forEach(([key, sub]) => {
      if (!sub || typeof sub !== 'object') return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = toNameString(sub.name, currentLang) || key;
      subSel.appendChild(opt);
    });
  }

  if (prev && prev !== '__custom__' && !subclasses?.[prev]) {
    const opt = document.createElement('option');
    opt.value = prev;
    opt.textContent = `${prev} (Custom)`;
    subSel.appendChild(opt);
  }

  const customSubOpt = document.createElement('option');
  customSubOpt.value = '__custom__';
  customSubOpt.textContent = '✨ Sottoclasse Personalizzata...';
  subSel.appendChild(customSubOpt);

  subSel.value = prev;
}

// ============================================================================
// POPOLAMENTO AUTOMATICO RIFERIMENTO RAPIDO IN BATTAGLIA
// ============================================================================
function buildCombatQuickRef(clsKey, subKey, lvl, classFeats, subFeats) {
  const items = [];
  const cLow = (clsKey || '').toLowerCase();

  const combatKeywords = [
    'attacco furtivo', 'azione scaltra', 'mira stabile', 'schivata prodigiosa', 'colpo scaltro',
    'ira', 'frenesia', 'attacco irruento', 'attacco extra',
    'secondo fiato', 'azione impetuosa', 'manovre', 'critico migliorato', 'arma vincolata',
    'raffiche di colpi', 'passo del vento', 'difesa paziente', 'deviare attacchi',
    'imposizione delle mani', 'incanalare divinità', 'voto di castigo', 'arma sacra',
    'predatore dell\'ombra', 'compagno primordiale', 'colpi fatati',
    'ispirazione bardica', 'parole taglienti', 'mantello dell\'ispirazione',
    'fonte di stregoneria', 'guardia arcana', 'presagio', 'modellare incantesimi'
  ];

  const allFeats = [...(classFeats || []), ...(subFeats || [])];
  allFeats.forEach((f) => {
    const nLow = (f.name || '').toLowerCase();
    if (combatKeywords.some((kw) => nLow.includes(kw))) {
      items.push({
        name: f.name,
        source: f.source || cLow,
        desc: f.desc || '',
        pageRef: f.pageRef || 'PHB 2024',
        isOfficial: true,
        isAutoCombat: true,
        uses: [false, false, false],
        mods: emptyCustomMods()
      });
    }
  });

  if (items.length < 3 && Array.isArray(classFeats)) {
    classFeats.slice(0, 4).forEach((f) => {
      if (!items.some((x) => x.name.toLowerCase() === f.name.toLowerCase())) {
        items.push({
          name: f.name,
          source: f.source || cLow,
          desc: f.desc || '',
          pageRef: f.pageRef || 'PHB 2024',
          isOfficial: true,
          isAutoCombat: true,
          uses: [false, false, false],
          mods: emptyCustomMods()
        });
      }
    });
  }

  return items.slice(0, 6);
}

// ============================================================================
// AUTOCOMPILAZIONE INCANTESIMI, TRUcchetti E SLOT PER CLASSE & LIVELLO
// ============================================================================
function applyClassSpellcastingPreset(clsKey, lvl, clsObj) {
  const cLow = (clsKey || '').toLowerCase();
  const cfg = CLASS_SPELLCASTING_CONFIG_2024[cLow];
  const spellCatalog = getAllSpellsCatalog();

  if (!cfg) {
    state.spellcastingClass = '';
    state.spellAbility = '';
    return;
  }

  const clsLabel = toNameString(clsObj?.name, currentLang) || cLow;
  state.spellcastingClass = clsLabel;
  state.spellAbility = cfg.ability;

  const scClassEl = document.querySelector('[data-field="spellcastingClass"]');
  const scAbEl = document.querySelector('[data-field="spellAbility"]');
  if (scClassEl) scClassEl.value = state.spellcastingClass;
  if (scAbEl) scAbEl.value = state.spellAbility;

  const computedSlots = computeSlotsForClassLevel(cfg.role, lvl);
  for (let sLvl = 1; sLvl <= 9; sLvl++) {
    if (!state.spells[sLvl]) {
      state.spells[sLvl] = {
        slotsTotal: 0,
        slotsUsed: 0,
        list: Array.from({ length: 6 }, () => ({ prepared: false, name: '', desc: '', pageRef: '' }))
      };
    }
    state.spells[sLvl].slotsTotal = computedSlots[sLvl] || 0;
  }

  const maxSpellLevel = cfg.role === 'pact'
    ? (lvl >= 9 ? 5 : (lvl >= 7 ? 4 : (lvl >= 5 ? 3 : (lvl >= 3 ? 2 : 1))))
    : (cfg.role === 'half' ? Math.min(5, Math.ceil(lvl / 4) + 1) : Math.min(9, Math.ceil(lvl / 2)));

  // Popola Trucchetti (livello 0) se la lista è vuota o auto-popolata in precedenza
  if (cfg.cantrips && cfg.cantrips.length > 0 && lvl >= 1) {
    if (!state.spells[0]) {
      state.spells[0] = {
        slotsTotal: 0,
        slotsUsed: 0,
        list: Array.from({ length: 6 }, () => ({ prepared: false, name: '', desc: '', pageRef: '' }))
      };
    }
    const cantripCount = lvl >= 10 ? 4 : (lvl >= 4 ? 3 : cfg.cantrips.length);
    const chosenCantrips = cfg.cantrips.slice(0, cantripCount);
    chosenCantrips.forEach((cName, idx) => {
      if (!state.spells[0].list[idx]) {
        state.spells[0].list[idx] = { prepared: false, name: '', desc: '', pageRef: '' };
      }
      if (!state.spells[0].list[idx].name || state.spells[0].list[idx].isAutoSpell) {
        const found = spellCatalog.find((x) => x.level === 0 && x.name.toLowerCase() === cName.toLowerCase());
        state.spells[0].list[idx] = {
          prepared: true,
          name: cName,
          desc: found?.desc || '',
          pageRef: found?.pageRef || 'PHB 2024',
          isOfficial: true,
          isAutoSpell: true
        };
      }
    });
  }

  // Popola Incantesimi fino al livello d'incantesimo disponibile per il livello del PG
  for (let spLvl = 1; spLvl <= Math.max(1, maxSpellLevel); spLvl++) {
    const recList = cfg.spellsByLevel?.[spLvl];
    if (!recList || !recList.length) continue;
    if (!state.spells[spLvl]) {
      state.spells[spLvl] = {
        slotsTotal: computedSlots[spLvl] || 0,
        slotsUsed: 0,
        list: Array.from({ length: 6 }, () => ({ prepared: false, name: '', desc: '', pageRef: '' }))
      };
    }
    recList.forEach((spName, idx) => {
      if (!state.spells[spLvl].list[idx]) {
        state.spells[spLvl].list[idx] = { prepared: false, name: '', desc: '', pageRef: '' };
      }
      if (!state.spells[spLvl].list[idx].name || state.spells[spLvl].list[idx].isAutoSpell) {
        const found = spellCatalog.find((x) => x.level === spLvl && x.name.toLowerCase() === spName.toLowerCase());
        state.spells[spLvl].list[idx] = {
          prepared: true,
          name: spName,
          desc: found?.desc || '',
          pageRef: found?.pageRef || 'PHB 2024',
          isOfficial: true,
          isAutoSpell: true
        };
      }
    });
  }

  state.spellsAutoAppliedFor = `${cLow}_${lvl}`;
  renderSpellsGrid();
}

// ============================================================================
// AUTOCOMPILAZIONE DA COMPENDIO 2024 (STATS, COMPETENZE, MAESTRIE, PF, MAGIA)
// ============================================================================
function applyClassPresetStatsAndSkills(clsKey, lvl, clsObj) {
  const cLow = (clsKey || '').toLowerCase();
  const baseScores = CLASS_BASE_SCORES_2024[cLow];
  const allAreDefault10 = ['str', 'dex', 'con', 'int', 'wis', 'cha'].every(
    (s) => (parseInt(state[`score_${s}`], 10) || 10) === 10
  );

  if (baseScores && (allAreDefault10 || state.scoresAutoAppliedFor !== cLow)) {
    ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach((s) => {
      if (typeof baseScores[s] === 'number') {
        state[`score_${s}`] = baseScores[s];
        const inp = document.querySelector(`[data-field="score_${s}"]`);
        if (inp) inp.value = baseScores[s];
      }
    });
    state.scoresAutoAppliedFor = cLow;
  }

  const skillCfg = CLASS_RECOMMENDED_SKILLS_2024[cLow];
  if (skillCfg) {
    const allSkillsZero = ALL_SKILLS.every((sk) => (parseInt(state[`skill_${sk}`], 10) || 0) === 0);
    if (allSkillsZero || state.skillsAutoAppliedFor !== `${cLow}_${lvl}`) {
      ALL_SKILLS.forEach((sk) => {
        state[`skill_${sk}`] = 0;
      });
      (skillCfg.prof || []).forEach((sk) => {
        state[`skill_${sk}`] = 1;
      });
      (skillCfg.exp || []).forEach((sk) => {
        state[`skill_${sk}`] = 2;
      });
      if (lvl >= 6 && Array.isArray(skillCfg.expLevel6)) {
        skillCfg.expLevel6.forEach((sk) => {
          state[`skill_${sk}`] = 2;
        });
      }
      state.skillsAutoAppliedFor = `${cLow}_${lvl}`;

      document.querySelectorAll('.prof-dot[data-prof-field^="skill_"]').forEach((btn) => {
        const pf = btn.dataset.profField;
        btn.dataset.state = String(parseInt(state[pf], 10) || 0);
      });
    }
  }

  const dieMatch = String(clsObj?.hitDie || 'd8').match(/d(\d+)/i);
  const dieMax = dieMatch ? parseInt(dieMatch[1], 10) : 8;
  const dieAvg = Math.floor(dieMax / 2) + 1;
  const conMod = abilityModFromScore(parseInt(state.score_con, 10) || 10);
  const calcHpMax = Math.max(1, (dieMax + conMod) + Math.max(0, lvl - 1) * (dieAvg + conMod));

  state.hpMax = calcHpMax;
  state.hpCurrent = calcHpMax;
  const hpMaxEl = document.getElementById('input-hp-max');
  const hpCurEl = document.getElementById('input-hp-current');
  if (hpMaxEl) hpMaxEl.value = calcHpMax;
  if (hpCurEl) hpCurEl.value = calcHpMax;

  applyClassSpellcastingPreset(clsKey, lvl, clsObj);
}

function syncClassFeaturesFromCompendium() {
  const lvl = Math.max(1, Math.min(20, parseInt(state.charLevel, 10) || 1));
  const subKey = state.charSubclass;
  const resolved = resolveClassEntry(state.charClass);

  if (!resolved) {
    renderClassFeaturesList();
    return;
  }

  const clsObj = resolved.data;
  applyClassPresetStatsAndSkills(resolved.key, lvl, clsObj);

  if (clsObj.hitDie) {
    state.hitDiceTotal = `${lvl}${clsObj.hitDie}`;
    state.hitDiceCurrent = String(lvl);
  }

  if (clsObj.proficiencies) {
    if (Array.isArray(clsObj.proficiencies.armor)) {
      state.prof_armor_light = clsObj.proficiencies.armor.includes('light');
      state.prof_armor_medium = clsObj.proficiencies.armor.includes('medium');
      state.prof_armor_heavy = clsObj.proficiencies.armor.includes('heavy');
      state.prof_armor_shield = clsObj.proficiencies.armor.includes('shield');
    }
    if (Array.isArray(clsObj.proficiencies.weapons)) {
      state.prof_wp_simple = clsObj.proficiencies.weapons.includes('simple');
      state.prof_wp_martial = clsObj.proficiencies.weapons.includes('martial');
    }
    if (clsObj.proficiencies.tools) {
      state.otherProficiencies = clsObj.proficiencies.tools;
    }
  }

  if (clsObj.specialLanguage && !state.languages.includes(clsObj.specialLanguage)) {
    state.languages = `${state.languages}, ${clsObj.specialLanguage}`;
  }

  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach((s) => {
    state[`prof_save_${s}`] = 0;
  });
  toArraySafe(clsObj.saves).forEach((s) => {
    state[`prof_save_${s}`] = 1;
  });

  const clsLabel = toNameString(clsObj.name, currentLang) || resolved.key;
  const manualFeatures = toArraySafe(clsObj.features)
    .filter((f) => f && (f.level || 1) <= lvl)
    .map((f) => ({
      name: toNameString(f.name, currentLang) || 'Privilegio',
      level: `Liv. ${f.level || 1}`,
      source: clsLabel,
      desc: f.desc || '',
      pageRef: f.pageRef || clsObj.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      isOfficial: true,
      mods: emptyCustomMods()
    }));

  let subFeatures = [];
  if (subKey && subKey !== '__custom__' && clsObj.subclasses?.[subKey]) {
    const subObj = clsObj.subclasses[subKey];
    const subTitle = toNameString(subObj.name, currentLang) || subKey;
    const allSubFeats = toArraySafe(subObj.features);
    const unlocked = allSubFeats.filter((sf) => sf && (sf.level || 3) <= lvl);
    const listToShow = unlocked.length > 0 ? unlocked : allSubFeats.slice(0, 1);
    subFeatures = listToShow.map((sf) => ({
      name: toNameString(sf.name, currentLang) || 'Privilegio Sottoclasse',
      level: `Liv. ${sf.level || 3}`,
      source: subTitle,
      desc: sf.desc || '',
      pageRef: sf.pageRef || subObj.pageRef || clsObj.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      isOfficial: true,
      mods: emptyCustomMods()
    }));
  }

  const customOrExtra = toArraySafe(state.classFeaturesList).filter((item) => !item.isOfficial);
  const combined = [...manualFeatures, ...subFeatures, ...customOrExtra];

  const seen = new Set();
  state.classFeaturesList = combined.filter((item) => {
    const key = (item.name || '').trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const manualQuickRef = toArraySafe(state.quickRefList).filter((q) => !q.isAutoCombat);
  const autoQuickRef = buildCombatQuickRef(resolved.key, subKey, lvl, manualFeatures, subFeatures);
  state.quickRefList = [...autoQuickRef, ...manualQuickRef];

  renderClassFeaturesList();
  renderQuickRefList();
}

function applySpeciesFromCompendium(spKeyOrCustom) {
  const comp = getCompendium();

  if (spKeyOrCustom === '__custom__') {
    openCustomEditor({
      target: 'species',
      badge: 'RAZZA / SPECIE CUSTOM',
      heading: 'Crea Razza o Specie Personalizzata',
      subtitleDefault: 'Specie Custom',
      initialData: state.customSpeciesData || {}
    });
    return;
  }

  const sp = comp.species?.[spKeyOrCustom];
  if (!sp) return;

  state.species = spKeyOrCustom;
  state.customSpeciesData = null;
  if (sp.speed) state.speed = sp.speed;
  if (sp.vision) state.vision = sp.vision;
  if (sp.size) state.size = sp.size;
  if (sp.languages) state.languages = sp.languages;

  const spLabel = toNameString(sp.name, currentLang) || spKeyOrCustom;
  const newTraits = toArraySafe(sp.traitsList).map((t) => ({
    name: toNameString(t.name, currentLang) || 'Tratto',
    source: spLabel,
    desc: t.desc || '',
    pageRef: t.pageRef || sp.pageRef || 'Manuale del Giocatore 2024 (PHB)',
    isOfficial: true,
    mods: emptyCustomMods()
  }));

  const existingCustomTraits = toArraySafe(state.racialTraitsList).filter((t) => !t.isOfficial);
  state.racialTraitsList = [...newTraits, ...existingCustomTraits];

  renderRacialTraitsList();
  recalculateAllStats();
  saveArchive(false);
}

function applyBackgroundFromCompendium(bgKeyOrCustom) {
  const comp = getCompendium();

  if (bgKeyOrCustom === '__custom__') {
    openCustomEditor({
      target: 'background',
      badge: 'BACKGROUND CUSTOM',
      heading: 'Crea Background Personalizzato',
      subtitleDefault: 'Background Custom',
      initialData: state.customBackgroundData || {}
    });
    return;
  }

  const bg = comp.backgrounds?.[bgKeyOrCustom];
  if (!bg) return;

  state.background = bgKeyOrCustom;
  state.customBackgroundData = null;

  if (bg.tools && !state.otherProficiencies.includes(bg.tools)) {
    state.otherProficiencies = state.otherProficiencies ? `${state.otherProficiencies}; ${bg.tools}` : bg.tools;
  }

  const bgLabel = toNameString(bg.name, currentLang) || bgKeyOrCustom;
  const originFeat = bg.originFeat;
  const existingCustomFeats = toArraySafe(state.featsList).filter((f) => !f.isOfficial);

  const featsArr = [...existingCustomFeats];
  if (originFeat) {
    featsArr.unshift({
      name: toNameString(originFeat.name, currentLang) || 'Talento di Origine',
      source: `Origine • ${bgLabel}`,
      desc: originFeat.desc || '',
      pageRef: originFeat.pageRef || bg.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      isOfficial: true,
      mods: emptyCustomMods()
    });
  }
  state.featsList = featsArr;

  renderFeatsList();
  recalculateAllStats();
  saveArchive(false);
}

// ============================================================================
// CALCOLO MODIFICATORI CUSTOM & STATISTICHE
// ============================================================================
function collectActiveCustomModifiers() {
  const total = emptyCustomMods();

  const addMods = (mods) => {
    if (!mods) return;
    Object.keys(total).forEach((k) => {
      total[k] += Number(mods[k]) || 0;
    });
  };

  if (state.customSpeciesData?.mods) addMods(state.customSpeciesData.mods);
  if (state.customBackgroundData?.mods) addMods(state.customBackgroundData.mods);
  if (state.customSubclassData?.mods) addMods(state.customSubclassData.mods);

  toArraySafe(state.racialTraitsList).forEach((it) => { if (!it.isOfficial) addMods(it.mods); });
  toArraySafe(state.classFeaturesList).forEach((it) => { if (!it.isOfficial) addMods(it.mods); });
  toArraySafe(state.featsList).forEach((it) => { if (!it.isOfficial) addMods(it.mods); });
  toArraySafe(state.quickRefList).forEach((it) => { if (!it.isOfficial) addMods(it.mods); });

  toArraySafe(state.inventoryList).forEach((it) => {
    if (!it.isOfficial && it.equipped) addMods(it.mods);
  });

  return total;
}

function getEffectiveScore(statKey, activeMods) {
  const base = parseInt(state[`score_${statKey}`], 10) || 10;
  const modBonus = activeMods ? (activeMods[statKey] || 0) : 0;
  return Math.max(1, Math.min(30, base + modBonus));
}

function abilityModFromScore(score) {
  return Math.floor((score - 10) / 2);
}

function formatMod(num) {
  return num >= 0 ? `+${num}` : `${num}`;
}

function recalculateACFromInventory(activeMods) {
  const mods = activeMods || collectActiveCustomModifiers();
  const dexMod = abilityModFromScore(getEffectiveScore('dex', mods));
  const conMod = abilityModFromScore(getEffectiveScore('con', mods));
  const wisMod = abilityModFromScore(getEffectiveScore('wis', mods));

  let armorBase = null;
  let armorMaxDex = 99;
  let armorLabel = '';
  let shieldBonus = 0;
  const wornLabels = [];

  toArraySafe(state.inventoryList).forEach((item) => {
    if (!item.equipped) return;
    const nLow = (item.name || '').toLowerCase();
    const kind = item.kind || 'gear';

    if (kind === 'shield' || nLow.includes('scudo')) {
      const b = Number(item.acBonus) || 2;
      shieldBonus += b;
      wornLabels.push(`${item.name} (+${b} CA)`);
    } else if (kind === 'light' || nLow.includes('cuoio')) {
      const base = Number(item.acBase) || (nLow.includes('borchiato') ? 12 : 11);
      if (armorBase === null || base > armorBase) {
        armorBase = base;
        armorMaxDex = 99;
        armorLabel = `${item.name} (${base} + DES)`;
      }
    } else if (kind === 'medium' || nLow.includes('maglia') || nLow.includes('corazza') || nLow.includes('scaglie')) {
      const base = Number(item.acBase) || (nLow.includes('piastre') ? 18 : nLow.includes('mezza') ? 15 : nLow.includes('scaglie') ? 14 : 13);
      if (armorBase === null || base > armorBase) {
        armorBase = base;
        armorMaxDex = 2;
        armorLabel = `${item.name} (${base} + DES max 2)`;
      }
    } else if (kind === 'heavy') {
      const base = Number(item.acBase) || 16;
      if (armorBase === null || base > armorBase) {
        armorBase = base;
        armorMaxDex = 0;
        armorLabel = `${item.name} (${base} fissa)`;
      }
    }
  });

  let calcAc = 10 + dexMod;
  let descAc = `Nessuna armatura (10 + DES ${formatMod(dexMod)})`;

  if (armorBase !== null) {
    const usedDex = Math.min(dexMod, armorMaxDex);
    calcAc = armorBase + usedDex;
    descAc = armorLabel;
  } else {
    if (state.charClass === 'barbaro') {
      const barbAc = 10 + dexMod + conMod;
      if (barbAc > calcAc) {
        calcAc = barbAc;
        descAc = `Difesa Senza Armatura Barbaro (10 + DES + COS)`;
      }
    } else if (state.charClass === 'monaco' && shieldBonus === 0) {
      const monkAc = 10 + dexMod + wisMod;
      if (monkAc > calcAc) {
        calcAc = monkAc;
        descAc = `Difesa Senza Armatura Monaco (10 + DES + SAG)`;
      }
    }
  }

  calcAc += shieldBonus + (mods.ac || 0);
  if (mods.ac) descAc += ` • Mod. Custom (${formatMod(mods.ac)} CA)`;

  state.ac = calcAc;
  const acInput = document.getElementById('input-ac');
  if (acInput) acInput.value = calcAc;

  const protEl = document.getElementById('textarea-armor-protections');
  if (protEl && (!protEl.value.trim() || protEl.dataset.autoGenerated === '1')) {
    const parts = [descAc, ...wornLabels].filter(Boolean);
    protEl.value = parts.join(' • ');
    protEl.dataset.autoGenerated = '1';
    state.armorProtections = protEl.value;
  }
}

function recalculateSpeeds(activeMods) {
  const mods = activeMods || collectActiveCustomModifiers();
  const spKey = state.species;
  const comp = getCompendium();

  let baseMeters = 9;
  if (state.customSpeciesData?.speed) {
    const parsed = parseFloat(String(state.customSpeciesData.speed).replace(',', '.'));
    if (!Number.isNaN(parsed)) baseMeters = parsed;
  } else if (comp.species?.[spKey]?.speed) {
    const parsed = parseFloat(String(comp.species[spKey].speed).replace(',', '.'));
    if (!Number.isNaN(parsed)) baseMeters = parsed;
  } else if (state.speed) {
    const parsed = parseFloat(String(state.speed).replace(',', '.'));
    if (!Number.isNaN(parsed)) baseMeters = parsed;
  }

  let extraMeters = mods.speed || 0;
  if (state.charClass === 'monaco' && (parseInt(state.charLevel, 10) || 1) >= 2) {
    const lvl = parseInt(state.charLevel, 10) || 1;
    extraMeters += lvl >= 18 ? 9 : lvl >= 14 ? 7.5 : lvl >= 10 ? 6 : lvl >= 6 ? 4.5 : 3;
  }

  const finalMeters = Math.max(0, baseMeters + extraMeters);
  const fmtM = String(finalMeters).replace('.', ',');
  const perHour = (finalMeters * 0.5).toFixed(1).replace('.', ',');
  const perDay = (finalMeters * 4).toFixed(0);

  state.speed = `${fmtM} m`;
  state.speedHour = `${perHour} km`;
  state.speedDay = `${perDay} km`;

  const spEl = document.getElementById('input-speed');
  const hrEl = document.getElementById('input-speed-hour');
  const dyEl = document.getElementById('input-speed-day');
  if (spEl) spEl.value = state.speed;
  if (hrEl) hrEl.value = state.speedHour;
  if (dyEl) dyEl.value = state.speedDay;
}

function recalculateAllStats() {
  const mods = collectActiveCustomModifiers();
  const lvl = Math.max(1, Math.min(20, parseInt(state.charLevel, 10) || 1));
  const profBonus = Math.ceil(lvl / 4) + 1;

  const profEl = document.getElementById('prof-bonus');
  if (profEl) profEl.textContent = formatMod(profBonus);

  const nextXpEl = document.getElementById('input-next-xp');
  if (nextXpEl) nextXpEl.value = XP_NEXT_LEVEL[lvl] ?? 'MAX';

  const effMods = {};
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].forEach((stat) => {
    const effScore = getEffectiveScore(stat, mods);
    const mod = abilityModFromScore(effScore);
    effMods[stat] = mod;

    const modBox = document.getElementById(`mod-${stat}`);
    if (modBox) modBox.textContent = formatMod(mod);

    const saveProf = parseInt(state[`prof_save_${stat}`], 10) || 0;
    const saveVal = mod + (saveProf > 0 ? profBonus : 0);
    const saveEl = document.getElementById(`val-save-${stat}`);
    if (saveEl) saveEl.textContent = formatMod(saveVal);
  });

  ALL_SKILLS.forEach((sk) => {
    const li = document.querySelector(`[data-skill="${sk}"]`);
    const stat = li?.dataset.stat || 'dex';
    const baseMod = effMods[stat] ?? 0;
    const pState = parseInt(state[`skill_${sk}`], 10) || 0;
    let total = baseMod;
    if (pState === 1) total += profBonus;
    else if (pState === 2) total += profBonus * 2;
    const el = document.getElementById(`val-skill-${sk}`);
    if (el) el.textContent = formatMod(total);
  });

  const percVal = 10 + (effMods.wis ?? 0) + ((parseInt(state.skill_perception, 10) || 0) === 1 ? profBonus : (parseInt(state.skill_perception, 10) || 0) === 2 ? profBonus * 2 : 0);
  const invVal = 10 + (effMods.int ?? 0) + ((parseInt(state.skill_investigation, 10) || 0) === 1 ? profBonus : (parseInt(state.skill_investigation, 10) || 0) === 2 ? profBonus * 2 : 0);
  const ppEl = document.getElementById('passive-perception');
  const piEl = document.getElementById('passive-investigation');
  if (ppEl) ppEl.textContent = String(percVal);
  if (piEl) piEl.textContent = String(invVal);

  const initTotal = (effMods.dex ?? 0) + (mods.init || 0);
  state.initiative = formatMod(initTotal);
  const initInput = document.getElementById('input-initiative');
  if (initInput) initInput.value = state.initiative;

  if (mods.hp) {
    const baseHp = parseInt(state.hpMax, 10) || 10;
    const hpMaxEl = document.getElementById('input-hp-max');
    if (hpMaxEl) hpMaxEl.value = baseHp + mods.hp;
  }

  recalculateACFromInventory(mods);
  recalculateSpeeds(mods);
  recalculateWeaponsBonusAndDamage(effMods, profBonus);
  recalculateEncumbranceAndWeights();
  recalculateSpellcasting(effMods, profBonus);
  updatePage4ModeVisibility();
}

function recalculateWeaponsBonusAndDamage(effMods, profBonus) {
  const isProficient = Boolean(state.prof_wp_martial || state.prof_wp_simple);
  toArraySafe(state.weaponsList).forEach((wp) => {
    let statKey = wp.stat || 'str';
    if (statKey === 'finesse') {
      statKey = (effMods.dex ?? 0) >= (effMods.str ?? 0) ? 'dex' : 'str';
    }
    const statBonus = effMods[statKey] ?? 0;
    const magicBonus = Number(wp.magicBonus) || 0;
    const atkTotal = statBonus + (isProficient ? profBonus : 0) + magicBonus;
    wp.bonus = formatMod(atkTotal);

    const baseDmg = wp.baseDamage || wp.damage || '';
    if (baseDmg && !wp.isOfficialCustomDamage) {
      const dmgTotal = statBonus + magicBonus;
      const cleanBase = String(baseDmg).replace(/\s*[+-]\s*\d+\s*$/, '');
      wp.damage = dmgTotal !== 0 ? `${cleanBase} ${formatMod(dmgTotal)}` : cleanBase;
    }
  });
  renderWeaponsList();
}

function recalculateEncumbranceAndWeights() {
  const strScore = Math.max(1, parseInt(state.score_str, 10) || 10);
  const lightLimit = Number((strScore * 2.5).toFixed(1));
  const heavyLimit = Number((strScore * 5).toFixed(1));
  const maxLimit = Number((strScore * 7.5).toFixed(1));
  const pushLimit = Number((strScore * 15).toFixed(1));

  const elLight = document.getElementById('enc-light');
  const elHeavy = document.getElementById('enc-heavy');
  const elMax = document.getElementById('enc-max');
  const elPush = document.getElementById('enc-push');
  if (elLight) elLight.textContent = `${lightLimit} kg`;
  if (elHeavy) elHeavy.textContent = `${heavyLimit} kg`;
  if (elMax) elMax.textContent = `${maxLimit} kg`;
  if (elPush) elPush.textContent = `${pushLimit} kg`;

  const coinsCount =
    (parseFloat(state.coin_pp) || 0) +
    (parseFloat(state.coin_gp) || 0) +
    (parseFloat(state.coin_ep) || 0) +
    (parseFloat(state.coin_sp) || 0) +
    (parseFloat(state.coin_cp) || 0);
  const coinsKg = coinsCount / 100;
  const coinsEl = document.getElementById('coins-weight-val');
  if (coinsEl) coinsEl.textContent = coinsKg.toFixed(2);

  let totalAll = 0;
  let totalCarried = coinsKg;

  toArraySafe(state.inventoryList).forEach((it) => {
    const qty = parseFloat(it.qty) || 0;
    const w = parseFloat(it.weight) || 0;
    const lineW = qty * w;
    totalAll += lineW;
    if (it.backpack || it.pocket || it.equipped) {
      totalCarried += lineW;
    }
  });

  toArraySafe(state.weaponsList).forEach((wp) => {
    const ww = parseFloat(wp.weight) || 0;
    totalCarried += ww;
    totalAll += ww;
  });

  const allEl = document.getElementById('weight-total-all');
  const carriedEl = document.getElementById('weight-total-carried');
  if (allEl) allEl.textContent = totalAll.toFixed(1);
  if (carriedEl) carriedEl.textContent = totalCarried.toFixed(1);

  const banner = document.getElementById('encumbrance-status-banner');
  if (banner) {
    banner.className = '';
    if (totalCarried > maxLimit) {
      banner.className = 'encumbrance-over';
      banner.textContent = `SOVRACCARICO (${totalCarried.toFixed(1)} / ${maxLimit} kg)`;
    } else if (totalCarried > heavyLimit) {
      banner.className = 'encumbrance-warn';
      banner.textContent = `Ingombro Pesante (${totalCarried.toFixed(1)} kg)`;
    } else if (totalCarried > lightLimit) {
      banner.className = 'encumbrance-warn';
      banner.textContent = `Ingombro Leggero (${totalCarried.toFixed(1)} kg)`;
    } else {
      banner.className = 'encumbrance-ok';
      banner.textContent = `Carico Normale (${totalCarried.toFixed(1)} / ${maxLimit} kg)`;
    }
  }
}

function recalculateSpellcasting(effMods, profBonus) {
  const ab = state.spellAbility || '';
  const mod = ab ? (effMods[ab] ?? 0) : 0;
  const dc = 8 + profBonus + mod;
  const atk = profBonus + mod;
  const dcEl = document.getElementById('spell-save-dc');
  const atkEl = document.getElementById('spell-atk-bonus');
  if (dcEl) dcEl.textContent = String(dc);
  if (atkEl) atkEl.textContent = formatMod(atk);
}

// ============================================================================
// RENDER LISTE STRUTTURATE
// ============================================================================
function renderWeaponsList() {
  const cont = document.getElementById('weapons-rows-container');
  if (!cont) return;
  cont.style.display = 'flex';
  cont.style.flexDirection = 'column';
  cont.style.justifyContent = 'flex-start';
  cont.style.alignItems = 'stretch';
  cont.style.marginTop = '0';
  cont.style.marginBottom = 'auto';
  cont.style.flex = '0 0 auto';
  cont.innerHTML = '';

  toArraySafe(state.weaponsList).forEach((wp, idx) => {
    const row = document.createElement('div');
    row.className = 'weapon-struct-row';

    const nameInp = document.createElement('input');
    nameInp.type = 'text';
    nameInp.value = wp.name || '';
    nameInp.placeholder = 'Arma';
    nameInp.addEventListener('change', () => {
      wp.name = nameInp.value;
      saveArchive(false);
    });

    const bonInp = document.createElement('input');
    bonInp.type = 'text';
    bonInp.className = 'wp-bonus';
    bonInp.value = wp.bonus || '+0';
    bonInp.addEventListener('change', () => {
      wp.bonus = bonInp.value;
      saveArchive(false);
    });

    const dmgInp = document.createElement('input');
    dmgInp.type = 'text';
    dmgInp.value = wp.damage || '';
    dmgInp.placeholder = 'Danno';
    dmgInp.addEventListener('change', () => {
      wp.damage = dmgInp.value;
      wp.baseDamage = dmgInp.value;
      saveArchive(false);
    });

    const rngInp = document.createElement('input');
    rngInp.type = 'text';
    rngInp.value = wp.range || '';
    rngInp.placeholder = 'Gittata';
    rngInp.addEventListener('change', () => {
      wp.range = rngInp.value;
      saveArchive(false);
    });

    const wgtInp = document.createElement('input');
    wgtInp.type = 'number';
    wgtInp.step = '0.1';
    wgtInp.value = wp.weight ?? 0;
    wgtInp.style.textAlign = 'center';
    wgtInp.style.fontFamily = 'Inter, sans-serif';
    wgtInp.style.fontSize = '11px';
    wgtInp.addEventListener('change', () => {
      wp.weight = parseFloat(wgtInp.value) || 0;
      recalculateAllStats();
      saveArchive(false);
    });

    const actions = document.createElement('div');
    actions.className = 'row-actions-pair';

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'info-dot-btn';
    infoBtn.textContent = 'i';
    infoBtn.title = 'Dettagli arma';
    infoBtn.addEventListener('click', () => openInfoModal({
      badge: wp.isOfficial ? 'MANUALE 2024' : 'ARMA CUSTOM',
      title: wp.name || 'Arma',
      pageRef: wp.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      meta: `Bonus Attacco: ${wp.bonus || '+0'} • Danno: ${wp.damage || '—'} • Gittata: ${wp.range || '—'}`,
      desc: wp.desc || '',
      isOfficial: Boolean(wp.isOfficial),
      onSaveCustom: (newText) => { wp.desc = newText; saveArchive(false); },
      onOpenEditor: !wp.isOfficial ? () => openCustomEditor({
        target: 'weapon',
        editIndex: idx,
        badge: 'MODIFICA ARMA CUSTOM',
        heading: 'Modifica Arma Personalizzata',
        initialData: wp
      }) : null
    }));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-row-btn';
    delBtn.textContent = '×';
    delBtn.title = 'Rimuovi arma';
    delBtn.addEventListener('click', () => {
      state.weaponsList.splice(idx, 1);
      renderWeaponsList();
      recalculateAllStats();
      saveArchive(false);
    });

    actions.appendChild(infoBtn);
    actions.appendChild(delBtn);

    row.appendChild(nameInp);
    row.appendChild(bonInp);
    row.appendChild(dmgInp);
    row.appendChild(rngInp);
    row.appendChild(wgtInp);
    row.appendChild(actions);
    cont.appendChild(row);
  });
}

function renderStructuredTextList(containerId, listKey, defaultBadgeOfficial, defaultBadgeCustom, editorTarget) {
  const cont = document.getElementById(containerId);
  if (!cont) return;
  cont.style.justifyContent = 'flex-start';
  cont.innerHTML = '';
  const arr = toArraySafe(state[listKey]);
  arr.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'struct-row';

    const title = document.createElement('span');
    title.className = 'struct-row-title';
    title.textContent = item.name || 'Voce';

    const sub = document.createElement('span');
    sub.className = 'struct-row-sub';
    sub.textContent = item.level ? `${item.level} • ${item.source || ''}` : (item.source || '');

    const actions = document.createElement('div');
    actions.className = 'row-actions-pair';

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'info-dot-btn';
    infoBtn.textContent = 'i';
    infoBtn.title = 'Leggi regola';
    infoBtn.addEventListener('click', () => openInfoModal({
      badge: item.isOfficial ? defaultBadgeOfficial : defaultBadgeCustom,
      title: item.name || 'Voce',
      pageRef: item.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      meta: sub.textContent,
      desc: item.desc || '',
      isOfficial: Boolean(item.isOfficial),
      onSaveCustom: (newText) => { item.desc = newText; saveArchive(false); },
      onOpenEditor: !item.isOfficial ? () => openCustomEditor({
        target: editorTarget,
        editIndex: idx,
        badge: `MODIFICA ${defaultBadgeCustom}`,
        heading: `Modifica ${item.name || 'Elemento Custom'}`,
        initialData: item
      }) : null
    }));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-row-btn';
    delBtn.textContent = '×';
    delBtn.title = 'Rimuovi';
    delBtn.addEventListener('click', () => {
      state[listKey].splice(idx, 1);
      renderAllStructuredLists();
      recalculateAllStats();
      saveArchive(false);
    });

    actions.appendChild(infoBtn);
    actions.appendChild(delBtn);

    row.appendChild(title);
    row.appendChild(sub);
    row.appendChild(actions);
    cont.appendChild(row);
  });
}

function renderRacialTraitsList() {
  renderStructuredTextList('racial-traits-container', 'racialTraitsList', 'SPECIE 2024', 'TRATTO CUSTOM', 'racial_trait');
}

function renderClassFeaturesList() {
  renderStructuredTextList('class-features-container', 'classFeaturesList', 'CLASSE / SOTTOCLASSE 2024', 'PRIVILEGIO CUSTOM', 'class_feature');
}

function renderFeatsList() {
  renderStructuredTextList('feats-container', 'featsList', 'TALENTO 2024', 'TALENTO CUSTOM', 'feat');
}

function renderQuickRefList() {
  const cont = document.getElementById('quickref-list-container');
  if (!cont) return;
  cont.style.justifyContent = 'flex-start';
  cont.innerHTML = '';
  toArraySafe(state.quickRefList).forEach((qr, idx) => {
    const row = document.createElement('div');
    row.className = 'struct-row';

    const title = document.createElement('span');
    title.className = 'struct-row-title';
    title.textContent = qr.name || 'Abilità Rapida';

    const usesWrap = document.createElement('div');
    usesWrap.className = 'quickref-uses no-print';
    if (!Array.isArray(qr.uses)) qr.uses = [false, false, false];
    qr.uses.forEach((used, uIdx) => {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(used);
      chk.addEventListener('change', () => {
        qr.uses[uIdx] = chk.checked;
        saveArchive(false);
      });
      usesWrap.appendChild(chk);
    });

    const actions = document.createElement('div');
    actions.className = 'row-actions-pair';

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'info-dot-btn';
    infoBtn.textContent = 'i';
    infoBtn.addEventListener('click', () => openInfoModal({
      badge: qr.isOfficial ? 'MANUALE 2024' : 'RIFERIMENTO CUSTOM',
      title: qr.name || 'Abilità Rapida',
      pageRef: qr.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      meta: qr.source || '',
      desc: qr.desc || '',
      isOfficial: Boolean(qr.isOfficial),
      onSaveCustom: (newText) => { qr.desc = newText; saveArchive(false); },
      onOpenEditor: !qr.isOfficial ? () => openCustomEditor({
        target: 'quickref',
        editIndex: idx,
        badge: 'MODIFICA RIFERIMENTO CUSTOM',
        heading: 'Modifica Riferimento Rapido Custom',
        initialData: qr
      }) : null
    }));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-row-btn';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', () => {
      state.quickRefList.splice(idx, 1);
      renderQuickRefList();
      recalculateAllStats();
      saveArchive(false);
    });

    actions.appendChild(infoBtn);
    actions.appendChild(delBtn);

    row.appendChild(title);
    row.appendChild(usesWrap);
    row.appendChild(actions);
    cont.appendChild(row);
  });
}

function renderInventoryList() {
  const cont = document.getElementById('inventory-rows-container');
  if (!cont) return;
  cont.style.display = 'flex';
  cont.style.flexDirection = 'column';
  cont.style.justifyContent = 'flex-start';
  cont.style.alignItems = 'stretch';
  cont.style.marginTop = '0';
  cont.style.marginBottom = 'auto';
  cont.style.flex = '0 0 auto';
  cont.innerHTML = '';

  toArraySafe(state.inventoryList).forEach((it, idx) => {
    const row = document.createElement('div');
    row.className = 'inv-struct-row';

    const nameInp = document.createElement('input');
    nameInp.type = 'text';
    nameInp.value = it.name || '';
    nameInp.placeholder = 'Oggetto';
    nameInp.addEventListener('change', () => {
      it.name = nameInp.value;
      saveArchive(false);
    });

    const qtyInp = document.createElement('input');
    qtyInp.type = 'number';
    qtyInp.min = '0';
    qtyInp.value = it.qty ?? 1;
    qtyInp.addEventListener('change', () => {
      it.qty = parseFloat(qtyInp.value) || 0;
      recalculateAllStats();
      saveArchive(false);
    });

    const wgtInp = document.createElement('input');
    wgtInp.type = 'number';
    wgtInp.step = '0.1';
    wgtInp.min = '0';
    wgtInp.value = it.weight ?? 0;
    wgtInp.addEventListener('change', () => {
      it.weight = parseFloat(wgtInp.value) || 0;
      recalculateAllStats();
      saveArchive(false);
    });

    const zChk = document.createElement('input');
    zChk.type = 'checkbox';
    zChk.title = 'Nello Zaino';
    zChk.checked = Boolean(it.backpack);
    zChk.addEventListener('change', () => {
      it.backpack = zChk.checked;
      recalculateAllStats();
      saveArchive(false);
    });

    const tChk = document.createElement('input');
    tChk.type = 'checkbox';
    tChk.title = 'In Tasca';
    tChk.checked = Boolean(it.pocket);
    tChk.addEventListener('change', () => {
      it.pocket = tChk.checked;
      recalculateAllStats();
      saveArchive(false);
    });

    const iChk = document.createElement('input');
    iChk.type = 'checkbox';
    iChk.title = 'Indossato (Aggiorna CA se armatura/scudo o mod. custom)';
    iChk.checked = Boolean(it.equipped);
    iChk.addEventListener('change', () => {
      it.equipped = iChk.checked;
      recalculateAllStats();
      saveArchive(false);
    });

    const actions = document.createElement('div');
    actions.className = 'row-actions-pair';

    const infoBtn = document.createElement('button');
    infoBtn.type = 'button';
    infoBtn.className = 'info-dot-btn';
    infoBtn.textContent = 'i';
    infoBtn.addEventListener('click', () => openInfoModal({
      badge: it.isOfficial ? 'EQUIPAGGIAMENTO 2024' : 'OGGETTO CUSTOM',
      title: it.name || 'Oggetto',
      pageRef: it.pageRef || 'Manuale del Giocatore 2024 (PHB)',
      meta: `Peso: ${it.weight ?? 0} kg • Qtà: ${it.qty ?? 1}`,
      desc: it.desc || '',
      isOfficial: Boolean(it.isOfficial),
      onSaveCustom: (newText) => { it.desc = newText; saveArchive(false); },
      onOpenEditor: !it.isOfficial ? () => openCustomEditor({
        target: 'item',
        editIndex: idx,
        badge: 'MODIFICA OGGETTO CUSTOM',
        heading: 'Modifica Oggetto / Armatura Custom',
        initialData: it
      }) : null
    }));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-row-btn';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', () => {
      state.inventoryList.splice(idx, 1);
      renderInventoryList();
      recalculateAllStats();
      saveArchive(false);
    });

    actions.appendChild(infoBtn);
    actions.appendChild(delBtn);

    row.appendChild(nameInp);
    row.appendChild(qtyInp);
    row.appendChild(wgtInp);
    row.appendChild(zChk);
    row.appendChild(tChk);
    row.appendChild(iChk);
    row.appendChild(actions);
    cont.appendChild(row);
  });
}

function renderAllStructuredLists() {
  renderWeaponsList();
  renderRacialTraitsList();
  renderClassFeaturesList();
  renderFeatsList();
  renderQuickRefList();
  renderInventoryList();
}

// ============================================================================
// PAGINA 4: PLANCIA DI CLASSE & GRIMORIO INCANTESIMI
// ============================================================================
function updatePage4ModeVisibility() {
  const clsKey = state.charClass || '';
  const mode = state.p3Mode || 'auto';
  const isMartialClass = MARTIAL_CLASSES.includes(clsKey.toLowerCase());
  const showMartial = mode === 'martial' || (mode === 'auto' && isMartialClass);

  const martialView = document.getElementById('p3-martial-view');
  const spellsView = document.getElementById('p3-spells-view');
  const labelEl = document.getElementById('p3-mode-label');
  const tab4 = document.getElementById('tab-page-4');

  if (martialView) martialView.hidden = !showMartial;
  if (spellsView) spellsView.hidden = showMartial;

  document.querySelectorAll('.mini-mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.p3Mode === mode);
  });

  if (showMartial) {
    if (labelEl) labelEl.textContent = 'Vista Plancia di Classe Marziale';
    if (tab4 && currentLang === 'it') {
      const resolved = resolveClassEntry(clsKey);
      const cName = toNameString(resolved?.data?.name, currentLang) || 'Classe Marziale';
      tab4.textContent = `4. ${cName}`;
    }
    renderMartialDashboard();
  } else {
    if (labelEl) labelEl.textContent = 'Vista Grimorio & Slot Incantesimo';
    if (tab4 && currentLang === 'it') tab4.textContent = '4. Incantesimi';
    renderSpellsGrid();
  }
}

function renderMartialDashboard() {
  const clsKey = (state.charClass || 'guerriero').toLowerCase();
  const lvl = Math.max(1, Math.min(20, parseInt(state.charLevel, 10) || 1));
  const resolved = resolveClassEntry(clsKey);
  const cfg = CLASS_PANELS_CONFIG[clsKey] || CLASS_PANELS_CONFIG.guerriero;

  const subDisp = document.getElementById('p3-subclass-display');
  if (subDisp) {
    const cName = toNameString(resolved?.data?.name, currentLang) || clsKey;
    const sName = toNameString(resolved?.data?.subclasses?.[state.charSubclass]?.name, currentLang) || state.charSubclass || 'Nessuna sottoclasse';
    subDisp.value = `${cName} • ${sName} (Liv. ${lvl})`;
  }

  const kpiBar = document.getElementById('martial-kpi-bar');
  if (kpiBar) {
    kpiBar.innerHTML = '';
    cfg.kpis.forEach((k) => {
      const box = document.createElement('div');
      box.className = 'spell-stat-box';
      box.innerHTML = `<div class="spell-calc-num">${k.fn(lvl)}</div><label>${k.label}</label>`;
      kpiBar.appendChild(box);
    });
  }

  const grid = document.getElementById('martial-panels-grid');
  if (!grid) return;
  grid.innerHTML = '';

  cfg.panels.forEach((p) => {
    const card = document.createElement('div');
    card.className = 'spell-level-card';
    card.innerHTML = `<div class="spell-level-head"><span>${p.title}</span></div>`;
    const ul = document.createElement('ul');
    ul.className = 'spell-list';
    p.items.forEach((txt) => {
      const li = document.createElement('li');
      li.style.padding = '3px 0';
      li.style.fontSize = '12.5px';
      li.textContent = txt;
      ul.appendChild(li);
    });
    card.appendChild(ul);
    grid.appendChild(card);
  });
}

function renderSpellsGrid() {
  const grid = document.getElementById('spells-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const spellCatalog = getAllSpellsCatalog();

  for (let lvl = 0; lvl <= 9; lvl++) {
    if (!state.spells[lvl]) {
      state.spells[lvl] = {
        slotsTotal: 0,
        slotsUsed: 0,
        list: Array.from({ length: 6 }, () => ({ prepared: false, name: '', desc: '', pageRef: '' }))
      };
    }
    const levelData = state.spells[lvl];
    const card = document.createElement('div');
    card.className = 'spell-level-card';

    const head = document.createElement('div');
    head.className = 'spell-level-head';
    const titleSpan = document.createElement('span');
    titleSpan.textContent = lvl === 0 ? 'TRUCCHETTI (LIV. 0)' : `${lvl}° LIVELLO`;
    head.appendChild(titleSpan);

    if (lvl > 0) {
      const slotsDiv = document.createElement('div');
      slotsDiv.className = 'slot-inputs';
      slotsDiv.innerHTML = `<span>Slot:</span>`;
      const usedInp = document.createElement('input');
      usedInp.type = 'number';
      usedInp.min = '0';
      usedInp.value = levelData.slotsUsed || 0;
      usedInp.title = 'Slot usati';
      usedInp.addEventListener('change', () => {
        levelData.slotsUsed = parseInt(usedInp.value, 10) || 0;
        saveArchive(false);
      });

      const totInp = document.createElement('input');
      totInp.type = 'number';
      totInp.min = '0';
      totInp.value = levelData.slotsTotal || 0;
      totInp.title = 'Slot totali';
      totInp.addEventListener('change', () => {
        levelData.slotsTotal = parseInt(totInp.value, 10) || 0;
        saveArchive(false);
      });

      slotsDiv.appendChild(usedInp);
      slotsDiv.appendChild(document.createTextNode('/'));
      slotsDiv.appendChild(totInp);
      head.appendChild(slotsDiv);
    }

    card.appendChild(head);

    const ul = document.createElement('ul');
    ul.className = 'spell-list';

    toArraySafe(levelData.list).forEach((sp, sIdx) => {
      const li = document.createElement('li');
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = Boolean(sp.prepared);
      chk.addEventListener('change', () => {
        sp.prepared = chk.checked;
        saveArchive(false);
      });

      const inp = document.createElement('input');
      inp.type = 'text';
      inp.value = sp.name || '';
      inp.placeholder = lvl === 0 ? 'Nome trucchetto...' : 'Nome incantesimo...';
      inp.addEventListener('change', () => {
        const val = inp.value.trim();
        sp.name = val;
        sp.isAutoSpell = false;
        const found = spellCatalog.find((x) => x.level === lvl && x.name.toLowerCase() === val.toLowerCase());
        if (found) {
          sp.desc = found.desc;
          sp.pageRef = found.pageRef;
          sp.isOfficial = true;
        }
        saveArchive(false);
      });

      const infoBtn = document.createElement('button');
      infoBtn.type = 'button';
      infoBtn.className = 'info-dot-btn';
      infoBtn.textContent = 'i';
      infoBtn.addEventListener('click', () => {
        const found = spellCatalog.find((x) => x.level === lvl && x.name.toLowerCase() === (sp.name || '').trim().toLowerCase());
        const descText = sp.desc || found?.desc || '';
        openInfoModal({
          badge: found || sp.isOfficial ? 'INCANTESIMO 2024' : 'INCANTESIMO CUSTOM',
          title: sp.name || `Incantesimo Liv. ${lvl}`,
          pageRef: sp.pageRef || found?.pageRef || 'Manuale del Giocatore 2024 (PHB)',
          meta: found?.school ? `Scuola: ${found.school}` : `Livello ${lvl}`,
          desc: descText,
          isOfficial: Boolean(found || sp.isOfficial),
          onSaveCustom: (newText) => { sp.desc = newText; saveArchive(false); },
          onOpenEditor: !(found || sp.isOfficial) ? () => openCustomEditor({
            target: 'spell',
            spellLevel: lvl,
            editIndex: sIdx,
            badge: 'MODIFICA INCANTESIMO CUSTOM',
            heading: 'Modifica Incantesimo Personalizzato',
            initialData: sp
          }) : null
        });
      });

      li.appendChild(chk);
      li.appendChild(inp);
      li.appendChild(infoBtn);
      ul.appendChild(li);
    });

    card.appendChild(ul);
    grid.appendChild(card);
  }
}

// ============================================================================
// POPUP MODALE CONSULTAZIONE REGOLA (i) & EDITOR CUSTOM UNIVERSALE
// ============================================================================
function openInfoModal(cfg) {
  activeInfoTarget = cfg;
  const backdrop = document.getElementById('manual-info-modal');
  if (!backdrop) return;

  document.getElementById('modal-info-badge').textContent = cfg.badge || 'MANUALE DEL GIOCATORE 2024';
  document.getElementById('modal-info-title').textContent = cfg.title || 'Dettaglio';
  document.getElementById('modal-info-page-ref').textContent = cfg.pageRef || 'Manuale del Giocatore 2024 (PHB)';
  document.getElementById('modal-info-meta').textContent = cfg.meta || '';

  const roDiv = document.getElementById('modal-info-desc-readonly');
  const taCustom = document.getElementById('modal-info-desc-custom');
  const btnSave = document.getElementById('btn-save-info-modal');
  const btnEditMod = document.getElementById('btn-edit-custom-from-info');
  const footerNote = document.getElementById('modal-info-footer-note');

  if (cfg.isOfficial) {
    roDiv.hidden = false;
    taCustom.hidden = true;
    btnSave.hidden = true;
    btnEditMod.hidden = true;
    roDiv.textContent = cfg.desc || 'Descrizione ufficiale del Manuale 2024.';
    footerNote.textContent = 'Testo ufficiale del Manuale 2024 • Sola lettura';
  } else {
    roDiv.hidden = true;
    taCustom.hidden = false;
    btnSave.hidden = false;
    btnEditMod.hidden = !cfg.onOpenEditor;
    taCustom.value = cfg.desc || '';
    footerNote.textContent = 'Voce personalizzata • Modificabile';
  }

  backdrop.hidden = false;
}

function closeInfoModal() {
  const backdrop = document.getElementById('manual-info-modal');
  if (backdrop) backdrop.hidden = true;
  activeInfoTarget = null;
}

function openCustomEditor(ctx) {
  customEditorContext = ctx;
  const modal = document.getElementById('custom-editor-modal');
  if (!modal) return;

  const init = ctx.initialData || {};
  const mods = init.mods || emptyCustomMods();

  document.getElementById('custom-editor-badge').textContent = ctx.badge || 'CREAZIONE ELEMENTO CUSTOM';
  document.getElementById('custom-editor-heading').textContent = ctx.heading || 'Nuovo Elemento Personalizzato';

  document.getElementById('ce-name').value = init.name || '';
  document.getElementById('ce-subtitle').value = init.level || init.source || ctx.subtitleDefault || '';
  document.getElementById('ce-desc').value = init.desc || '';

  const wpSec = document.getElementById('ce-weapon-section');
  const itSec = document.getElementById('ce-item-section');
  const spSec = document.getElementById('ce-species-section');

  wpSec.hidden = ctx.target !== 'weapon';
  itSec.hidden = ctx.target !== 'item';
  spSec.hidden = ctx.target !== 'species';

  if (ctx.target === 'weapon') {
    document.getElementById('ce-wp-stat').value = init.stat || 'str';
    document.getElementById('ce-wp-damage').value = init.damage || '1d8 taglienti';
    document.getElementById('ce-wp-range').value = init.range || '1,5 m';
    document.getElementById('ce-wp-magic').value = init.magicBonus ?? 0;
  }

  if (ctx.target === 'item') {
    document.getElementById('ce-item-kind').value = init.kind || 'gear';
    document.getElementById('ce-item-ac').value = init.acBase || init.acBonus || 0;
    document.getElementById('ce-item-weight').value = init.weight ?? 0.5;
    document.getElementById('ce-item-qty').value = init.qty ?? 1;
  }

  if (ctx.target === 'species') {
    document.getElementById('ce-sp-speed').value = init.speed || '9 m';
    document.getElementById('ce-sp-vision').value = init.vision || 'Normale';
    document.getElementById('ce-sp-size').value = init.size || 'Media';
  }

  document.getElementById('ce-mod-str').value = mods.str || 0;
  document.getElementById('ce-mod-dex').value = mods.dex || 0;
  document.getElementById('ce-mod-con').value = mods.con || 0;
  document.getElementById('ce-mod-int').value = mods.int || 0;
  document.getElementById('ce-mod-wis').value = mods.wis || 0;
  document.getElementById('ce-mod-cha').value = mods.cha || 0;
  document.getElementById('ce-mod-ac').value = mods.ac || 0;
  document.getElementById('ce-mod-init').value = mods.init || 0;
  document.getElementById('ce-mod-hp').value = mods.hp || 0;
  document.getElementById('ce-mod-speed').value = mods.speed || 0;

  modal.hidden = false;
  document.getElementById('ce-name').focus();
}

function closeCustomEditor() {
  const modal = document.getElementById('custom-editor-modal');
  if (modal) modal.hidden = true;
  customEditorContext = null;
}

function saveCustomEditor() {
  if (!customEditorContext) return;
  const ctx = customEditorContext;
  const nameVal = (document.getElementById('ce-name').value || '').trim();
  if (!nameVal) {
    alert('Inserisci almeno un Nome / Titolo per l\'elemento personalizzato.');
    return;
  }

  const subVal = (document.getElementById('ce-subtitle').value || '').trim();
  const descVal = document.getElementById('ce-desc').value || '';

  const mods = {
    str: parseInt(document.getElementById('ce-mod-str').value, 10) || 0,
    dex: parseInt(document.getElementById('ce-mod-dex').value, 10) || 0,
    con: parseInt(document.getElementById('ce-mod-con').value, 10) || 0,
    int: parseInt(document.getElementById('ce-mod-int').value, 10) || 0,
    wis: parseInt(document.getElementById('ce-mod-wis').value, 10) || 0,
    cha: parseInt(document.getElementById('ce-mod-cha').value, 10) || 0,
    ac: parseInt(document.getElementById('ce-mod-ac').value, 10) || 0,
    init: parseInt(document.getElementById('ce-mod-init').value, 10) || 0,
    hp: parseInt(document.getElementById('ce-mod-hp').value, 10) || 0,
    speed: parseFloat(document.getElementById('ce-mod-speed').value) || 0
  };

  if (ctx.target === 'species') {
    const spSpeed = (document.getElementById('ce-sp-speed').value || '9 m').trim();
    const spVision = (document.getElementById('ce-sp-vision').value || 'Normale').trim();
    const spSize = (document.getElementById('ce-sp-size').value || 'Media').trim();

    state.species = nameVal;
    state.customSpeciesData = { name: nameVal, speed: spSpeed, vision: spVision, size: spSize, desc: descVal, mods };
    state.speed = spSpeed;
    state.vision = spVision;
    state.size = spSize;

    state.racialTraitsList = toArraySafe(state.racialTraitsList).filter((t) => !t.isSpeciesCustomMain);
    state.racialTraitsList.unshift({
      name: `${nameVal} (Specie Custom)`,
      source: subVal || 'Specie Personalizzata',
      desc: descVal,
      pageRef: 'Elemento Personalizzato',
      isOfficial: false,
      isSpeciesCustomMain: true,
      mods
    });
    populateDropdownsAndDatalists();
  } else if (ctx.target === 'subclass') {
    state.charSubclass = nameVal;
    state.customSubclassData = { name: nameVal, desc: descVal, mods };
    state.classFeaturesList = toArraySafe(state.classFeaturesList).filter((f) => !f.isSubclassCustomMain);
    state.classFeaturesList.push({
      name: `${nameVal} (Sottoclasse Custom)`,
      level: subVal || `Liv. ${state.charLevel || 1}`,
      source: 'Sottoclasse Personalizzata',
      desc: descVal,
      pageRef: 'Sottoclasse Personalizzata',
      isOfficial: false,
      isSubclassCustomMain: true,
      mods
    });
    populateDropdownsAndDatalists();
  } else if (ctx.target === 'background') {
    state.background = nameVal;
    state.customBackgroundData = { name: nameVal, desc: descVal, mods };
    populateDropdownsAndDatalists();
  } else if (ctx.target === 'alignment') {
    state.alignment = nameVal;
    populateDropdownsAndDatalists();
  } else if (ctx.target === 'weapon') {
    const dmgRaw = (document.getElementById('ce-wp-damage').value || '1d8 contundenti').trim();
    const wpObj = {
      name: nameVal,
      stat: document.getElementById('ce-wp-stat').value || 'str',
      bonus: '+0',
      baseDamage: dmgRaw,
      damage: dmgRaw,
      range: (document.getElementById('ce-wp-range').value || '1,5 m').trim(),
      magicBonus: parseInt(document.getElementById('ce-wp-magic').value, 10) || 0,
      weight: 1,
      desc: descVal,
      pageRef: subVal || 'Arma Personalizzata',
      isOfficial: false,
      mods
    };
    if (typeof ctx.editIndex === 'number' && state.weaponsList[ctx.editIndex]) {
      wpObj.weight = state.weaponsList[ctx.editIndex].weight ?? 1;
      state.weaponsList[ctx.editIndex] = wpObj;
    } else {
      state.weaponsList.push(wpObj);
    }
  } else if (ctx.target === 'item') {
    const kind = document.getElementById('ce-item-kind').value || 'gear';
    const acVal = parseInt(document.getElementById('ce-item-ac').value, 10) || 0;
    const wgtVal = parseFloat(document.getElementById('ce-item-weight').value) || 0;
    const qtyVal = parseInt(document.getElementById('ce-item-qty').value, 10) || 1;

    const itemObj = {
      name: nameVal,
      qty: qtyVal,
      weight: wgtVal,
      kind,
      acBase: kind !== 'shield' ? acVal : 0,
      acBonus: kind === 'shield' ? acVal : 0,
      backpack: kind === 'gear',
      pocket: false,
      equipped: kind !== 'gear',
      desc: descVal,
      pageRef: subVal || 'Oggetto Personalizzato',
      isOfficial: false,
      mods
    };
    if (typeof ctx.editIndex === 'number' && state.inventoryList[ctx.editIndex]) {
      const prev = state.inventoryList[ctx.editIndex];
      itemObj.backpack = prev.backpack;
      itemObj.pocket = prev.pocket;
      itemObj.equipped = prev.equipped;
      state.inventoryList[ctx.editIndex] = itemObj;
    } else {
      state.inventoryList.push(itemObj);
    }
  } else if (ctx.target === 'racial_trait') {
    const entry = { name: nameVal, source: subVal || 'Tratto Custom', desc: descVal, pageRef: 'Tratto Personalizzato', isOfficial: false, mods };
    if (typeof ctx.editIndex === 'number' && state.racialTraitsList[ctx.editIndex]) state.racialTraitsList[ctx.editIndex] = entry;
    else state.racialTraitsList.push(entry);
  } else if (ctx.target === 'class_feature') {
    const entry = { name: nameVal, level: subVal || `Liv. ${state.charLevel || 1}`, source: 'Custom', desc: descVal, pageRef: 'Privilegio Personalizzato', isOfficial: false, mods };
    if (typeof ctx.editIndex === 'number' && state.classFeaturesList[ctx.editIndex]) state.classFeaturesList[ctx.editIndex] = entry;
    else state.classFeaturesList.push(entry);
  } else if (ctx.target === 'feat') {
    const entry = { name: nameVal, source: subVal || 'Talento Custom', desc: descVal, pageRef: 'Talento Personalizzato', isOfficial: false, mods };
    if (typeof ctx.editIndex === 'number' && state.featsList[ctx.editIndex]) state.featsList[ctx.editIndex] = entry;
    else state.featsList.push(entry);
  } else if (ctx.target === 'quickref') {
    const entry = { name: nameVal, source: subVal || 'Custom', desc: descVal, pageRef: 'Riferimento Personalizzato', isOfficial: false, isAutoCombat: false, uses: [false, false, false], mods };
    if (typeof ctx.editIndex === 'number' && state.quickRefList[ctx.editIndex]) {
      entry.uses = state.quickRefList[ctx.editIndex].uses || [false, false, false];
      state.quickRefList[ctx.editIndex] = entry;
    } else {
      state.quickRefList.push(entry);
    }
  } else if (ctx.target === 'spell') {
    const lvl = ctx.spellLevel ?? 0;
    const spSlot = state.spells?.[lvl]?.list?.[ctx.editIndex];
    if (spSlot) {
      spSlot.name = nameVal;
      spSlot.desc = descVal;
      spSlot.pageRef = subVal || 'Incantesimo Personalizzato';
      spSlot.isOfficial = false;
      spSlot.mods = mods;
      renderSpellsGrid();
    }
  }

  closeCustomEditor();
  applyStateToUI();
  recalculateAllStats();
  saveArchive(false);
}

// ============================================================================
// APPLICAZIONE STATO ALLA UI & BINDING EVENTI
// ============================================================================
function applyStateToUI() {
  populateDropdownsAndDatalists();

  document.querySelectorAll('[data-field]').forEach((el) => {
    const field = el.dataset.field;
    const val = state[field];
    if (el.type === 'checkbox') {
      el.checked = Boolean(val);
    } else if (val !== undefined && val !== null) {
      el.value = val;
    }
  });

  document.querySelectorAll('.prof-dot[data-prof-field]').forEach((btn) => {
    const pf = btn.dataset.profField;
    btn.dataset.state = String(parseInt(state[pf], 10) || 0);
  });

  const portraitImg = document.getElementById('portrait-preview');
  if (portraitImg) {
    if (state.portraitDataUrl) {
      portraitImg.src = state.portraitDataUrl;
      portraitImg.hidden = false;
    } else {
      portraitImg.hidden = true;
    }
  }

  renderAllStructuredLists();
  recalculateAllStats();
}

function bindUIEvents() {
  const charSel = document.getElementById('select-character');
  if (charSel) {
    charSel.addEventListener('change', () => {
      saveArchive(false);
      archive.activeId = charSel.value;
      state = archive.characters[archive.activeId];
      localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archive));
      applyStateToUI();
    });
  }

  document.getElementById('btn-new-char')?.addEventListener('click', createNewCharacter);
  document.getElementById('btn-delete-char')?.addEventListener('click', deleteCurrentCharacter);

  document.querySelectorAll('.page-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      const wrapper = document.querySelector('.sheets-wrapper');
      if (target === 'all') {
        wrapper?.classList.add('show-all');
        document.querySelectorAll('.sheet-page').forEach((p) => p.classList.add('active-page'));
      } else {
        wrapper?.classList.remove('show-all');
        document.querySelectorAll('.sheet-page').forEach((p) => {
          p.classList.toggle('active-page', p.id === target);
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.mini-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.p3Mode = btn.dataset.p3Mode || 'auto';
      updatePage4ModeVisibility();
      saveArchive(false);
    });
  });

  document.querySelectorAll('[data-field]').forEach((el) => {
    const field = el.dataset.field;
    const evt = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(evt, () => {
      if (field === 'species') {
        if (el.value === '__custom__') {
          applySpeciesFromCompendium('__custom__');
          return;
        }
        applySpeciesFromCompendium(el.value);
        return;
      }

      if (field === 'background') {
        if (el.value === '__custom__') {
          applyBackgroundFromCompendium('__custom__');
          return;
        }
        applyBackgroundFromCompendium(el.value);
        return;
      }

      if (field === 'charSubclass') {
        if (el.value === '__custom__') {
          openCustomEditor({
            target: 'subclass',
            badge: 'SOTTOCLASSE CUSTOM',
            heading: 'Crea Sottoclasse Personalizzata',
            subtitleDefault: `Liv. ${Math.max(3, parseInt(state.charLevel, 10) || 3)}`,
            initialData: state.customSubclassData || {}
          });
          return;
        }
        state.charSubclass = el.value;
        state.customSubclassData = null;
        syncClassFeaturesFromCompendium();
        recalculateAllStats();
        saveArchive(false);
        return;
      }

      if (field === 'alignment') {
        if (el.value === '__custom__') {
          openCustomEditor({
            target: 'alignment',
            badge: 'ALLINEAMENTO CUSTOM',
            heading: 'Allineamento Personalizzato',
            subtitleDefault: 'Allineamento',
            initialData: { name: state.alignment === '__custom__' ? '' : state.alignment }
          });
          return;
        }
        state.alignment = el.value;
        saveArchive(false);
        return;
      }

      if (el.type === 'checkbox') {
        state[field] = el.checked;
      } else if (el.type === 'number') {
        state[field] = parseFloat(el.value) || 0;
      } else {
        state[field] = el.value;
      }

      if (field === 'charClass') {
        state.charSubclass = '';
        state.customSubclassData = null;
        populateSubclassesDropdown();
        syncClassFeaturesFromCompendium();
        renderCharacterSelect();
      } else if (field === 'charLevel') {
        populateSubclassesDropdown();
        syncClassFeaturesFromCompendium();
        renderCharacterSelect();
      } else if (field === 'charName') {
        renderCharacterSelect();
      }

      recalculateAllStats();
      saveArchive(false);
    });
  });

  document.querySelectorAll('.prof-dot[data-prof-field]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pf = btn.dataset.profField;
      const cur = parseInt(state[pf], 10) || 0;
      const next = (cur + 1) % 3;
      state[pf] = next;
      btn.dataset.state = String(next);
      recalculateAllStats();
      saveArchive(false);
    });
  });

  document.getElementById('btn-recalc-ac')?.addEventListener('click', () => {
    const protEl = document.getElementById('textarea-armor-protections');
    if (protEl) protEl.dataset.autoGenerated = '1';
    recalculateACFromInventory();
    saveArchive(false);
  });

  document.getElementById('btn-recalc-weapons')?.addEventListener('click', () => {
    recalculateAllStats();
    saveArchive(false);
  });

  document.getElementById('btn-add-weapon')?.addEventListener('click', () => {
    const q = (document.getElementById('search-weapon')?.value || '').trim();
    if (!q) {
      openCustomEditor({ target: 'weapon', badge: 'NUOVA ARMA CUSTOM', heading: 'Crea Arma Personalizzata', initialData: { name: '' } });
      return;
    }
    const found = getAllWeaponsCatalog().find((w) => w.name.toLowerCase() === q.toLowerCase());
    if (found) {
      state.weaponsList.push({
        name: found.name,
        stat: found.stat || 'str',
        bonus: '+0',
        baseDamage: found.damage,
        damage: found.damage,
        range: found.range,
        weight: found.weight || 0,
        magicBonus: 0,
        desc: found.desc,
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        isOfficial: true,
        mods: emptyCustomMods()
      });
      document.getElementById('search-weapon').value = '';
      recalculateAllStats();
      saveArchive(false);
    } else {
      openCustomEditor({ target: 'weapon', badge: 'NUOVA ARMA CUSTOM', heading: 'Crea Arma Personalizzata', initialData: { name: q } });
      document.getElementById('search-weapon').value = '';
    }
  });

  document.getElementById('btn-add-racial-trait')?.addEventListener('click', () => {
    const q = (document.getElementById('search-racial-trait')?.value || '').trim();
    const comp = getCompendium();
    const spEntry = Object.entries(comp.species || {}).find(
      ([k, v]) => k.toLowerCase() === q.toLowerCase() || toNameString(v?.name, currentLang).toLowerCase() === q.toLowerCase()
    );
    if (spEntry) {
      const [k, v] = spEntry;
      toArraySafe(v.traitsList).forEach((t) => {
        state.racialTraitsList.push({
          name: toNameString(t.name, currentLang) || 'Tratto', source: toNameString(v.name, currentLang) || k,
          desc: t.desc, pageRef: t.pageRef || v.pageRef || 'PHB 2024',
          isOfficial: true, mods: emptyCustomMods()
        });
      });
      document.getElementById('search-racial-trait').value = '';
      renderRacialTraitsList();
      recalculateAllStats();
      saveArchive(false);
      return;
    }
    openCustomEditor({ target: 'racial_trait', badge: 'NUOVO TRATTO CUSTOM', heading: 'Crea Tratto Razziale / Specie Custom', initialData: { name: q } });
    if (document.getElementById('search-racial-trait')) document.getElementById('search-racial-trait').value = '';
  });

  document.getElementById('btn-add-class-feature')?.addEventListener('click', () => {
    const q = (document.getElementById('search-class-feature')?.value || '').trim();
    const comp = getCompendium();
    let foundFeat = null;

    Object.values(comp.classes || {}).forEach((cls) => {
      if (!cls || typeof cls !== 'object') return;
      toArraySafe(cls.features).forEach((f) => {
        const fn = toNameString(f?.name, currentLang);
        if (fn && fn.toLowerCase() === q.toLowerCase()) foundFeat = { ...f, name: fn, source: toNameString(cls.name, currentLang) || '' };
      });
      if (cls.subclasses && typeof cls.subclasses === 'object') {
        Object.values(cls.subclasses).forEach((sub) => {
          if (!sub || typeof sub !== 'object') return;
          toArraySafe(sub.features).forEach((sf) => {
            const sn = toNameString(sf?.name, currentLang);
            if (sn && sn.toLowerCase() === q.toLowerCase()) foundFeat = { ...sf, name: sn, source: toNameString(sub.name, currentLang) || '' };
          });
        });
      }
    });

    if (foundFeat) {
      state.classFeaturesList.push({
        name: foundFeat.name, level: `Liv. ${foundFeat.level || 1}`, source: foundFeat.source, desc: foundFeat.desc,
        pageRef: foundFeat.pageRef || 'Manuale del Giocatore 2024 (PHB)', isOfficial: true, mods: emptyCustomMods()
      });
      document.getElementById('search-class-feature').value = '';
      renderClassFeaturesList();
      recalculateAllStats();
      saveArchive(false);
    } else {
      openCustomEditor({ target: 'class_feature', badge: 'NUOVO PRIVILEGIO CUSTOM', heading: 'Crea Privilegio di Classe / Sottoclasse Custom', initialData: { name: q } });
      if (document.getElementById('search-class-feature')) document.getElementById('search-class-feature').value = '';
    }
  });

  document.getElementById('btn-add-feat')?.addEventListener('click', () => {
    const q = (document.getElementById('search-feat')?.value || '').trim();
    const featsCat = getAllFeatsCatalog();
    const match = Object.values(featsCat).find(
      (f) => toNameString(f?.name, 'it').toLowerCase() === q.toLowerCase() || toNameString(f?.name, 'en').toLowerCase() === q.toLowerCase()
    );
    if (match) {
      state.featsList.push({
        name: toNameString(match.name, currentLang) || q, source: match.cat || 'Talento 2024', desc: match.desc || '',
        pageRef: match.pageRef || 'Manuale del Giocatore 2024 (PHB)', isOfficial: true, mods: emptyCustomMods()
      });
      document.getElementById('search-feat').value = '';
      renderFeatsList();
      recalculateAllStats();
      saveArchive(false);
    } else {
      openCustomEditor({ target: 'feat', badge: 'NUOVO TALENTO CUSTOM', heading: 'Crea Talento Personalizzato', initialData: { name: q } });
      if (document.getElementById('search-feat')) document.getElementById('search-feat').value = '';
    }
  });

  document.getElementById('btn-add-item')?.addEventListener('click', () => {
    const q = (document.getElementById('search-item')?.value || '').trim();
    const found = getAllItemsCatalog().find((it) => it.name.toLowerCase() === q.toLowerCase());
    if (found) {
      state.inventoryList.push({
        ...found, isOfficial: true, pageRef: found.pageRef || 'Manuale del Giocatore 2024 (PHB)', mods: emptyCustomMods()
      });
      document.getElementById('search-item').value = '';
      renderInventoryList();
      recalculateAllStats();
      saveArchive(false);
    } else {
      openCustomEditor({ target: 'item', badge: 'NUOVO OGGETTO CUSTOM', heading: 'Crea Oggetto o Armatura Personalizzata', initialData: { name: q } });
      if (document.getElementById('search-item')) document.getElementById('search-item').value = '';
    }
  });

  document.getElementById('btn-add-quickref')?.addEventListener('click', () => {
    const q = (document.getElementById('search-quickref')?.value || '').trim();
    if (!q) {
      openCustomEditor({ target: 'quickref', badge: 'NUOVO RIFERIMENTO CUSTOM', heading: 'Crea Potere / Risorsa Rapida Custom', initialData: { name: '' } });
      return;
    }
    const featsCat = getAllFeatsCatalog();
    const matchFeat = Object.values(featsCat).find((f) => toNameString(f?.name, 'it').toLowerCase() === q.toLowerCase());
    if (matchFeat) {
      state.quickRefList.push({
        name: toNameString(matchFeat.name, currentLang) || q, source: matchFeat.cat || 'Talento', desc: matchFeat.desc || '',
        pageRef: matchFeat.pageRef || 'PHB 2024', isOfficial: true, isAutoCombat: false, uses: [false, false, false], mods: emptyCustomMods()
      });
      document.getElementById('search-quickref').value = '';
      renderQuickRefList();
      saveArchive(false);
      return;
    }
    openCustomEditor({ target: 'quickref', badge: 'NUOVO RIFERIMENTO CUSTOM', heading: 'Crea Potere / Risorsa Rapida Custom', initialData: { name: q } });
    document.getElementById('search-quickref').value = '';
  });

  document.getElementById('input-portrait')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.portraitDataUrl = String(reader.result || '');
      applyStateToUI();
      saveArchive(false);
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-close-info-modal')?.addEventListener('click', closeInfoModal);
  document.getElementById('btn-ok-info-modal')?.addEventListener('click', closeInfoModal);
  document.getElementById('btn-save-info-modal')?.addEventListener('click', () => {
    if (activeInfoTarget?.onSaveCustom) {
      const txt = document.getElementById('modal-info-desc-custom')?.value || '';
      activeInfoTarget.onSaveCustom(txt);
    }
    closeInfoModal();
  });
  document.getElementById('btn-edit-custom-from-info')?.addEventListener('click', () => {
    const fn = activeInfoTarget?.onOpenEditor;
    closeInfoModal();
    if (typeof fn === 'function') fn();
  });

  document.getElementById('btn-close-custom-editor')?.addEventListener('click', closeCustomEditor);
  document.getElementById('btn-cancel-custom-editor')?.addEventListener('click', closeCustomEditor);
  document.getElementById('btn-save-custom-editor')?.addEventListener('click', saveCustomEditor);

  document.getElementById('btn-firebase-sync')?.addEventListener('click', () => {
    syncWithFirebaseCloud(true);
  });

  document.getElementById('btn-print')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('btn-export-pdf')?.addEventListener('click', async () => {
    try {
      const { PDFDocument, StandardFonts, rgb } = PDFLib;
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595.28, 841.89]);
      const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const title = `Scheda D&D 5.5e - ${state.charName || 'Personaggio'}`;
      pdfDoc.setTitle(title);
      pdfDoc.setSubject('DND55E_SMART_JSON:' + JSON.stringify(state));

      page.drawText(title, { x: 40, y: 790, size: 16, font, color: rgb(0.48, 0.11, 0.11) });
      page.drawText(`Classe: ${state.charClass || '—'} | Livello: ${state.charLevel || 1} | Specie: ${state.species || '—'}`, {
        x: 40, y: 765, size: 11, font: regular, color: rgb(0.15, 0.15, 0.15)
      });
      page.drawText(`CA: ${state.ac || 10} | PF Max: ${state.hpMax || 10} | Iniziativa: ${state.initiative || '+0'}`, {
        x: 40, y: 745, size: 11, font: regular, color: rgb(0.15, 0.15, 0.15)
      });

      const bytes = await pdfDoc.save();
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(state.charName || 'scheda_dnd_55e').replace(/\s+/g, '_')}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export PDF:', e);
      alert('Impossibile generare il PDF Smart in questo browser.');
    }
  });

  document.getElementById('input-import-pdf')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const pdfDoc = await PDFLib.PDFDocument.load(buf);
      const subj = pdfDoc.getSubject() || '';
      const prefix = 'DND55E_SMART_JSON:';
      if (!subj.startsWith(prefix)) {
        alert('Questo PDF non contiene dati Smart D&D 5.5e incorporati.');
        return;
      }
      const imported = JSON.parse(subj.slice(prefix.length));
      const newId = 'char_' + Date.now();
      unmarkCharacterIdDeleted(newId);
      archive.characters[newId] = { ...createDefaultCharacterData(), ...imported };
      archive.activeId = newId;
      state = archive.characters[newId];
      saveArchive(false);
      renderCharacterSelect();
      applyStateToUI();
      alert('Personaggio importato dal PDF Smart!');
    } catch (err) {
      console.error('Import PDF:', err);
      alert('Errore durante la lettura del PDF Smart.');
    } finally {
      e.target.value = '';
    }
  });
}

// ============================================================================
// AVVIO APPLICAZIONE & SERVICE WORKER
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderCharacterSelect();
  bindUIEvents();
  applyStateToUI();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  syncWithFirebaseCloud(false);
});
