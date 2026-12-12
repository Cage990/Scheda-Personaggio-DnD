// =========================================================================
// MOTORE SCHEDA PERSONAGGIO D&D 5.5E (4 PAGINE) - ARCHITETTURA MODULARE 2024
// =========================================================================

const ARCHIVE_STORAGE_KEY = 'dnd55e_characters_archive_v1';
const DELETED_IDS_STORAGE_KEY = 'dnd55e_deleted_ids_v1';
const BRANCH_CACHE_PREFIX = 'dnd55e_branch_2024_';
const DEFAULT_FIREBASE_URL = 'https://scheda-dnd-5-5e-default-rtdb.europe-west1.firebasedatabase.app';

const XP_NEXT_LEVEL = {
  1: 300, 2: 900, 3: 2700, 4: 6500, 5: 14000,
  6: 23000, 7: 34000, 8: 48000, 9: 64000, 10: 85000,
  11: 100000, 12: 120000, 13: 140000, 14: 165000, 15: 195000,
  16: 225000, 17: 265000, 18: 305000, 19: 355000, 20: 'MAX'
};

// CATALOGO INTEGRATO TALENTI 2024 (PHB 2024) CON REGOLA INTEGRALE E PAGINA
const BUILTIN_FEATS_2024 = {
  allerta: {
    name: { it: 'Allerta', en: 'Alert' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 200',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Competenza all'Iniziativa: Quando tiri per l'Iniziativa, puoi aggiungere il tuo Bonus di Competenza al tiro.\n• Scambio di Iniziativa: Subito dopo aver tirato per l'Iniziativa, puoi scambiare il tuo risultato di Iniziativa con quello di un alleato consenziente nello stesso combattimento. Non puoi effettuare questo scambio se tu o l'alleato avete la condizione Incapacitato.`
  },
  artigiano: {
    name: { it: 'Artigiano', en: 'Crafter' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 200',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Competenza negli Strumenti: Ottieni competenza in tre diversi Strumenti da Artigiano a tua scelta dalla tabella Fabbricazione Rapida.\n• Sconto: Ogni volta che acquisti un oggetto non magico, ricevi uno sconto del 20% sul prezzo.\n• Fabbricazione Rapida: Quando termini un Riposo Lungo, puoi fabbricare un pezzo di equipaggiamento dalla tabella Fabbricazione Rapida, purché tu possieda gli Strumenti da Artigiano associati e sia competente nel loro utilizzo. L'oggetto dura finché non termini un altro Riposo Lungo, dopodiché cade in pezzi.`
  },
  fortunato: {
    name: { it: 'Fortunato', en: 'Lucky' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Punti Fortuna: Hai un numero di Punti Fortuna pari al tuo Bonus di Competenza e puoi spenderli per i benefici sottostanti. Recuperi tutti i Punti Fortuna spesi quando termini un Riposo Lungo.\n• Vantaggio: Quando tiri un d20 per un Test d20, puoi spendere 1 Punto Fortuna per darti Vantaggio al tiro.\n• Svantaggio: Quando una creatura tira un d20 per un tiro per colpire contro di te, puoi spendere 1 Punto Fortuna per imporre Svantaggio a quel tiro.`
  },
  guaritore: {
    name: { it: 'Guaritore', en: 'Healer' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Medico da Battaglia: Se possiedi un Kit da Guaritore, puoi spendere un suo utilizzo e usare l'azione Aiuto per curare una creatura entro 1,5 metri da te. Quella creatura può spendere uno dei suoi Dadi Vita e tu tiri quel dado: la creatura recupera un numero di Punti Ferita pari al risultato del tiro più il tuo Bonus di Competenza.\n• Ritirare le Cure: Ogni volta che tiri un dado per determinare il numero di Punti Ferita che fai recuperare con un incantesimo o con il beneficio Medico da Battaglia di questo talento, puoi ritirare il dado se ottieni un 1, e devi usare il nuovo risultato.`
  },
  iniziato_magia: {
    name: { it: 'Iniziato alla Magia', en: 'Magic Initiate' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Due Trucchetti: Impari due trucchetti a tua scelta dalla lista degli incantesimi del Chierico, del Druido o del Mago. Intelligenza, Saggezza o Carisma è la tua caratteristica da incantatore per gli incantesimi di questo talento (scegli quando selezioni il talento).\n• Incantesimo di 1° Livello: Scegli un incantesimo di 1° livello dalla stessa lista selezionata per i trucchetti. Hai quell'incantesimo sempre preparato. Puoi lanciarlo una volta senza spendere uno slot incantesimo e recuperi la capacità di farlo in questo modo quando termini un Riposo Lungo. Puoi anche lanciare l'incantesimo usando qualsiasi slot incantesimo tu possieda.\n• Cambio Incantesimo: Ogni volta che ottieni un nuovo livello, puoi sostituire uno degli incantesimi scelti per questo talento con un altro incantesimo dello stesso livello dalla lista selezionata.\n• Ripetibile: Puoi selezionare questo talento più volte, scegliendo ogni volta una lista di incantesimi diversa.`
  },
  lottatore_taverna: {
    name: { it: 'Lottatore da Taverna', en: 'Tavern Brawler' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 202',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Colpo Senz'Armi Potenziato: Quando colpisci con il tuo Colpo Senz'Armi e infliggi danni, puoi infliggere danni contundenti pari a 1d4 più il tuo modificatore di Forza invece dei normali danni di un Colpo Senz'Armi.\n• Ritirare i Danni: Ogni volta che tiri un dado di danno per il tuo Colpo Senz'Armi, puoi ritirare il dado se ottieni un 1, e devi usare il nuovo risultato.\n• Armi Improvvisate: Hai competenza con le armi improvvisate.\n• Spinta: Quando colpisci una creatura con un Colpo Senz'Armi come parte dell'azione Attacco nel tuo turno, puoi infliggere danni al bersaglio e anche spingerlo di 1,5 metri lontano da te. Puoi usare questo beneficio solo una volta per turno.`
  },
  musicista: {
    name: { it: 'Musicista', en: 'Musician' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 202',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni i seguenti benefici:\n• Competenza negli Strumenti: Ottieni competenza in tre Strumenti Musicali a tua scelta.\n• Canto Incoraggiante: Quando termini un Riposo Breve o un Riposo Lungo, puoi suonare una melodia su uno Strumento Musicale in cui sei competente e concedere Ispirazione Eroica agli alleati che ascoltano la melodia. Il numero di alleati che puoi influenzare in questo modo è pari al tuo Bonus di Competenza.`
  },
  abile: {
    name: { it: 'Abile', en: 'Skilled' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nOttieni competenza in tre abilità o strumenti qualsiasi a tua scelta.\n• Ripetibile: Puoi selezionare questo talento più volte.`
  },
  robusto: {
    name: { it: 'Robusto', en: 'Tough' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 202',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nIl tuo massimo dei Punti Ferita aumenta di un ammontare pari al doppio del tuo livello del personaggio quando ottieni questo talento. Ogni volta che ottieni un livello da quel momento in poi, il tuo massimo dei Punti Ferita aumenta di ulteriori 2 Punti Ferita.`
  },
  selvaggio_attaccante: {
    name: { it: 'Selvaggio Attaccante', en: 'Savage Attacker' },
    cat: 'Talento di Origine',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 201',
    desc: `Prerequisito: Nessuno (Talento di Origine).\n\nTi sei addestrato a sferrare colpi particolarmente devastanti. Una volta per turno, quando colpisci un bersaglio con un'arma, puoi tirare due volte i dadi di danno dell'arma e usare uno qualsiasi dei due tiri contro il bersaglio.`
  },
  maestro_armi_pesanti: {
    name: { it: "Maestro d'Armi Pesanti", en: 'Great Weapon Master' },
    cat: 'Talento Generale (Liv. 4+)',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 204',
    desc: `Prerequisito: Livello 4+, Forza 13+.\n\nOttieni i seguenti benefici:\n• Aumento Punteggio di Caratteristica: Aumenta il tuo punteggio di Forza di 1, fino a un massimo di 20.\n• Maestria nelle Armi Pesanti: Quando colpisci una creatura con un'arma che possiede la proprietà Pesante come parte dell'azione Attacco nel tuo turno, puoi infliggere danni extra al bersaglio. I danni extra sono pari al tuo Bonus di Competenza.\n• Fendente: Subito dopo aver messo a segno un Colpo Critico con un'arma da mischia o aver ridotto una creatura a 0 Punti Ferita con una di esse, puoi effettuare un attacco con la stessa arma come Azione Bonus.`
  },
  sentinella: {
    name: { it: 'Sentinella', en: 'Sentinel' },
    cat: 'Talento Generale (Liv. 4+)',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 207',
    desc: `Prerequisito: Livello 4+, Forza o Destrezza 13+.\n\nOttieni i seguenti benefici:\n• Aumento Punteggio di Caratteristica: Aumenta il tuo punteggio di Forza o Destrezza di 1, fino a un massimo di 20.\n• Guardiano: Subito dopo che una creatura entro 1,5 metri da te esegue l'azione Disimpegno o colpisce un bersaglio diverso da te con un attacco, puoi effettuare un Attacco d'Opportunità contro quella creatura.\n• Arresto: Quando colpisci una creatura con un Attacco d'Opportunità, la Velocità della creatura diventa 0 per il resto del turno attuale.`
  },
  incantatore_guerra: {
    name: { it: 'Incantatore da Guerra', en: 'War Caster' },
    cat: 'Talento Generale (Liv. 4+)',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 209',
    desc: `Prerequisito: Livello 4+, Privilegio Incantesimi o Magia del Patto.\n\nOttieni i seguenti benefici:\n• Aumento Punteggio di Caratteristica: Aumenta il tuo punteggio di Intelligenza, Saggezza o Carisma di 1, fino a un massimo di 20.\n• Concentrazione: Hai Vantaggio ai Tiri Salvezza su Costituzione che effettui per mantenere la Concentrazione.\n• Incantesimi Reattivi: Quando una creatura provoca un Attacco d'Opportunità da te uscendo dalla tua portata, puoi usare la tua Reazione per lanciare un incantesimo contro la creatura invece di effettuare un Attacco d'Opportunità. L'incantesimo deve avere un tempo di lancio di 1 azione e deve bersagliare solo quella creatura.\n• Componenti Somatiche: Puoi eseguire le componenti somatiche degli incantesimi anche quando impugni armi o uno scudo in una o entrambe le mani.`
  },
  tiratore_scelto: {
    name: { it: 'Tiratore Scelto', en: 'Sharpshooter' },
    cat: 'Talento Generale (Liv. 4+)',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 207',
    desc: `Prerequisito: Livello 4+, Destrezza 13+.\n\nOttieni i seguenti benefici:\n• Aumento Punteggio di Caratteristica: Aumenta il tuo punteggio di Destrezza di 1, fino a un massimo di 20.\n• Aggirare Copertura: I tuoi attacchi a distanza con armi ignorano la Copertura Parziale e la Copertura a Tre Quarti.\n• Tirare in Mischia: Trovarsi entro 1,5 metri da un nemico non impone Svantaggio ai tuoi tiri per colpire con armi a distanza.\n• Tiri a Lunga Gittata: Attaccare a gittata lunga non impone Svantaggio ai tuoi tiri per colpire con armi a distanza.`
  },
  duellante_difensivo: {
    name: { it: 'Duellante Difensivo', en: 'Defensive Duelist' },
    cat: 'Talento Generale (Liv. 4+)',
    pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 203',
    desc: `Prerequisito: Livello 4+, Destrezza 13+.\n\nOttieni i seguenti benefici:\n• Aumento Punteggio di Caratteristica: Aumenta il tuo punteggio di Destrezza di 1, fino a un massimo di 20.\n• Parata: Se impugni un'arma Accurata e un'altra creatura ti colpisce con un attacco in mischia, puoi usare la tua Reazione per aggiungere il tuo Bonus di Competenza alla tua Classe Armatura contro quell'attacco, facendo potenzialmente mancare l'attacco. Ottieni questo bonus alla CA contro gli attacchi in mischia fino all'inizio del tuo turno successivo.`
  }
};

const I18N = {
  it: {
    appTitle: 'Scheda D&D 5.5e',
    localSaveActive: 'Salvataggio locale attivo',
    btnNewChar: '+ Nuovo',
    btnImportPdf: '⬆️ PDF',
    tabP1: '1. Combattimento',
    tabP2: '2. Tratti & Talenti',
    tabP3: '3. Inventario & Pesi',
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
    lblSpecies: 'RAZZA / SPECIE',
    phSpecies: 'es. Umano, Elfo, Nano...',
    lblAlignment: 'ALLINEAMENTO',
    phAlignment: 'es. Caotico Buono',
    lblPlayerXpNext: 'GIOCATORE • P.E. • PROSSIMO LIV.',
    phPlayer: 'Giocatore',
    statStr: 'FORZA', statDex: 'DESTREZZA', statCon: 'COSTITUZIONE',
    statInt: 'INTELLIGENZA', statWis: 'SAGGEZZA', statCha: 'CARISMA',
    lblSave: 'Tiro Salvezza',
    lblInspiration: 'ISPIRAZIONE',
    lblProfBonus: 'BONUS COMPETENZA',
    profLegendFull: '○ Nessuna   ● Comp.   ◉ Maestria',
    lblPassivePerception: 'SAGGEZZA (PERCEZIONE) PASSIVA',
    lblPassiveInvestigation: 'INTELLIGENZA (INDAGARE) PASSIVO',
    lblAc: 'CLASSE ARMATURA',
    lblInitiative: 'INIZIATIVA',
    boxArmorProt: 'ARMATURA, SCUDO, PROTEZIONI',
    boxResistances: 'VANTAGGI, RESISTENZE, IMMUNITÀ',
    lblHpMax: 'MASSIMO DEI PUNTI FERITA',
    boxHpCurrent: 'PUNTI FERITA ATTUALI',
    boxHpTemp: 'PUNTI FERITA TEMPORANEI',
    lblTotal: 'Totali',
    boxHitDice: 'DADI VITA',
    lblSuccesses: 'Successi',
    lblFailures: 'Fallimenti',
    boxDeathSaves: 'TIRI VS. MORTE',
    phSearchWeapon: '🔍 Cerca arma dal manuale (o scrivi arma custom)...',
    btnAddWeapon: '+ Arma',
    phAttacksNotes: 'Munizioni, proprietà speciali o trucchetti d\'attacco...',
    boxWeapons: 'ARMI & MUNIZIONI',
    lblVision: 'VISIONE',
    lblSpecialMove: 'MOVIMENTO SPECIALE',
    lblSpeed: 'VELOCITÀ',
    lblPerHour: "ALL'ORA",
    lblPerDay: 'AL GIORNO',
    boxSensesMove: 'SENSI E MOVIMENTO',
    boxQuickRef: 'RIFERIMENTO RAPIDO PER TALENTI, PRIVILEGI DI CLASSE E ALTRE ABILITÀ',
    modeAuto: 'Auto', modeMartial: 'Plancia Classe', modeSpells: 'Incantesimi',
    lblActiveClassSub: 'CLASSE & SOTTOCLASSE ATTIVA',
    lblSpellClass: 'CLASSE DA INCANTATORE',
    lblSpellAbility: 'CARATTERISTICA',
    lblSpellDc: 'CD TIRO SALVEZZA',
    lblSpellAtk: 'BONUS ATTACCO',
    optWis: 'SAG', optCha: 'CAR',
    cantrips: 'TRUCCHETTI', phCantrip: 'Trucchetto...', phSpell: 'Incantesimo...',
    tabSpells: '4. Incantesimi', tabClassFallback: '4. Classe',
    skills: {
      acrobatics: 'Acrobazia', animal_handling: 'Addestrare animali', arcana: 'Arcano',
      athletics: 'Atletica', stealth: 'Furtività', investigation: 'Indagare',
      deception: 'Inganno', intimidation: 'Intimidire', performance: 'Intrattenere',
      insight: 'Intuizione', medicine: 'Medicina', nature: 'Natura',
      perception: 'Percepire', persuasion: 'Persuasione', sleight_of_hand: 'Rapidità di mano',
      religion: 'Religione', survival: 'Sopravvivenza', history: 'Storia'
    }
  },
  en: {
    appTitle: 'D&D 5.5e Sheet',
    localSaveActive: 'Local autosave active',
    btnNewChar: '+ New',
    btnImportPdf: '⬆️ PDF',
    tabP1: '1. Combat',
    tabP2: '2. Traits & Feats',
    tabP3: '3. Gear & Weight',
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
    lblPlayerXpNext: 'PLAYER • XP • NEXT LVL',
    phPlayer: 'Player Name',
    statStr: 'STRENGTH', statDex: 'DEXTERITY', statCon: 'CONSTITUTION',
    statInt: 'INTELLIGENCE', statWis: 'WISDOM', statCha: 'CHARISMA',
    lblSave: 'Saving Throw',
    lblInspiration: 'INSPIRATION',
    lblProfBonus: 'PROFICIENCY BONUS',
    profLegendFull: '○ None   ● Prof.   ◉ Expertise',
    lblPassivePerception: 'PASSIVE WISDOM (PERCEPTION)',
    lblPassiveInvestigation: 'PASSIVE INTELLIGENCE (INVESTIGATION)',
    lblAc: 'ARMOR CLASS',
    lblInitiative: 'INITIATIVE',
    boxArmorProt: 'ARMOR, SHIELD, PROTECTIONS',
    boxResistances: 'ADVANTAGES, RESISTANCES, IMMUNITIES',
    lblHpMax: 'HIT POINT MAXIMUM',
    boxHpCurrent: 'CURRENT HIT POINTS',
    boxHpTemp: 'TEMPORARY HIT POINTS',
    lblTotal: 'Total',
    boxHitDice: 'HIT DICE',
    lblSuccesses: 'Successes',
    lblFailures: 'Failures',
    boxDeathSaves: 'DEATH SAVES',
    phSearchWeapon: '🔍 Search manual weapon (or type custom weapon)...',
    btnAddWeapon: '+ Weapon',
    phAttacksNotes: 'Ammunition, special properties or attack cantrips...',
    boxWeapons: 'WEAPONS & AMMUNITION',
    lblVision: 'VISION',
    lblSpecialMove: 'SPECIAL MOVEMENT',
    lblSpeed: 'SPEED',
    lblPerHour: 'PER HOUR',
    lblPerDay: 'PER DAY',
    boxSensesMove: 'SENSES & MOVEMENT',
    boxQuickRef: 'QUICK REFERENCE FOR FEATS, CLASS FEATURES & OTHER ABILITIES',
    modeAuto: 'Auto', modeMartial: 'Class Board', modeSpells: 'Spells',
    lblActiveClassSub: 'ACTIVE CLASS & SUBCLASS',
    lblSpellClass: 'SPELLCASTING CLASS',
    lblSpellAbility: 'ABILITY',
    lblSpellDc: 'SPELL SAVE DC',
    lblSpellAtk: 'ATTACK BONUS',
    optWis: 'WIS', optCha: 'CHA',
    cantrips: 'CANTRIPS', phCantrip: 'Cantrip...', phSpell: 'Spell...',
    tabSpells: '4. Spells', tabClassFallback: '4. Class',
    skills: {
      acrobatics: 'Acrobatics', animal_handling: 'Animal Handling', arcana: 'Arcana',
      athletics: 'Athletics', stealth: 'Stealth', investigation: 'Investigation',
      deception: 'Deception', intimidation: 'Intimidation', performance: 'Performance',
      insight: 'Insight', medicine: 'Medicine', nature: 'Nature',
      perception: 'Perception', persuasion: 'Persuasion', sleight_of_hand: 'Sleight of Hand',
      religion: 'Religion', survival: 'Survival', history: 'History'
    }
  }
};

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
    isPlaceholder: true,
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
    score_str: 10, score_dex: 10, score_con: 10,
    score_int: 10, score_wis: 10, score_cha: 10,
    inspiration: false,
    ac: 10,
    initiative: '+0',
    vision: 'Normale',
    size: 'Media',
    speed: '9 m',
    speedHour: '4,5 km',
    speedDay: '36 km',
    hpMax: 10,
    hpCurrent: 10,
    hpTemp: 0,
    hitDiceTotal: '1d8',
    hitDiceCurrent: '1',
    languages: 'Comune + 2 linguaggi standard a scelta',
    otherProficiencies: '',
    prof_armor_light: false,
    prof_armor_medium: false,
    prof_armor_heavy: false,
    prof_armor_shield: false,
    prof_wp_simple: false,
    prof_wp_martial: false,
    coin_cp: 0, coin_sp: 0, coin_ep: 0, coin_gp: 0, coin_pp: 0,
    proficiencies: {},
    spentPips: {},
    weaponsList: [],
    inventoryList: [],
    racialTraitsList: [],
    classFeaturesList: [],
    featsList: [],
    quickRefList: [],
    p3Override: 'auto',
    portraitBase64: ''
  };
}

let archiveState = { activeId: null, characters: {} };
let deletedCharacterIds = new Set();
let charData = createEmptyCharData();
let remoteBranches = { species: {}, classes: {}, backgrounds: {}, feats: {}, equipment: { weapons: {}, items: {} }, spells: {} };
let activeModalContext = null;

function getCompendium() {
  const localComp = window.DND_COMPENDIUM_2024 || {};
  return {
    species: { ...(localComp.species || {}), ...(remoteBranches.species || {}) },
    classes: { ...(localComp.classes || {}), ...(remoteBranches.classes || {}) },
    backgrounds: { ...(localComp.backgrounds || {}), ...(remoteBranches.backgrounds || {}) },
    feats: { ...BUILTIN_FEATS_2024, ...(localComp.feats || {}), ...(remoteBranches.feats || {}) },
    equipment: {
      weapons: { ...(localComp.equipment?.weapons || {}), ...(remoteBranches.equipment?.weapons || {}) },
      items: { ...(localComp.equipment?.items || {}), ...(remoteBranches.equipment?.items || {}) }
    },
    spells: { ...(localComp.spells || {}), ...(remoteBranches.spells || {}) }
  };
}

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

function makeItemId(prefix = 'it') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

// =========================================================================
// INIZIALIZZAZIONE
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadDeletedIds();
  loadArchiveFromStorage();
  loadCachedBranches();

  const langSel = document.getElementById('select-lang');
  if (langSel) langSel.value = getLang();

  buildSpellsGrid();
  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateFormFromData();
  populateDatalistsFromCompendium();
  renderAllStructuredSections();
  refreshCharacterSelector();
  applyLanguage();
  bindEvents();
  recalculateAll();
  registerServiceWorker();

  // Caricamento modulare e leggero delle branche dal nuovo nodo dnd_2024/
  fetchModularBranchesSilently();
});

// =========================================================================
// GESTIONE BRANCHE MODULARI FIREBASE (dnd_2024/<branch>)
// =========================================================================
function loadCachedBranches() {
  ['species', 'classes', 'backgrounds', 'feats', 'equipment', 'spells'].forEach(branch => {
    try {
      const raw = localStorage.getItem(BRANCH_CACHE_PREFIX + branch);
      if (raw) remoteBranches[branch] = JSON.parse(raw);
    } catch (err) {}
  });
}

async function fetchModularBranchesSilently() {
  const baseUrl = charData.firebaseUrl || DEFAULT_FIREBASE_URL;
  if (!baseUrl) return;
  const branches = ['species', 'classes', 'backgrounds', 'feats', 'equipment', 'spells'];

  await Promise.all(branches.map(async (branch) => {
    try {
      const res = await fetch(`${baseUrl}/dnd_2024/${branch}.json`);
      if (!res.ok) return;
      const data = await res.json();
      if (data && typeof data === 'object') {
        remoteBranches[branch] = data;
        localStorage.setItem(BRANCH_CACHE_PREFIX + branch, JSON.stringify(data));
      }
    } catch (err) {}
  }));

  populateDatalistsFromCompendium();
}

async function publishModularBranchesToFirebase(baseUrl) {
  const localComp = window.DND_COMPENDIUM_2024;
  if (!localComp || !baseUrl) return;

  const payloadByBranch = {
    species: { ...(localComp.species || {}), ...(remoteBranches.species || {}) },
    classes: { ...(localComp.classes || {}), ...(remoteBranches.classes || {}) },
    backgrounds: { ...(localComp.backgrounds || {}), ...(remoteBranches.backgrounds || {}) },
    feats: { ...BUILTIN_FEATS_2024, ...(localComp.feats || {}), ...(remoteBranches.feats || {}) },
    equipment: {
      weapons: { ...(localComp.equipment?.weapons || {}), ...(remoteBranches.equipment?.weapons || {}) },
      items: { ...(localComp.equipment?.items || {}), ...(remoteBranches.equipment?.items || {}) }
    },
    spells: { ...(localComp.spells || {}), ...(remoteBranches.spells || {}) }
  };

  await Promise.all(Object.entries(payloadByBranch).map(async ([branch, data]) => {
    try {
      const res = await fetch(`${baseUrl}/dnd_2024/${branch}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        remoteBranches[branch] = data;
        localStorage.setItem(BRANCH_CACHE_PREFIX + branch, JSON.stringify(data));
      }
    } catch (err) {}
  }));
}

function populateDatalistsFromCompendium() {
  const comp = getCompendium();

  // 1. Talenti
  const featList = document.getElementById('list-feats');
  if (featList) {
    featList.innerHTML = Object.values(comp.feats || {})
      .map(f => `<option value="${getLocalizedLabel(f.name)}">`).join('');
  }

  // 2. Background
  const bgList = document.getElementById('list-backgrounds');
  if (bgList) {
    bgList.innerHTML = Object.values(comp.backgrounds || {})
      .map(b => `<option value="${getLocalizedLabel(b.name)}">`).join('');
  }

  // 3. Specie
  const spList = document.getElementById('list-species');
  if (spList) {
    spList.innerHTML = Object.values(comp.species || {})
      .map(s => `<option value="${getLocalizedLabel(s.name)}">`).join('');
  }

  // 4. Privilegi di Classe & Sottoclasse
  const cfList = document.getElementById('list-class-features');
  const allAbilList = document.getElementById('list-all-abilities');
  const collectedNames = new Set();

  Object.values(comp.classes || {}).forEach(cls => {
    Object.values(cls.features || {}).forEach(arr => {
      if (Array.isArray(arr)) arr.forEach(f => collectedNames.add(getLocalizedLabel(f.name)));
    });
    Object.values(cls.subclasses || {}).forEach(sub => {
      Object.values(sub.features || {}).forEach(arr => {
        if (Array.isArray(arr)) arr.forEach(f => collectedNames.add(getLocalizedLabel(f.name)));
      });
    });
  });

  if (cfList) cfList.innerHTML = Array.from(collectedNames).map(n => `<option value="${n}">`).join('');
  if (allAbilList) {
    const featNames = Object.values(comp.feats || {}).map(f => getLocalizedLabel(f.name));
    const combined = Array.from(new Set([...collectedNames, ...featNames]));
    allAbilList.innerHTML = combined.map(n => `<option value="${n}">`).join('');
  }

  // 5. Armi
  const wpList = document.getElementById('list-weapons');
  if (wpList) {
    wpList.innerHTML = Object.values(comp.equipment?.weapons || {})
      .map(w => `<option value="${getLocalizedLabel(w.name)}">`).join('');
  }

  // 6. Oggetti & Armature
  const itList = document.getElementById('list-items');
  if (itList) {
    itList.innerHTML = Object.values(comp.equipment?.items || {})
      .map(it => `<option value="${getLocalizedLabel(it.name)}">`).join('');
  }

  // 7. Incantesimi
  if (comp.spells) {
    for (let lvl = 0; lvl <= 9; lvl++) {
      const dl = document.getElementById(`list-spells-${lvl}`);
      const lvlSpells = comp.spells[String(lvl)];
      if (dl && lvlSpells) {
        dl.innerHTML = Object.values(lvlSpells)
          .map(sp => `<option value="${getLocalizedLabel(sp.name)}">`).join('');
      }
    }
  }
}

// =========================================================================
// POPUP MODALE CONSULTAZIONE REGOLA DAL MANUALE (SOLA LETTURA PER VOCI UFFICIALI)
// =========================================================================
function openManualInfoModal({
  badge = 'MANUALE DEL GIOCATORE 2024',
  title = '',
  pageRef = 'Manuale del Giocatore 2024 (PHB)',
  meta = '',
  desc = '',
  isOfficial = true,
  onSaveCustom = null
}) {
  const modal = document.getElementById('manual-info-modal');
  if (!modal) return;

  document.getElementById('modal-info-badge').textContent = badge;
  document.getElementById('modal-info-title').textContent = title;

  const pageEl = document.getElementById('modal-info-page-ref');
  if (pageEl) {
    pageEl.textContent = pageRef || 'Manuale del Giocatore 2024 (5.5e)';
    pageEl.style.display = pageRef ? 'inline-block' : 'none';
  }

  const metaEl = document.getElementById('modal-info-meta');
  if (metaEl) {
    metaEl.textContent = meta;
    metaEl.style.display = meta ? 'block' : 'none';
  }

  const readOnlyBox = document.getElementById('modal-info-desc-readonly');
  const customTextarea = document.getElementById('modal-info-desc-custom');
  const saveBtn = document.getElementById('btn-save-info-modal');
  const footerNote = document.getElementById('modal-info-footer-note');

  if (isOfficial) {
    if (readOnlyBox) {
      readOnlyBox.hidden = false;
      readOnlyBox.textContent = desc || 'Nessuna descrizione aggiuntiva disponibile.';
    }
    if (customTextarea) customTextarea.hidden = true;
    if (saveBtn) saveBtn.hidden = true;
    if (footerNote) footerNote.textContent = 'Testo ufficiale del Manuale 2024 • Sola lettura';
    activeModalContext = null;
  } else {
    if (readOnlyBox) readOnlyBox.hidden = true;
    if (customTextarea) {
      customTextarea.hidden = false;
      customTextarea.value = desc || '';
    }
    if (saveBtn) saveBtn.hidden = false;
    if (footerNote) footerNote.textContent = 'Voce personalizzata • Puoi modificare la tua nota';
    activeModalContext = { onSaveCustom };
  }

  modal.hidden = false;
}

function closeManualInfoModal() {
  const modal = document.getElementById('manual-info-modal');
  if (modal) modal.hidden = true;
  activeModalContext = null;
}

function saveManualInfoModal() {
  const customTextarea = document.getElementById('modal-info-desc-custom');
  if (activeModalContext && typeof activeModalContext.onSaveCustom === 'function' && customTextarea) {
    activeModalContext.onSaveCustom(customTextarea.value);
  }
  closeManualInfoModal();
}

// =========================================================================
// RENDERING E GESTIONE DELLE SEZIONI STRUTTURATE (COMPATTE + POPUP i)
// =========================================================================
function renderAllStructuredSections() {
  renderWeaponsList();
  renderInventoryList();
  renderGenericStructuredList('racialTraitsList', 'racial-traits-container', 'TRATTO DI SPECIE 2024');
  renderGenericStructuredList('classFeaturesList', 'class-features-container', 'PRIVILEGIO DI CLASSE 2024');
  renderGenericStructuredList('featsList', 'feats-container', 'TALENTO 2024');
  renderQuickRefList();
}

// 1. ARMI & MUNIZIONI (PAGINA 1)
function findWeaponInDb(query) {
  const weapons = getCompendium().equipment?.weapons;
  if (!weapons || !query) return null;
  const q = query.trim().toLowerCase();
  return Object.values(weapons).find(w =>
    (w.name?.it || '').toLowerCase() === q || (w.name?.en || '').toLowerCase() === q
  ) || null;
}

function computeWeaponStatsFromDb(w) {
  const lvl = Math.max(1, Math.min(20, parseInt(charData.charLevel || 1, 10)));
  const prof = getProficiencyBonus(lvl);
  const strMod = getMod(charData.score_str || 10);
  const dexMod = getMod(charData.score_dex || 10);

  let abilityMod = strMod;
  if (w.ranged) abilityMod = dexMod;
  else if (w.finesse) abilityMod = Math.max(strMod, dexMod);

  const atkBonus = formatBonus(abilityMod + prof);
  const dmgModStr = abilityMod === 0 ? '' : (abilityMod > 0 ? `+${abilityMod}` : `${abilityMod}`);
  const dmgType = getLocalizedLabel(w.dmgType);
  const masteryTag = w.mastery ? ` (${w.mastery})` : '';

  const fullDesc = getLocalizedLabel(w.desc) ||
    `Danni base: ${w.dice} ${dmgType}.\nProprietà: ${w.finesse ? 'Accurata, ' : ''}${w.ranged ? 'A Distanza' : 'Mischia'}.\nMaestria nell'Arma (2024): ${w.mastery || 'Nessuna'}.`;

  return {
    name: getLocalizedLabel(w.name),
    bonus: atkBonus,
    dmg: `${w.dice}${dmgModStr} ${dmgType}${masteryTag}`,
    range: w.range || (w.ranged ? '24/96 m' : '1,5 m'),
    weight: typeof w.weight === 'number' ? w.weight : 1,
    pageRef: w.pageRef || 'Manuale del Giocatore 2024 (PHB) • Pag. 213–215',
    desc: fullDesc
  };
}

function addWeaponItem() {
  const input = document.getElementById('search-weapon');
  const query = (input?.value || '').trim();
  if (!query) return;

  if (!Array.isArray(charData.weaponsList)) charData.weaponsList = [];
  const weaponsMap = getCompendium().equipment?.weapons || {};
  const dbWeapon = findWeaponInDb(query);

  if (dbWeapon) {
    const stats = computeWeaponStatsFromDb(dbWeapon);
    charData.weaponsList.push({
      id: makeItemId('wp'),
      dbKey: Object.keys(weaponsMap).find(k => weaponsMap[k] === dbWeapon) || '',
      isOfficial: true,
      pageRef: stats.pageRef,
      name: stats.name,
      bonus: stats.bonus,
      dmg: stats.dmg,
      range: stats.range,
      weight: stats.weight,
      desc: stats.desc
    });
  } else {
    charData.weaponsList.push({
      id: makeItemId('wp'),
      dbKey: '',
      isOfficial: false,
      pageRef: 'Arma Personalizzata',
      name: query,
      bonus: '+0',
      dmg: '1d6',
      range: '1,5 m',
      weight: 1,
      desc: 'Arma personalizzata.'
    });
  }

  if (input) input.value = '';
  renderWeaponsList();
  recalculateEncumbrance();
  saveToLocalStorage();
}

function recalculateAllWeapons() {
  if (!Array.isArray(charData.weaponsList)) return;
  const weaponsMap = getCompendium().equipment?.weapons || {};
  charData.weaponsList.forEach(wp => {
    const dbWeapon = (wp.dbKey && weaponsMap[wp.dbKey]) || findWeaponInDb(wp.name);
    if (dbWeapon) {
      const stats = computeWeaponStatsFromDb(dbWeapon);
      wp.bonus = stats.bonus;
      wp.dmg = stats.dmg;
      wp.isOfficial = true;
      wp.pageRef = stats.pageRef;
      wp.desc = stats.desc;
    }
  });
  renderWeaponsList();
  saveToLocalStorage();
}

function renderWeaponsList() {
  const container = document.getElementById('weapons-rows-container');
  if (!container) return;
  if (!Array.isArray(charData.weaponsList)) charData.weaponsList = [];

  container.innerHTML = '';
  charData.weaponsList.forEach((wp, idx) => {
    const row = document.createElement('div');
    row.className = 'weapon-struct-row';
    row.innerHTML = `
      <input type="text" data-wp-field="name" value="${escapeHtml(wp.name)}" placeholder="Arma">
      <input type="text" data-wp-field="bonus" value="${escapeHtml(wp.bonus)}" placeholder="+0">
      <input type="text" data-wp-field="dmg" value="${escapeHtml(wp.dmg)}" placeholder="1d8+3">
      <input type="text" data-wp-field="range" value="${escapeHtml(wp.range || '')}" placeholder="1,5 m">
      <input type="number" step="0.1" data-wp-field="weight" value="${wp.weight ?? 0}" placeholder="kg">
      <div class="row-actions-pair">
        <button type="button" class="info-i-btn" title="Consulta regola arma">i</button>
        <button type="button" class="remove-x-btn" title="Rimuovi arma">×</button>
      </div>
    `;

    row.querySelectorAll('[data-wp-field]').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const f = e.target.dataset.wpField;
        wp[f] = f === 'weight' ? (parseFloat(e.target.value) || 0) : e.target.value;
        if (f === 'weight') recalculateEncumbrance();
        saveToLocalStorage();
      });
    });

    row.querySelector('.info-i-btn').addEventListener('click', () => {
      const weaponsMap = getCompendium().equipment?.weapons || {};
      const dbWeapon = (wp.dbKey && weaponsMap[wp.dbKey]) || findWeaponInDb(wp.name);
      const stats = dbWeapon ? computeWeaponStatsFromDb(dbWeapon) : null;
      openManualInfoModal({
        badge: 'ARMA & MAESTRIA 2024',
        title: wp.name || 'Arma',
        pageRef: stats ? stats.pageRef : (wp.pageRef || 'Arma Personalizzata'),
        meta: `Attacco: ${wp.bonus} • Danni: ${wp.dmg} • Gittata: ${wp.range || '—'}`,
        desc: stats ? stats.desc : (wp.desc || ''),
        isOfficial: Boolean(dbWeapon || wp.isOfficial),
        onSaveCustom: (newDesc) => {
          wp.desc = newDesc;
          saveToLocalStorage();
        }
      });
    });

    row.querySelector('.remove-x-btn').addEventListener('click', () => {
      charData.weaponsList.splice(idx, 1);
      renderWeaponsList();
      recalculateEncumbrance();
      saveToLocalStorage();
    });

    container.appendChild(row);
  });
}

// 2. INVENTARIO STRUTTURATO (PAGINA 3) + CALCOLO DINAMICO CA E INGOMBRO
function findItemInDb(query) {
  const items = getCompendium().equipment?.items;
  if (!items || !query) return null;
  const q = query.trim().toLowerCase();
  return Object.values(items).find(it =>
    (it.name?.it || '').toLowerCase() === q || (it.name?.en || '').toLowerCase() === q
  ) || null;
}

function addInventoryItem() {
  const input = document.getElementById('search-item');
  const query = (input?.value || '').trim();
  if (!query) return;

  if (!Array.isArray(charData.inventoryList)) charData.inventoryList = [];
  const dbItem = findItemInDb(query);

  if (dbItem) {
    const isEquip = dbItem.cat === 'armor' || dbItem.cat === 'shield';
    if (dbItem.cat === 'armor') {
      charData.inventoryList.forEach(existing => {
        if (existing.cat === 'armor') existing.worn = false;
      });
    }
    charData.inventoryList.push({
      id: makeItemId('inv'),
      isOfficial: true,
      pageRef: dbItem.pageRef || 'Manuale del Giocatore 2024 (PHB) • Pag. 219–229',
      name: getLocalizedLabel(dbItem.name),
      qty: 1,
      weight: typeof dbItem.weight === 'number' ? dbItem.weight : 0.5,
      inBag: !isEquip,
      inPocket: false,
      worn: isEquip,
      cat: dbItem.cat || 'gear',
      acBase: dbItem.acBase ?? null,
      dexCap: dbItem.dexCap !== undefined ? dbItem.dexCap : null,
      acBonus: dbItem.acBonus ?? 0,
      desc: getLocalizedLabel(dbItem.note) || ''
    });
  } else {
    charData.inventoryList.push({
      id: makeItemId('inv'),
      isOfficial: false,
      pageRef: 'Oggetto Personalizzato',
      name: query,
      qty: 1,
      weight: 0.5,
      inBag: true,
      inPocket: false,
      worn: false,
      cat: 'gear',
      acBase: null,
      dexCap: null,
      acBonus: 0,
      desc: 'Oggetto personalizzato.'
    });
  }

  if (input) input.value = '';
  renderInventoryList();
  recalculateArmorClassFromWorn();
  recalculateEncumbrance();
  saveToLocalStorage();
}

function renderInventoryList() {
  const container = document.getElementById('inventory-rows-container');
  if (!container) return;
  if (!Array.isArray(charData.inventoryList)) charData.inventoryList = [];

  container.innerHTML = '';
  charData.inventoryList.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = `inv-struct-row ${item.worn ? 'is-worn' : ''}`;
    row.innerHTML = `
      <input type="text" data-inv-field="name" value="${escapeHtml(item.name)}" placeholder="Oggetto">
      <input type="number" min="0" data-inv-field="qty" value="${item.qty ?? 1}">
      <input type="number" step="0.1" min="0" data-inv-field="weight" value="${item.weight ?? 0}">
      <input type="checkbox" data-inv-field="inBag" ${item.inBag ? 'checked' : ''} title="Nello Zaino (Z)">
      <input type="checkbox" data-inv-field="inPocket" ${item.inPocket ? 'checked' : ''} title="In Tasca (T)">
      <input type="checkbox" data-inv-field="worn" ${item.worn ? 'checked' : ''} title="Indossato / Equipaggiato (I)">
      <div class="row-actions-pair">
        <button type="button" class="info-i-btn" title="Consulta descrizione oggetto">i</button>
        <button type="button" class="remove-x-btn" title="Rimuovi oggetto">×</button>
      </div>
    `;

    row.querySelectorAll('[data-inv-field]').forEach(el => {
      const evType = el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(evType, (e) => {
        const f = e.target.dataset.invField;
        if (el.type === 'checkbox') {
          item[f] = e.target.checked;
          if (f === 'worn') {
            if (item.worn && item.cat === 'armor') {
              charData.inventoryList.forEach(other => {
                if (other !== item && other.cat === 'armor') other.worn = false;
              });
            }
            renderInventoryList();
            recalculateArmorClassFromWorn();
          }
        } else if (f === 'qty' || f === 'weight') {
          item[f] = parseFloat(e.target.value) || 0;
        } else {
          item[f] = e.target.value;
        }
        recalculateEncumbrance();
        saveToLocalStorage();
      });
    });

    row.querySelector('.info-i-btn').addEventListener('click', () => {
      const dbItem = findItemInDb(item.name);
      openManualInfoModal({
        badge: 'EQUIPAGGIAMENTO 2024',
        title: item.name || 'Oggetto',
        pageRef: dbItem ? (dbItem.pageRef || 'Manuale del Giocatore 2024 (PHB) • Pag. 219–229') : (item.pageRef || 'Oggetto Personalizzato'),
        meta: `Quantità: ${item.qty} • Peso unitario: ${item.weight} kg${item.worn ? ' • [Indossato]' : ''}`,
        desc: dbItem ? getLocalizedLabel(dbItem.note) : (item.desc || ''),
        isOfficial: Boolean(dbItem || item.isOfficial),
        onSaveCustom: (newDesc) => {
          item.desc = newDesc;
          saveToLocalStorage();
        }
      });
    });

    row.querySelector('.remove-x-btn').addEventListener('click', () => {
      const wasWorn = item.worn;
      charData.inventoryList.splice(idx, 1);
      renderInventoryList();
      if (wasWorn) recalculateArmorClassFromWorn();
      recalculateEncumbrance();
      saveToLocalStorage();
    });

    container.appendChild(row);
  });
}

function recalculateArmorClassFromWorn() {
  const dexMod = getMod(charData.score_dex || 10);
  const conMod = getMod(charData.score_con || 10);
  const wisMod = getMod(charData.score_wis || 10);
  const cls = charData.charClass || '';

  const wornItems = (charData.inventoryList || []).filter(it => it.worn);
  const wornArmor = wornItems.find(it => it.cat === 'armor' && typeof it.acBase === 'number');
  const shieldBonus = wornItems
    .filter(it => it.cat === 'shield' || (it.acBonus && it.cat !== 'armor'))
    .reduce((acc, it) => acc + (parseInt(it.acBonus, 10) || 0), 0);

  let baseAc = 10 + dexMod;
  let summaryLines = [];

  if (wornArmor) {
    const dexContrib = wornArmor.dexCap === null ? dexMod : Math.min(dexMod, wornArmor.dexCap);
    baseAc = wornArmor.acBase + dexContrib;
    summaryLines.push(`${wornArmor.name} (${wornArmor.acBase}${wornArmor.dexCap === 0 ? '' : (wornArmor.dexCap === 2 ? ' + Des max 2' : ' + Des')})`);
  } else if (cls === 'barbaro') {
    baseAc = 10 + dexMod + conMod;
    summaryLines.push('Difesa Senza Armatura Barbaro (10 + Des + Cos)');
  } else if (cls === 'monaco' && shieldBonus === 0) {
    baseAc = 10 + dexMod + wisMod;
    summaryLines.push('Difesa Senza Armatura Monaco (10 + Des + Sag)');
  } else {
    summaryLines.push('Nessuna armatura (10 + Des)');
  }

  wornItems.filter(it => it !== wornArmor && (it.cat === 'shield' || it.acBonus)).forEach(extra => {
    summaryLines.push(`${extra.name} (+${extra.acBonus || 2})`);
  });

  const finalAc = baseAc + shieldBonus;
  charData.ac = finalAc;
  const acInput = document.getElementById('input-ac');
  if (acInput) acInput.value = finalAc;

  const protBox = document.getElementById('textarea-armor-protections');
  if (protBox) {
    protBox.value = summaryLines.join('\n');
    charData.armorProtections = protBox.value;
  }
}

function recalculateEncumbrance() {
  const strScore = parseInt(charData.score_str || 10, 10);
  const lightLimit = +(strScore * 2.5).toFixed(1);
  const heavyLimit = +(strScore * 5).toFixed(1);
  const maxLimit = +(strScore * 7.5).toFixed(1);
  const pushLimit = +(strScore * 15).toFixed(1);

  document.getElementById('enc-light').textContent = `${lightLimit} kg`;
  document.getElementById('enc-heavy').textContent = `${heavyLimit} kg`;
  document.getElementById('enc-max').textContent = `${maxLimit} kg`;
  document.getElementById('enc-push').textContent = `${pushLimit} kg`;

  const coinsCount = ['coin_pp', 'coin_gp', 'coin_ep', 'coin_sp', 'coin_cp']
    .reduce((sum, k) => sum + (parseInt(charData[k], 10) || 0), 0);
  const coinsWeight = coinsCount / 100;
  const coinsEl = document.getElementById('coins-weight-val');
  if (coinsEl) coinsEl.textContent = coinsWeight.toFixed(2);

  const weaponsWeight = (charData.weaponsList || []).reduce((sum, w) => sum + (parseFloat(w.weight) || 0), 0);
  let allItemsWeight = weaponsWeight + coinsWeight;
  let carriedWeight = weaponsWeight + coinsWeight;

  (charData.inventoryList || []).forEach(it => {
    const rowW = (parseFloat(it.qty) || 0) * (parseFloat(it.weight) || 0);
    allItemsWeight += rowW;
    if (it.worn || it.inBag || it.inPocket) carriedWeight += rowW;
  });

  const totAllEl = document.getElementById('weight-total-all');
  const totCarEl = document.getElementById('weight-total-carried');
  if (totAllEl) totAllEl.textContent = allItemsWeight.toFixed(1);
  if (totCarEl) totCarEl.textContent = carriedWeight.toFixed(1);

  const banner = document.getElementById('encumbrance-status-banner');
  if (banner) {
    if (carriedWeight > heavyLimit) {
      banner.className = 'encumbrance-heavy';
      banner.textContent = `Ingombro Pesante (${carriedWeight.toFixed(1)} kg > ${heavyLimit} kg): Mov. -6 m, Svantaggio For/Des/Cos`;
    } else if (carriedWeight > lightLimit) {
      banner.className = 'encumbrance-warn';
      banner.textContent = `Ingombro Leggero (${carriedWeight.toFixed(1)} kg > ${lightLimit} kg): Movimento -3 m`;
    } else {
      banner.className = 'encumbrance-ok';
      banner.textContent = `Carico Normale (${carriedWeight.toFixed(1)} / ${lightLimit} kg)`;
    }
  }
}

// 3. TRATTI RAZZIALI, PRIVILEGI DI CLASSE, TALENTI & RIFERIMENTO RAPIDO (COMPATTI!)
function findFeatInCatalog(query) {
  if (!query) return null;
  const q = query.trim().toLowerCase();
  const catalog = getCompendium().feats || {};
  return Object.values(catalog).find(f =>
    (f.name?.it || '').toLowerCase() === q || (f.name?.en || '').toLowerCase() === q
  ) || null;
}

function findOfficialRuleTextByTitle(title) {
  const q = (title || '').trim().toLowerCase();
  if (!q) return null;
  const comp = getCompendium();

  const feat = findFeatInCatalog(q);
  if (feat) return { desc: getLocalizedLabel(feat.desc), pageRef: feat.pageRef };

  for (const sp of Object.values(comp.species || {})) {
    const tr = (sp.traitsList || []).find(item => item.name.toLowerCase() === q || item.name.toLowerCase().startsWith(q));
    if (tr) return { desc: tr.desc, pageRef: tr.pageRef };
  }

  for (const cls of Object.values(comp.classes || {})) {
    for (const arr of Object.values(cls.features || {})) {
      const f = (arr || []).find(item => item.name.toLowerCase() === q || item.name.toLowerCase().startsWith(q));
      if (f) return { desc: f.desc, pageRef: f.pageRef };
    }
  }

  return null;
}

function renderGenericStructuredList(listKey, containerId, badgeLabel) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!Array.isArray(charData[listKey])) charData[listKey] = [];

  container.innerHTML = '';
  charData[listKey].forEach((entry, idx) => {
    const shortTag = entry.shortTag || entry.source || '';
    const card = document.createElement('div');
    card.className = 'struct-item-card';
    card.innerHTML = `
      <div class="struct-item-main">
        <input type="text" class="struct-item-title-input" value="${escapeHtml(entry.name)}" placeholder="Titolo...">
        ${shortTag ? `<span class="struct-item-tag">${escapeHtml(shortTag)}</span>` : ''}
      </div>
      <div class="row-actions-pair">
        <button type="button" class="info-i-btn" title="Consulta regola integrale dal manuale">i</button>
        <button type="button" class="remove-x-btn" title="Rimuovi voce">×</button>
      </div>
    `;

    card.querySelector('.struct-item-title-input').addEventListener('input', (e) => {
      entry.name = e.target.value;
      saveToLocalStorage();
    });

    card.querySelector('.info-i-btn').addEventListener('click', () => {
      const liveRule = findOfficialRuleTextByTitle(entry.name);
      const isOfficial = Boolean(liveRule || entry.isOfficial || entry.autoGenerated);
      openManualInfoModal({
        badge: badgeLabel,
        title: entry.name,
        pageRef: liveRule ? liveRule.pageRef : (entry.pageRef || (isOfficial ? 'Manuale del Giocatore 2024 (PHB)' : 'Voce Personalizzata')),
        meta: entry.source || '',
        desc: liveRule ? liveRule.desc : (entry.desc || ''),
        isOfficial,
        onSaveCustom: (newDesc) => {
          entry.desc = newDesc;
          saveToLocalStorage();
        }
      });
    });

    card.querySelector('.remove-x-btn').addEventListener('click', () => {
      charData[listKey].splice(idx, 1);
      renderGenericStructuredList(listKey, containerId, badgeLabel);
      saveToLocalStorage();
    });

    container.appendChild(card);
  });
}

function renderQuickRefList() {
  const container = document.getElementById('quickref-list-container');
  if (!container) return;
  if (!Array.isArray(charData.quickRefList)) charData.quickRefList = [];

  container.innerHTML = '';
  charData.quickRefList.forEach((entry, idx) => {
    const usesCount = Math.max(0, Math.min(8, parseInt(entry.maxUses || 0, 10)));
    let pipsHtml = '';
    for (let u = 0; u < usesCount; u++) {
      const checked = Array.isArray(entry.usedFlags) && entry.usedFlags[u] ? 'checked' : '';
      pipsHtml += `<input type="checkbox" data-use-idx="${u}" ${checked} title="Uso ${u + 1}">`;
    }

    const card = document.createElement('div');
    card.className = 'struct-item-card';
    card.innerHTML = `
      <div class="struct-item-main">
        <input type="text" class="struct-item-title-input" value="${escapeHtml(entry.name)}" placeholder="Nome potere...">
        ${entry.usesLabel ? `<span class="struct-item-tag">${escapeHtml(entry.usesLabel)}</span>` : ''}
      </div>
      <div class="struct-uses-pips">${pipsHtml}</div>
      <div class="row-actions-pair">
        <button type="button" class="info-i-btn" title="Consulta regola completa">i</button>
        <button type="button" class="remove-x-btn" title="Rimuovi">×</button>
      </div>
    `;

    card.querySelector('.struct-item-title-input').addEventListener('input', (e) => {
      entry.name = e.target.value;
      saveToLocalStorage();
    });

    card.querySelectorAll('[data-use-idx]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const uIdx = parseInt(e.target.dataset.useIdx, 10);
        if (!Array.isArray(entry.usedFlags)) entry.usedFlags = [];
        entry.usedFlags[uIdx] = e.target.checked;
        saveToLocalStorage();
      });
    });

    card.querySelector('.info-i-btn').addEventListener('click', () => {
      const liveRule = findOfficialRuleTextByTitle(entry.name);
      const isOfficial = Boolean(liveRule || entry.isOfficial || entry.autoGenerated);
      openManualInfoModal({
        badge: 'RIFERIMENTO RAPIDO',
        title: entry.name,
        pageRef: liveRule ? liveRule.pageRef : (entry.pageRef || (isOfficial ? 'Manuale del Giocatore 2024 (PHB)' : 'Voce Personalizzata')),
        meta: entry.usesLabel || '',
        desc: liveRule ? liveRule.desc : (entry.desc || ''),
        isOfficial,
        onSaveCustom: (newDesc) => {
          entry.desc = newDesc;
          saveToLocalStorage();
        }
      });
    });

    card.querySelector('.remove-x-btn').addEventListener('click', () => {
      charData.quickRefList.splice(idx, 1);
      renderQuickRefList();
      saveToLocalStorage();
    });

    container.appendChild(card);
  });
}

function addManualRacialTrait() {
  const input = document.getElementById('search-racial-trait');
  const q = (input?.value || '').trim();
  if (!q) return;

  if (!Array.isArray(charData.racialTraitsList)) charData.racialTraitsList = [];
  const comp = getCompendium();
  const foundSp = Object.values(comp.species || {}).find(s => getLocalizedLabel(s.name).toLowerCase() === q.toLowerCase());

  if (foundSp && Array.isArray(foundSp.traitsList)) {
    foundSp.traitsList.forEach(tr => {
      charData.racialTraitsList.push({
        id: makeItemId('rt'),
        isOfficial: true,
        pageRef: tr.pageRef,
        name: tr.name,
        shortTag: getLocalizedLabel(foundSp.name),
        source: `Specie: ${getLocalizedLabel(foundSp.name)}`,
        desc: tr.desc
      });
    });
  } else {
    charData.racialTraitsList.push({
      id: makeItemId('rt'),
      isOfficial: false,
      pageRef: 'Tratto Personalizzato',
      name: q,
      shortTag: 'Custom',
      source: 'Razza / Specie',
      desc: 'Tratto razziale personalizzato.'
    });
  }

  if (input) input.value = '';
  renderGenericStructuredList('racialTraitsList', 'racial-traits-container', 'TRATTO DI SPECIE 2024');
  saveToLocalStorage();
}

function addManualClassFeature() {
  const input = document.getElementById('search-class-feature');
  const q = (input?.value || '').trim();
  if (!q) return;

  if (!Array.isArray(charData.classFeaturesList)) charData.classFeaturesList = [];
  const liveRule = findOfficialRuleTextByTitle(q);

  charData.classFeaturesList.push({
    id: makeItemId('cf'),
    isOfficial: Boolean(liveRule),
    pageRef: liveRule ? liveRule.pageRef : 'Privilegio Personalizzato',
    name: q,
    shortTag: liveRule ? 'Manuale 2024' : 'Custom',
    source: 'Privilegio di Classe',
    desc: liveRule ? liveRule.desc : 'Privilegio di classe personalizzato.'
  });
  if (input) input.value = '';
  renderGenericStructuredList('classFeaturesList', 'class-features-container', 'PRIVILEGIO DI CLASSE 2024');
  saveToLocalStorage();
}

function addManualFeat() {
  const input = document.getElementById('search-feat');
  const q = (input?.value || '').trim();
  if (!q) return;

  if (!Array.isArray(charData.featsList)) charData.featsList = [];
  const foundFeat = findFeatInCatalog(q);

  charData.featsList.push({
    id: makeItemId('ft'),
    isOfficial: Boolean(foundFeat),
    pageRef: foundFeat ? foundFeat.pageRef : 'Talento Personalizzato',
    name: foundFeat ? getLocalizedLabel(foundFeat.name) : q,
    shortTag: foundFeat ? (foundFeat.cat || 'Talento 2024') : 'Custom',
    source: foundFeat ? (foundFeat.cat || 'Talento 2024') : 'Talento Custom',
    desc: foundFeat ? getLocalizedLabel(foundFeat.desc) : 'Descrizione talento personalizzato.'
  });
  if (input) input.value = '';
  renderGenericStructuredList('featsList', 'feats-container', 'TALENTO 2024');
  saveToLocalStorage();
}

function addManualQuickRef() {
  const input = document.getElementById('search-quickref');
  const q = (input?.value || '').trim();
  if (!q) return;

  if (!Array.isArray(charData.quickRefList)) charData.quickRefList = [];
  const liveRule = findOfficialRuleTextByTitle(q);

  charData.quickRefList.push({
    id: makeItemId('qr'),
    isOfficial: Boolean(liveRule),
    pageRef: liveRule ? liveRule.pageRef : 'Risorsa Personalizzata',
    name: q,
    usesLabel: 'Riposo',
    maxUses: 2,
    usedFlags: [false, false],
    desc: liveRule ? liveRule.desc : 'Abilità o risorsa in riferimento rapido.'
  });
  if (input) input.value = '';
  renderQuickRefList();
  saveToLocalStorage();
}

// =========================================================================
// AUTOCOMPILAZIONE COMPLETA: CLASSE, SOTTOCLASSE, SPECIE, BACKGROUND, LINGUAGGI
// =========================================================================
function syncClassFeaturesFromRules(classKey, subKey, lvl) {
  const comp = getCompendium();
  const compCls = comp.classes?.[classKey];
  if (!compCls) return;

  if (compCls.armorProfs) {
    charData.prof_armor_light = Boolean(compCls.armorProfs.light);
    charData.prof_armor_medium = Boolean(compCls.armorProfs.medium);
    charData.prof_armor_heavy = Boolean(compCls.armorProfs.heavy);
    charData.prof_armor_shield = Boolean(compCls.armorProfs.shield);
  }
  if (compCls.weaponProfs) {
    charData.prof_wp_simple = Boolean(compCls.weaponProfs.simple);
    charData.prof_wp_martial = Boolean(compCls.weaponProfs.martial);
  }

  if (compCls.extraTools) {
    const existing = charData.otherProficiencies || '';
    if (!existing.includes(compCls.extraTools)) {
      charData.otherProficiencies = existing ? `${compCls.extraTools}\n${existing}` : compCls.extraTools;
    }
  }
  if (compCls.extraLanguages) {
    const existingLang = charData.languages || '';
    if (!existingLang.includes(compCls.extraLanguages)) {
      charData.languages = existingLang ? `${existingLang}, ${compCls.extraLanguages}` : compCls.extraLanguages;
    }
  }

  populateFormFromData();

  // Sostituisce solo i privilegi auto-generati dal singolo compendio pulito (zero duplicati)
  charData.classFeaturesList = (charData.classFeaturesList || []).filter(item => !item.autoGenerated);
  charData.quickRefList = (charData.quickRefList || []).filter(item => !item.autoGenerated);

  const pushFeature = (f, shortTag, sourceTag, defaultPage) => {
    const fName = getLocalizedLabel(f.name);
    const fDesc = getLocalizedLabel(f.desc);
    const pageRef = f.pageRef || defaultPage;

    charData.classFeaturesList.push({
      id: makeItemId('cf'),
      autoGenerated: true,
      isOfficial: true,
      pageRef,
      name: fName,
      shortTag,
      source: sourceTag,
      desc: fDesc
    });

    if (f.uses) {
      const parsedCount = parseInt(String(f.uses), 10);
      charData.quickRefList.push({
        id: makeItemId('qr'),
        autoGenerated: true,
        isOfficial: true,
        pageRef,
        name: fName,
        usesLabel: f.uses,
        maxUses: isNaN(parsedCount) ? 2 : Math.min(6, Math.max(1, parsedCount)),
        usedFlags: [],
        desc: fDesc
      });
    }
  };

  Object.keys(compCls.features || {})
    .map(Number)
    .sort((a, b) => a - b)
    .forEach(fLvl => {
      if (fLvl > lvl) return;
      const feats = compCls.features[fLvl] || compCls.features[String(fLvl)] || [];
      feats.forEach(f => pushFeature(f, `Liv. ${fLvl}`, `Classe Liv. ${fLvl}`, compCls.pageRef));
    });

  if (subKey && compCls.subclasses?.[subKey]?.features) {
    Object.entries(compCls.subclasses[subKey].features).forEach(([fLvl, feats]) => {
      if (parseInt(fLvl, 10) <= lvl && Array.isArray(feats)) {
        feats.forEach(f => pushFeature(f, `Sottocl. ${fLvl}`, `Sottoclasse Liv. ${fLvl}`, compCls.pageRef));
      }
    });
  }

  renderGenericStructuredList('classFeaturesList', 'class-features-container', 'PRIVILEGIO DI CLASSE 2024');
  renderQuickRefList();
}

function handleSpeciesAutoFill(speciesText) {
  if (!speciesText) return;
  const q = speciesText.trim().toLowerCase();
  const comp = getCompendium();

  const found = Object.values(comp.species || {}).find(s =>
    (s.name?.it || '').toLowerCase() === q || (s.name?.en || '').toLowerCase() === q
  );
  if (!found) return;

  if (found.speed) {
    charData.speed = found.speed;
    const speedEl = document.getElementById('input-speed');
    if (speedEl) speedEl.value = found.speed;
  }
  if (found.vision) {
    charData.vision = found.vision;
    const visEl = document.getElementById('input-vision');
    if (visEl) visEl.value = found.vision;
  }
  if (found.size) charData.size = found.size;
  if (found.languages) charData.languages = found.languages;

  populateFormFromData();

  charData.racialTraitsList = (charData.racialTraitsList || []).filter(item => !item.autoGenerated);
  (found.traitsList || []).forEach(tr => {
    charData.racialTraitsList.push({
      id: makeItemId('rt'),
      autoGenerated: true,
      isOfficial: true,
      pageRef: tr.pageRef || found.pageRef,
      name: tr.name,
      shortTag: getLocalizedLabel(found.name),
      source: `Specie: ${getLocalizedLabel(found.name)} • Vel. ${found.speed}`,
      desc: tr.desc
    });
  });

  renderGenericStructuredList('racialTraitsList', 'racial-traits-container', 'TRATTO DI SPECIE 2024');
}

function handleBackgroundAutoFill(bgText) {
  if (!bgText) return;
  const q = bgText.trim().toLowerCase();
  const comp = getCompendium();

  const found = Object.values(comp.backgrounds || {}).find(b =>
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

  if (found.tool) {
    const existing = charData.otherProficiencies || '';
    if (!existing.includes(found.tool)) {
      charData.otherProficiencies = existing ? `${existing}\n${found.tool} (${getLocalizedLabel(found.name)})` : `${found.tool} (${getLocalizedLabel(found.name)})`;
      populateFormFromData();
    }
  }

  const featLookup = found.featKey ? (comp.feats?.[found.featKey] || BUILTIN_FEATS_2024[found.featKey]) : null;
  if (featLookup) {
    if (!Array.isArray(charData.featsList)) charData.featsList = [];
    charData.featsList = charData.featsList.filter(item => !item.autoGenerated);

    charData.featsList.push({
      id: makeItemId('ft'),
      autoGenerated: true,
      isOfficial: true,
      pageRef: featLookup.pageRef,
      name: getLocalizedLabel(featLookup.name),
      shortTag: `Origine • ${getLocalizedLabel(found.name)}`,
      source: `Talento di Origine (${getLocalizedLabel(found.name)})`,
      desc: getLocalizedLabel(featLookup.desc)
    });
    renderGenericStructuredList('featsList', 'feats-container', 'TALENTO 2024');
  }
}

// =========================================================================
// GENERAZIONE GRIGLIA INCANTESIMI (PAGINA 4) CON ICONA i & RIMUOVI x
// =========================================================================
function findSpellInDb(lvl, nameQuery) {
  const lvlSpells = getCompendium().spells?.[String(lvl)];
  if (!lvlSpells || !nameQuery) return null;
  const q = nameQuery.trim().toLowerCase();
  return Object.values(lvlSpells).find(sp =>
    (sp.name?.it || '').toLowerCase() === q || (sp.name?.en || '').toLowerCase() === q
  ) || null;
}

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
          : `<input type="checkbox" data-field="spell_prep_${lvl}_${i}" title="Preparato">`;

        line.innerHTML = `
          ${prepHtml}
          <input type="text" data-field="spell_name_${lvl}_${i}" list="list-spells-${lvl}" placeholder="${lvl === 0 ? t('phCantrip') : t('phSpell')}">
          <button type="button" class="info-i-btn no-print" data-spell-info="${lvl}_${i}" title="Consulta incantesimo nel manuale">i</button>
          <button type="button" class="remove-x-btn no-print" data-spell-clear="${lvl}_${i}" title="Cancella riga">×</button>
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

  grid.querySelectorAll('[data-spell-info]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [lvl, idx] = btn.dataset.spellInfo.split('_');
      const spName = (charData[`spell_name_${lvl}_${idx}`] || '').trim();
      if (!spName) return;

      const customDescKey = `spell_desc_${lvl}_${idx}`;
      const dbSpell = findSpellInDb(lvl, spName);

      if (dbSpell) {
        const metaParts = [
          lvl === '0' ? 'Trucchetto' : `Incantesimo di ${lvl}° livello`,
          dbSpell.school ? `Scuola: ${dbSpell.school}` : '',
          dbSpell.castingTime ? `Tempo di lancio: ${dbSpell.castingTime}` : '',
          dbSpell.range ? `Gittata: ${dbSpell.range}` : '',
          dbSpell.components ? `Componenti: ${dbSpell.components}` : '',
          dbSpell.duration ? `Durata: ${dbSpell.duration}` : ''
        ].filter(Boolean).join(' • ');

        openManualInfoModal({
          badge: 'GRIMORIO INCANTESIMI 2024',
          title: getLocalizedLabel(dbSpell.name) || spName,
          pageRef: dbSpell.pageRef || 'Manuale del Giocatore 2024 (PHB) • Cap. 7 (Pag. 239–343)',
          meta: metaParts,
          desc: getLocalizedLabel(dbSpell.desc) || dbSpell.desc || '',
          isOfficial: true
        });
      } else {
        openManualInfoModal({
          badge: 'INCANTESIMO PERSONALIZZATO',
          title: spName,
          pageRef: 'Incantesimo Custom / Homebrew',
          meta: lvl === '0' ? 'Trucchetto' : `Livello ${lvl}`,
          desc: charData[customDescKey] || 'Incantesimo non presente nel compendio. Puoi annotare qui tempo di lancio, gittata ed effetto.',
          isOfficial: false,
          onSaveCustom: (newDesc) => {
            charData[customDescKey] = newDesc;
            saveToLocalStorage();
          }
        });
      }
    });
  });

  grid.querySelectorAll('[data-spell-clear]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [lvl, idx] = btn.dataset.spellClear.split('_');
      charData[`spell_name_${lvl}_${idx}`] = '';
      charData[`spell_prep_${lvl}_${idx}`] = false;
      charData[`spell_desc_${lvl}_${idx}`] = '';
      const inp = grid.querySelector(`[data-field="spell_name_${lvl}_${idx}"]`);
      const chk = grid.querySelector(`[data-field="spell_prep_${lvl}_${idx}"]`);
      if (inp) inp.value = '';
      if (chk) chk.checked = false;
      saveToLocalStorage();
    });
  });

  populateDatalistsFromCompendium();
}

// =========================================================================
// COSTRUZIONE DINAMICA PAGINA 4 (PLANCIA CLASSE & SOTTOCLASSE)
// =========================================================================
function renderDynamicPage4(classKey, subKey, level, profBonus, mods) {
  const lang = getLang();
  const isEn = lang === 'en';
  const info = BASE_CLASSES_55E[classKey];
  const subInfo = (info && info.subclasses && info.subclasses[subKey]) ? info.subclasses[subKey] : null;

  const defaultMode = (subInfo && subInfo.p3Mode) ? subInfo.p3Mode : (info ? info.p3Mode : 'spells');
  const mode = charData.p3Override === 'auto' ? defaultMode : charData.p3Override;

  const martialView = document.getElementById('p3-martial-view');
  const spellsView = document.getElementById('p3-spells-view');
  const tabBtn = document.getElementById('tab-page-4');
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
  if (tabBtn) tabBtn.textContent = info ? `4. ${info.label[lang]}` : t('tabClassFallback');

  const fullTitle = info
    ? (subInfo ? `${info.label[lang]} — ${subInfo.label[lang]} (Liv. ${level})` : `${info.label[lang]} (Liv. ${level})`)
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
    const psiDiceCount = level >= 17 ? 12 : level >= 11 ? 10 : level >= 5 ? 8 : 6;
    const psiDieSize = level >= 17 ? 'd12' : level >= 11 ? 'd10' : level >= 5 ? 'd8' : 'd6';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">${sneakDice}</div><label>${isEn ? 'SNEAK ATTACK' : 'ATTACCO FURTIVO'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${cunningDc}</div><label>${isEn ? 'CUNNING STRIKE DC' : 'CD COLPO SCALTRO'}</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${isSoulknife ? psiDiceCount + psiDieSize : (subInfo ? subInfo.label[lang].split(' ')[0] : '—')}</div><label>${isSoulknife ? 'ENERGIA PSIONICA' : 'SPECIALIZZAZIONE'}</label></div>
    `;

    const leftPanelHtml = isSoulknife
      ? `<p style="font-size:0.76rem;color:#57534e;text-align:center;">Dadi Energia Psionica (${psiDieSize})</p>
         <div class="resource-pips-row">${buildPipsHtml('rogue_psi', psiDiceCount, psiDieSize)}</div>
         <textarea style="min-height:150px;" data-field="classResourceNotes">${escapeHtml(charData.classResourceNotes || '')}</textarea>`
      : `<textarea class="martial-notes-area" data-field="classResourceNotes" placeholder="Privilegi di Sottoclasse, Schivata Prodigiosa, Elusione...">${escapeHtml(charData.classResourceNotes || '')}</textarea>`;

    grid.innerHTML = `
      <div class="box-panel"><div>${leftPanelHtml}</div><div class="box-footer-title">RISORSE &amp; SOTTOCLASSE</div></div>
      <div class="box-panel">
        <ul class="maneuver-list">
          <li><strong>Azione Scaltra (Bonus):</strong> Scatto, Disimpegno o Nascondersi.</li>
          <li><strong>Mira Stabile (Bonus):</strong> Vantaggio al prossimo attacco se non ti muovi.</li>
          <li><strong>Veleno (-1d6 Furtivo):</strong> TS Costituzione o Avvelenato per 1 min.</li>
          <li><strong>Sbilanciare (-1d6 Furtivo):</strong> TS Destrezza o Prono.</li>
          <li><strong>Ritirata (-1d6 Furtivo):</strong> Muoviti metà velocità senza Attacchi d'Opportunità.</li>
        </ul>
        <div class="box-footer-title">AZIONE SCALTRA &amp; COLPO SCALTRO (5.5E)</div>
      </div>
      <div class="box-panel">
        <textarea class="martial-notes-area" data-field="classExtraNotes" placeholder="Maestrie nelle Armi attive e note tattiche...">${escapeHtml(charData.classExtraNotes || '')}</textarea>
        <div class="box-footer-title">MAESTRIE ARMI &amp; NOTE</div>
      </div>
    `;
  } else if (classKey === 'guerriero') {
    const swUses = level >= 10 ? 4 : level >= 4 ? 3 : 2;
    const asUses = level >= 17 ? 2 : 1;
    const maneuverDc = 8 + profBonus + Math.max(mods.str, mods.dex);
    const isBM = subKey === 'maestro_battaglia' && level >= 3;
    const supCount = level >= 15 ? 6 : level >= 7 ? 5 : 4;
    const supSize = level >= 18 ? 'd12' : level >= 10 ? 'd10' : 'd8';

    kpiBar.innerHTML = `
      <div class="spell-stat-box"><div class="spell-calc-num">1d10+${level}</div><label>RECUPERARE ENERGIE</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${maneuverDc}</div><label>CD MANOVRE / MAESTRIE</label></div>
      <div class="spell-stat-box"><div class="spell-calc-num">${isBM ? supCount + supSize : (level >= 20 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1)}</div><label>${isBM ? 'DADI SUPERIORITÀ' : 'ATTACCHI PER AZIONE'}</label></div>
    `;

    grid.innerHTML = `
      <div class="box-panel">
        <div>
          <strong style="font-size:0.72rem;">Recuperare Energie</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_sw', swUses, 'SW')}</div>
          <strong style="font-size:0.72rem;">Azione Impetuosa</strong>
          <div class="resource-pips-row">${buildPipsHtml('ftr_as', asUses, '⚡')}</div>
          ${isBM ? `<strong style="font-size:0.72rem;">Dadi Superiorità (${supSize})</strong><div class="resource-pips-row">${buildPipsHtml('ftr_sup', supCount, supSize)}</div>` : ''}
          <textarea style="min-height:130px;" data-field="classResourceNotes">${escapeHtml(charData.classResourceNotes || '')}</textarea>
        </div>
        <div class="box-footer-title">RISORSE DEL GUERRIERO</div>
      </div>
      <div class="box-panel"><textarea class="martial-notes-area" data-field="classExtraNotes">${escapeHtml(charData.classExtraNotes || '')}</textarea><div class="box-footer-title">MAESTRIE NELLE ARMI (5.5E)</div></div>
      <div class="box-panel"><textarea class="martial-notes-area" data-field="classTacticsNotes">${escapeHtml(charData.classTacticsNotes || '')}</textarea><div class="box-footer-title">STILE DI COMBATTIMENTO &amp; NOTE</div></div>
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
      <div class="box-panel"><div><strong style="font-size:0.72rem;">Contatore Ire</strong><div class="resource-pips-row">${buildPipsHtml('brb_rage', rages, '🔥')}</div><textarea class="martial-notes-area" data-field="classResourceNotes">${escapeHtml(charData.classResourceNotes || '')}</textarea></div><div class="box-footer-title">IRA &amp; CAMMINO PRIMORDIALE</div></div>
      <div class="box-panel"><ul class="maneuver-list"><li><strong>Ira (Bonus):</strong> Resistenza danni fisici, vantaggio prove/TS Forza.</li><li><strong>Attacco Irruento:</strong> Vantaggio attacchi Forza, svantaggio difensivo.</li><li><strong>Colpo Brutale (Liv. 9+):</strong> +1d10 danni ed effetti spinta/rallentamento.</li></ul><div class="box-footer-title">MANOVRE DEL BARBARO</div></div>
      <div class="box-panel"><textarea class="martial-notes-area" data-field="classExtraNotes">${escapeHtml(charData.classExtraNotes || '')}</textarea><div class="box-footer-title">MAESTRIE ARMI &amp; NOTE</div></div>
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
      <div class="box-panel"><div><strong style="font-size:0.72rem;">Punti Concentrazione</strong><div class="resource-pips-row">${buildPipsHtml('mnk_focus', Math.max(focusPts, 2), '☯')}</div><textarea class="martial-notes-area" data-field="classResourceNotes">${escapeHtml(charData.classResourceNotes || '')}</textarea></div><div class="box-footer-title">CONCENTRAZIONE &amp; SOTTOCLASSE</div></div>
      <div class="box-panel"><ul class="maneuver-list"><li><strong>Raffica di Colpi (1 Punto):</strong> Due colpi senz'armi con Azione Bonus.</li><li><strong>Difesa Paziente (Bonus):</strong> Disimpegno gratis; 1 Punto per Schivata.</li><li><strong>Passo del Vento (Bonus):</strong> Scatto gratis; 1 Punto per Disimpegno + Scatto.</li><li><strong>Deviare Attacchi (Reazione):</strong> Riduci danni di 1d10 + Des + livello.</li></ul><div class="box-footer-title">DISCIPLINA DEL MONACO</div></div>
      <div class="box-panel"><textarea class="martial-notes-area" data-field="classExtraNotes">${escapeHtml(charData.classExtraNotes || '')}</textarea><div class="box-footer-title">NOTE TATTICHE</div></div>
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
// LOGICA REGOLE D&D 5.5E & CALCOLI
// =========================================================================
function getMod(score) {
  const s = parseInt(score, 10);
  return isNaN(s) ? 0 : Math.floor((s - 10) / 2);
}

function formatBonus(num) {
  return num >= 0 ? `+${num}` : `${num}`;
}

function getProficiencyBonus(level) {
  const lvl = Math.max(1, Math.min(20, parseInt(level, 10) || 1));
  return Math.ceil(lvl / 4) + 1;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

  const lvl = Math.max(1, Math.min(20, parseInt(charData.charLevel || 1, 10)));
  syncClassFeaturesFromRules(classKey, subKey, lvl);
  recalculateArmorClassFromWorn();
  refreshCharacterSelector();
}

function updateProgressionByLevel() {
  const classKey = document.getElementById('select-class')?.value;
  const subKey = document.getElementById('select-subclass')?.value || '';
  const lvl = Math.max(1, Math.min(20, parseInt(document.getElementById('input-level')?.value || '1', 10)));

  const nextXpEl = document.getElementById('input-next-xp');
  if (nextXpEl) nextXpEl.value = XP_NEXT_LEVEL[lvl] || 'MAX';

  const info = BASE_CLASSES_55E[classKey];
  if (!info) return;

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

  syncClassFeaturesFromRules(classKey, subKey, lvl);
}

function recalculateAll() {
  const lvl = Math.max(1, Math.min(20, parseInt(document.querySelector('[data-field="charLevel"]')?.value || '1', 10)));
  const prof = getProficiencyBonus(lvl);

  const nextXpEl = document.getElementById('input-next-xp');
  if (nextXpEl) nextXpEl.value = XP_NEXT_LEVEL[lvl] || 'MAX';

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
  let investigationTotal = 10 + mods.int;

  document.querySelectorAll('.grouped-skills-list li[data-skill]').forEach(li => {
    const skillKey = li.dataset.skill;
    const stat = li.dataset.stat;
    const state = parseInt(charData.proficiencies[`skill_${skillKey}`] || 0, 10);
    const total = mods[stat] + (state * prof);
    const valEl = document.getElementById(`val-skill-${skillKey}`);
    if (valEl) valEl.textContent = formatBonus(total);

    if (skillKey === 'perception') perceptionTotal = 10 + total;
    if (skillKey === 'investigation') investigationTotal = 10 + total;
  });

  const passiveEl = document.getElementById('passive-perception');
  if (passiveEl) passiveEl.textContent = String(perceptionTotal);

  const passiveInvEl = document.getElementById('passive-investigation');
  if (passiveInvEl) passiveInvEl.textContent = String(investigationTotal);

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

  recalculateEncumbrance();

  const classKey = document.getElementById('select-class')?.value || '';
  const subKey = document.getElementById('select-subclass')?.value || '';
  renderDynamicPage4(classKey, subKey, lvl, prof, mods);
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

  document.getElementById('select-character')?.addEventListener('change', (e) => switchCharacter(e.target.value));
  document.getElementById('btn-new-char')?.addEventListener('click', createNewCharacter);
  document.getElementById('btn-delete-char')?.addEventListener('click', deleteCurrentCharacter);

  document.getElementById('btn-recalc-ac')?.addEventListener('click', () => {
    recalculateArmorClassFromWorn();
    saveToLocalStorage();
  });
  document.getElementById('btn-recalc-weapons')?.addEventListener('click', recalculateAllWeapons);

  document.getElementById('btn-add-weapon')?.addEventListener('click', addWeaponItem);
  document.getElementById('search-weapon')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addWeaponItem(); }
  });

  document.getElementById('btn-add-item')?.addEventListener('click', addInventoryItem);
  document.getElementById('search-item')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addInventoryItem(); }
  });

  document.getElementById('btn-add-racial-trait')?.addEventListener('click', addManualRacialTrait);
  document.getElementById('search-racial-trait')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addManualRacialTrait(); }
  });

  document.getElementById('btn-add-class-feature')?.addEventListener('click', addManualClassFeature);
  document.getElementById('search-class-feature')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addManualClassFeature(); }
  });

  document.getElementById('btn-add-feat')?.addEventListener('click', addManualFeat);
  document.getElementById('search-feat')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addManualFeat(); }
  });

  document.getElementById('btn-add-quickref')?.addEventListener('click', addManualQuickRef);
  document.getElementById('search-quickref')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addManualQuickRef(); }
  });

  document.getElementById('btn-close-info-modal')?.addEventListener('click', closeManualInfoModal);
  document.getElementById('btn-ok-info-modal')?.addEventListener('click', closeManualInfoModal);
  document.getElementById('btn-save-info-modal')?.addEventListener('click', saveManualInfoModal);
  document.getElementById('manual-info-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'manual-info-modal') closeManualInfoModal();
  });

  const speciesInput = document.getElementById('input-species');
  if (speciesInput) {
    speciesInput.addEventListener('input', (e) => { handleSpeciesAutoFill(e.target.value); recalculateAll(); });
    speciesInput.addEventListener('change', (e) => { handleSpeciesAutoFill(e.target.value); saveAndRecalc(); });
  }

  const bgInput = document.getElementById('input-background');
  if (bgInput) {
    bgInput.addEventListener('input', (e) => { handleBackgroundAutoFill(e.target.value); recalculateAll(); });
    bgInput.addEventListener('change', (e) => { handleBackgroundAutoFill(e.target.value); saveAndRecalc(); });
  }

  document.getElementById('select-lang')?.addEventListener('change', (e) => {
    charData.lang = e.target.value;
    buildSpellsGrid();
    populateFormFromData();
    renderAllStructuredSections();
    applyLanguage();
    saveAndRecalc();
  });

  document.querySelectorAll('.mini-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      charData.p3Override = btn.dataset.p3Mode;
      saveAndRecalc();
    });
  });

  document.getElementById('select-class')?.addEventListener('change', (e) => {
    const newClass = e.target.value;
    charData.charClass = newClass;
    charData.charSubclass = '';
    charData.isPlaceholder = false;
    populateSubclassDropdown(newClass, '');
    applyClassDefaults(newClass, '');
    saveAndRecalc();
  });

  document.getElementById('select-subclass')?.addEventListener('change', (e) => {
    const newSub = e.target.value;
    charData.charSubclass = newSub;
    charData.isPlaceholder = false;
    applyClassDefaults(charData.charClass || '', newSub);
    saveAndRecalc();
  });

  document.getElementById('input-level')?.addEventListener('change', () => {
    updateProgressionByLevel();
    saveAndRecalc();
  });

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
      if (val) charData.isPlaceholder = false;

      if (field === 'charName' || field === 'charLevel') refreshCharacterSelector();
      if (field === 'score_dex' || field === 'score_con' || field === 'score_wis') {
        recalculateArmorClassFromWorn();
      }
      saveAndRecalc();
    });
  });

  document.getElementById('input-portrait')?.addEventListener('change', (e) => {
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

  document.getElementById('btn-print')?.addEventListener('click', () => window.print());
  document.getElementById('btn-export-pdf')?.addEventListener('click', exportSmartPdf);
  document.getElementById('input-import-pdf')?.addEventListener('change', importSmartPdf);
  document.getElementById('btn-firebase-sync')?.addEventListener('click', configureOrSyncFirebase);
}

// =========================================================================
// ARCHIVIO MULTI-PERSONAGGIO, BLACKLIST ELIMINATI, LINGUA E DROPDOWN
// =========================================================================
function loadDeletedIds() {
  try {
    const raw = localStorage.getItem(DELETED_IDS_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) deletedCharacterIds = new Set(arr);
    }
  } catch (err) {}
}

function saveDeletedIds() {
  try {
    localStorage.setItem(DELETED_IDS_STORAGE_KEY, JSON.stringify(Array.from(deletedCharacterIds)));
  } catch (err) {}
}

function loadArchiveFromStorage() {
  try {
    const rawArchive = localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (rawArchive) {
      const parsed = JSON.parse(rawArchive);
      if (parsed && parsed.characters) {
        // Filtra eventuali ID già marcati come eliminati
        Object.keys(parsed.characters).forEach(id => {
          if (deletedCharacterIds.has(id)) delete parsed.characters[id];
        });

        if (Object.keys(parsed.characters).length > 0) {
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
            spentPips: loaded.spentPips || {},
            weaponsList: loaded.weaponsList || [],
            inventoryList: loaded.inventoryList || [],
            racialTraitsList: loaded.racialTraitsList || [],
            classFeaturesList: loaded.classFeaturesList || [],
            featsList: loaded.featsList || [],
            quickRefList: loaded.quickRefList || []
          };
          return;
        }
      }
    }

    charData = createEmptyCharData('it', DEFAULT_FIREBASE_URL);
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = charData;
    saveArchiveToStorage();
  } catch (err) {}
}

function saveArchiveToStorage() {
  try {
    if (!charData.id) charData.id = 'char_' + Date.now();
    if (deletedCharacterIds.has(charData.id)) return;
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = { ...charData };
    localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));
  } catch (err) {}
}

function refreshCharacterSelector() {
  const selector = document.getElementById('select-character');
  if (!selector) return;
  const lang = getLang();
  selector.innerHTML = '';

  const allChars = Object.values(archiveState.characters);
  allChars.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    if (c.isPlaceholder && allChars.length === 1 && !c.charName && !c.charClass) {
      opt.textContent = lang === 'en' ? '— Empty Sheet (No Saved Hero) —' : '— Scheda Vuota (Nessun PG salvato) —';
    } else {
      const name = (c.charName && c.charName.trim()) ? c.charName.trim() : (lang === 'en' ? 'Unnamed Hero' : 'Personaggio Senza Nome');
      const clsObj = BASE_CLASSES_55E[c.charClass];
      const clsLabel = clsObj ? ` • ${clsObj.label[lang]}` : '';
      const lvl = c.charLevel || 1;
      opt.textContent = `${name} (Lv.${lvl}${clsLabel})`;
    }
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
    spentPips: target.spentPips || {},
    weaponsList: target.weaponsList || [],
    inventoryList: target.inventoryList || [],
    racialTraitsList: target.racialTraitsList || [],
    classFeaturesList: target.classFeaturesList || [],
    featsList: target.featsList || [],
    quickRefList: target.quickRefList || []
  };
  archiveState.activeId = charData.id;
  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));

  const langSel = document.getElementById('select-lang');
  if (langSel) langSel.value = getLang();

  buildSpellsGrid();
  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateFormFromData();
  renderAllStructuredSections();
  applyLanguage();
  recalculateAll();
  refreshCharacterSelector();
}

function createNewCharacter() {
  saveArchiveToStorage();
  const newChar = createEmptyCharData(getLang(), charData.firebaseUrl || DEFAULT_FIREBASE_URL);
  newChar.isPlaceholder = false;
  charData = newChar;
  archiveState.activeId = newChar.id;
  archiveState.characters[newChar.id] = newChar;
  saveArchiveToStorage();

  buildSpellsGrid();
  populateClassDropdown('');
  populateSubclassDropdown('', '');
  populateFormFromData();
  renderAllStructuredSections();
  applyLanguage();
  recalculateAll();
  refreshCharacterSelector();
  scheduleCloudAutoSync();
}

async function deleteCurrentCharacter() {
  const lang = getLang();
  const totalCount = Object.keys(archiveState.characters).length;
  const name = (charData.charName && charData.charName.trim())
    ? charData.charName.trim()
    : (lang === 'en' ? 'this sheet' : 'questa scheda');

  const msg = totalCount > 1
    ? (lang === 'en' ? `Delete "${name}" permanently from local & Firebase?` : `Eliminare definitivamente "${name}" da locale e da Firebase?`)
    : (lang === 'en' ? `Delete "${name}" from Firebase and reset the sheet?` : `Eliminare "${name}" da Firebase e azzerare la scheda?`);

  if (!window.confirm(msg)) return;

  // Annulla eventuale auto-sync pendente prima della DELETE
  clearTimeout(cloudSyncTimer);

  const deletedId = charData.id;
  deletedCharacterIds.add(deletedId);
  saveDeletedIds();

  delete archiveState.characters[deletedId];
  localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(archiveState));

  // Rimuove fisicamente il nodo characters/<deletedId>.json su Firebase
  await deleteCharacterFromCloud(deletedId);

  const remainingIds = Object.keys(archiveState.characters);
  if (remainingIds.length > 0) {
    switchCharacter(remainingIds[0]);
  } else {
    const freshChar = createEmptyCharData(lang, charData.firebaseUrl || DEFAULT_FIREBASE_URL);
    freshChar.isPlaceholder = true;
    charData = freshChar;
    archiveState.activeId = freshChar.id;
    archiveState.characters = { [freshChar.id]: freshChar };
    saveArchiveToStorage();

    buildSpellsGrid();
    populateClassDropdown('');
    populateSubclassDropdown('', '');
    populateFormFromData();
    renderAllStructuredSections();
    applyLanguage();
    recalculateAll();
    refreshCharacterSelector();
  }

  const status = document.getElementById('sync-status');
  if (status) {
    status.textContent = lang === 'en' ? '🗑️ Deleted from local & Firebase' : '🗑️ Eliminato da locale e Firebase';
  }
}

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
    if (I18N[lang].skills[sk]) el.textContent = I18N[lang].skills[sk];
  });

  populateClassDropdown(charData.charClass || '');
  populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
  populateDatalistsFromCompendium();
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
  if (!charData.isPlaceholder && !deletedCharacterIds.has(charData.id)) {
    scheduleCloudAutoSync();
  }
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
    dot.dataset.state = String(charData.proficiencies[key] || 0);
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
    if (!para.trim()) { lines.push(''); return; }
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
  if (typeof PDFLib === 'undefined') return;
  saveArchiveToStorage();
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const lang = getLang();
  const charName = (charData.charName && charData.charName.trim()) ? charData.charName.trim() : 'Personaggio D&D 5.5e';
  const clsObj = BASE_CLASSES_55E[charData.charClass];
  const clsName = clsObj ? clsObj.label[lang] : (charData.charClass || '—');
  const lvl = charData.charLevel || 1;

  const payload = JSON.stringify({ format: 'dnd55e-smart-pdf-v2', exportedAt: new Date().toISOString(), charData });
  pdfDoc.setTitle(sanitizeWinAnsi(`${charName} - D&D 5.5e`));
  pdfDoc.setSubject('DND55E_SMART_SHEET');
  pdfDoc.setKeywords([btoa(unescape(encodeURIComponent(payload)))]);

  const PAGE_W = 595.28, PAGE_H = 841.89, MARGIN = 38, CONTENT_W = PAGE_W - MARGIN * 2;
  const crimson = rgb(0.48, 0.11, 0.11), darkInk = rgb(0.11, 0.10, 0.09), tintBg = rgb(0.95, 0.93, 0.90);

  let page = pdfDoc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const ensureSpace = (needed) => {
    if (y - needed < MARGIN) { page = pdfDoc.addPage([PAGE_W, PAGE_H]); y = PAGE_H - MARGIN; }
  };

  const drawSection = (title) => {
    ensureSpace(26);
    y -= 6;
    page.drawRectangle({ x: MARGIN, y: y - 4, width: CONTENT_W, height: 18, color: tintBg });
    page.drawText(sanitizeWinAnsi(title.toUpperCase()), { x: MARGIN + 6, y: y + 1, size: 9.5, font: fontBold, color: crimson });
    y -= 18;
  };

  const drawLine = (label, value) => {
    if (!value) return;
    const lbl = sanitizeWinAnsi(`${label}: `);
    const lblW = fontBold.widthOfTextAtSize(lbl, 9.5);
    const lines = wrapTextLines(String(value), fontRegular, 9.5, CONTENT_W - lblW - 4);
    ensureSpace(lines.length * 13 + 6);
    page.drawText(lbl, { x: MARGIN, y, size: 9.5, font: fontBold, color: darkInk });
    lines.forEach((ln, i) => {
      if (i > 0) ensureSpace(13);
      page.drawText(ln, { x: i === 0 ? MARGIN + lblW : MARGIN + 10, y, size: 9.5, font: fontRegular, color: darkInk });
      y -= 13;
    });
    y -= 2;
  };

  page.drawRectangle({ x: MARGIN, y: y - 40, width: CONTENT_W, height: 46, color: crimson });
  page.drawText(sanitizeWinAnsi(charName.toUpperCase()), { x: MARGIN + 12, y: y - 16, size: 15, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText(sanitizeWinAnsi(`${clsName} • Liv. ${lvl} • ${charData.species || ''} • ${charData.background || ''}`), { x: MARGIN + 12, y: y - 32, size: 9.5, font: fontRegular, color: rgb(0.95, 0.9, 0.9) });
  y -= 54;

  drawSection('Parametri Vitali & Caratteristiche');
  drawLine('Combattimento', `CA ${charData.ac || 10} | PF ${charData.hpCurrent || 10}/${charData.hpMax || 10} | Velocita ${charData.speed || '9 m'}`);
  drawLine('Caratteristiche', `FOR ${charData.score_str} | DES ${charData.score_dex} | COS ${charData.score_con} | INT ${charData.score_int} | SAG ${charData.score_wis} | CAR ${charData.score_cha}`);

  if (charData.weaponsList?.length) {
    drawSection('Armi & Munizioni');
    charData.weaponsList.forEach(w => drawLine(w.name, `${w.bonus} | ${w.dmg} | Gittata ${w.range}`));
  }

  if (charData.racialTraitsList?.length || charData.classFeaturesList?.length || charData.featsList?.length) {
    drawSection('Tratti Razziali, Privilegi di Classe & Talenti');
    [...(charData.racialTraitsList || []), ...(charData.classFeaturesList || []), ...(charData.featsList || [])]
      .forEach(f => drawLine(f.name, f.desc));
  }

  if (charData.inventoryList?.length) {
    drawSection('Equipaggiamento & Inventario');
    charData.inventoryList.forEach(it => drawLine(`${it.name} (x${it.qty})`, `${it.weight} kg${it.worn ? ' [Indossato]' : ''}`));
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${charName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_dnd55e.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}

async function importSmartPdf(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
    const rawKeywords = pdfDoc.getKeywords();
    if (!rawKeywords) return alert('Questo PDF non contiene dati salvati da questa app.');
    const parsed = JSON.parse(decodeURIComponent(escape(atob(rawKeywords.trim()))));
    if (!parsed?.charData) return;

    const imported = parsed.charData;
    const newId = 'char_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    charData = {
      ...createEmptyCharData(imported.lang || getLang(), charData.firebaseUrl || DEFAULT_FIREBASE_URL),
      ...imported,
      id: newId,
      isPlaceholder: false,
      updatedAt: new Date().toISOString()
    };
    archiveState.activeId = charData.id;
    archiveState.characters[charData.id] = { ...charData };
    saveArchiveToStorage();
    scheduleCloudAutoSync();

    buildSpellsGrid();
    populateClassDropdown(charData.charClass || '');
    populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
    populateFormFromData();
    renderAllStructuredSections();
    applyLanguage();
    recalculateAll();
    refreshCharacterSelector();
  } catch (err) {
    alert('Impossibile leggere i dati dal PDF.');
  } finally {
    e.target.value = '';
  }
}

// =========================================================================
// FIREBASE REALTIME DATABASE SYNC (CHARACTERS + BRANCHE MODULARI dnd_2024/)
// =========================================================================
let cloudSyncTimer = null;

function scheduleCloudAutoSync() {
  if (!charData.firebaseUrl || charData.isPlaceholder || deletedCharacterIds.has(charData.id)) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => pushActiveCharacterToCloud(true), 1500);
}

async function pushActiveCharacterToCloud(silent = false) {
  const baseUrl = charData.firebaseUrl;
  if (!baseUrl || !charData.id || charData.isPlaceholder || deletedCharacterIds.has(charData.id)) return;
  const status = document.getElementById('sync-status');
  try {
    const res = await fetch(`${baseUrl}/characters/${encodeURIComponent(charData.id)}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...charData, updatedAt: charData.updatedAt || new Date().toISOString() })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    if (status) status.textContent = '☁️ Cloud sincronizzato • ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch (err) {
    if (!silent && status) status.textContent = '⚠️ Errore sync Cloud';
  }
}

async function deleteCharacterFromCloud(charId) {
  const baseUrl = charData.firebaseUrl || DEFAULT_FIREBASE_URL;
  if (!baseUrl || !charId) return;
  try {
    await fetch(`${baseUrl}/characters/${encodeURIComponent(charId)}.json`, { method: 'DELETE' });
  } catch (err) {}
}

async function configureOrSyncFirebase() {
  const currentUrl = charData.firebaseUrl || DEFAULT_FIREBASE_URL;
  const url = prompt('URL Firebase Realtime Database (sincronizza personaggi e branche dnd_2024):', currentUrl);
  if (url === null) return;
  const cleanUrl = url.trim().replace(/\/+$/, '');
  if (!cleanUrl) return;

  charData.firebaseUrl = cleanUrl;
  Object.values(archiveState.characters).forEach(c => { c.firebaseUrl = cleanUrl; });
  saveArchiveToStorage();

  try {
    // 1. Pubblica e aggiorna tutte le branche modulari su dnd_2024/
    await publishModularBranchesToFirebase(cleanUrl);

    // 2. Scarica personaggi remoti ed elimina eventuali record nella blacklist
    const charsRes = await fetch(`${cleanUrl}/characters.json`);
    if (!charsRes.ok) throw new Error(`HTTP ${charsRes.status}`);
    const cloudChars = (await charsRes.json()) || {};

    for (const [id, remoteChar] of Object.entries(cloudChars)) {
      if (deletedCharacterIds.has(id)) {
        await fetch(`${cleanUrl}/characters/${encodeURIComponent(id)}.json`, { method: 'DELETE' });
        continue;
      }
      if (!remoteChar || typeof remoteChar !== 'object' || remoteChar.isPlaceholder) continue;
      const localChar = archiveState.characters[id];
      if (!localChar || new Date(remoteChar.updatedAt || 0) > new Date(localChar.updatedAt || 0)) {
        archiveState.characters[id] = { ...createEmptyCharData('it', cleanUrl), ...remoteChar, id, firebaseUrl: cleanUrl };
      }
    }

    if (archiveState.characters[charData.id]) {
      charData = { ...createEmptyCharData('it', cleanUrl), ...archiveState.characters[charData.id], firebaseUrl: cleanUrl };
    }

    const payloadToPush = {};
    Object.entries(archiveState.characters).forEach(([id, c]) => {
      if (!c.isPlaceholder && !deletedCharacterIds.has(id)) payloadToPush[id] = c;
    });

    await fetch(`${cleanUrl}/characters.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadToPush)
    });

    saveArchiveToStorage();
    buildSpellsGrid();
    populateClassDropdown(charData.charClass || '');
    populateSubclassDropdown(charData.charClass || '', charData.charSubclass || '');
    populateFormFromData();
    renderAllStructuredSections();
    applyLanguage();
    recalculateAll();
    refreshCharacterSelector();
    alert('Sincronizzazione Cloud e aggiornamento branche dnd_2024 completati!');
  } catch (err) {
    alert('Impossibile connettersi a Firebase.');
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}
