/* ==========================================================================
   COMPENDIUM 2024 (D&D 5.5e - Manuale del Giocatore 2024) - ITALIANO
   - Descrizioni complete (interpretate, non riassunte)
   - Riferimento pagina manuale (pageRef) su ogni voce per verifica rapida
   - Struttura pensata per aggiungere nuovi elementi sempre in coda (a fondo blocco)
   ========================================================================== */

window.COMPENDIUM_2024 = {
  meta: {
    edition: "5.5e (2024)",
    language: "it",
    manual: "Manuale del Giocatore (2024)",
    version: "2026.12.1",
    appendPolicy: "Aggiungere sempre nuovi elementi alla fine del rispettivo blocco/array"
  },

  abilities: {
    str: { name: "Forza", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" },
    dex: { name: "Destrezza", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" },
    con: { name: "Costituzione", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" },
    int: { name: "Intelligenza", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" },
    wis: { name: "Saggezza", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" },
    cha: { name: "Carisma", pageRef: "MdG 2024, cap. 1 (Caratteristiche)" }
  },

  skills: {
    acrobatics: { name: "Acrobazia", ability: "dex", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    animal_handling: { name: "Addestrare Animali", ability: "wis", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    arcana: { name: "Arcano", ability: "int", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    athletics: { name: "Atletica", ability: "str", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    deception: { name: "Inganno", ability: "cha", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    history: { name: "Storia", ability: "int", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    insight: { name: "Intuizione", ability: "wis", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    intimidation: { name: "Intimidire", ability: "cha", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    investigation: { name: "Indagare", ability: "int", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    medicine: { name: "Medicina", ability: "wis", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    nature: { name: "Natura", ability: "int", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    perception: { name: "Percezione", ability: "wis", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    performance: { name: "Intrattenimento", ability: "cha", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    persuasion: { name: "Persuasione", ability: "cha", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    religion: { name: "Religione", ability: "int", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    sleight_of_hand: { name: "Rapidità di Mano", ability: "dex", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    stealth: { name: "Furtività", ability: "dex", pageRef: "MdG 2024, cap. 1 (Abilità)" },
    survival: { name: "Sopravvivenza", ability: "wis", pageRef: "MdG 2024, cap. 1 (Abilità)" }
  },

  /* ========================================================================
     SPECIE (aggiungere nuove specie sempre in fondo a questo oggetto)
     ======================================================================== */
  species: {
    umano: {
      name: "Umano",
      pageRef: "MdG 2024, cap. 4 (Umano)",
      size: "Media (o Piccola)",
      speed: 9,
      darkvision: 0,
      languages: ["Comune", "Un linguaggio a scelta"],
      traits: [
        {
          name: "Risorsa",
          pageRef: "MdG 2024, cap. 4 (Umano - Risorsa)",
          desc: "Quando termini un Riposo Lungo, ottieni Ispirazione Eroica se non ne possiedi già una, così da poterla spendere per ripetere un tiro di d20 fallito o concedere Vantaggio."
        },
        {
          name: "Abile",
          pageRef: "MdG 2024, cap. 4 (Umano - Abile)",
          desc: "Ottieni competenza in una competenza di abilità a tua scelta, ampliando le capacità pratiche del personaggio fin dal primo livello."
        },
        {
          name: "Versatile",
          pageRef: "MdG 2024, cap. 4 (Umano - Versatile)",
          desc: "Ottieni un Talento di Origine aggiuntivo a tua scelta oltre a quello già previsto dal tuo background, rendendo l'umano particolarmente adattabile."
        }
      ]
    },
    elfo: {
      name: "Elfo",
      pageRef: "MdG 2024, cap. 4 (Elfo)",
      size: "Media",
      speed: 9,
      darkvision: 18,
      languages: ["Comune", "Elfico"],
      traits: [
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Elfo - Scurovisione)",
          desc: "Puoi vedere nella luce fioca entro 18 metri come se fosse luce intensa, e nell'oscurità come se fosse luce fioca (in tonalità di grigio)."
        },
        {
          name: "Ascendenza Fatata",
          pageRef: "MdG 2024, cap. 4 (Elfo - Ascendenza Fatata)",
          desc: "Ottieni Vantaggio ai tiri salvezza per evitare o porre fine alla condizione Affascinato e selezioni una stirpe elfica (Alto Elfo, Elfo dei Boschi o Drow) che aggiunge trucchetti e incantesimi dedicati."
        },
        {
          name: "Trance",
          pageRef: "MdG 2024, cap. 4 (Elfo - Trance)",
          desc: "Non hai bisogno di dormire: puoi completare un Riposo Lungo in 4 ore trascorse in meditazione semicosciente, restando vigile ai pericoli circostanti."
        },
        {
          name: "Sensi Acuti",
          pageRef: "MdG 2024, cap. 4 (Elfo - Sensi Acuti)",
          desc: "Ottieni competenza in una abilità a scelta tra Intuizione, Percezione o Sopravvivenza."
        }
      ]
    },
    nano: {
      name: "Nano",
      pageRef: "MdG 2024, cap. 4 (Nano)",
      size: "Media",
      speed: 9,
      darkvision: 36,
      languages: ["Comune", "Nanico"],
      traits: [
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Nano - Scurovisione)",
          desc: "Possiedi Scurovisione estesa fino a 36 metri, che ti consente di orientarti con precisione anche in ambienti sotterranei privi di fonti luminose."
        },
        {
          name: "Resilienza Nanica",
          pageRef: "MdG 2024, cap. 4 (Nano - Resilienza Nanica)",
          desc: "Ottieni Resistenza ai danni da Veleno e Vantaggio ai tiri salvezza contro effetti che inducono la condizione Avvelenato."
        },
        {
          name: "Tempra Nanica",
          pageRef: "MdG 2024, cap. 4 (Nano - Tempra Nanica)",
          desc: "I tuoi Punti Ferita massimi aumentano di 1 quando ottieni questo tratto e aumentano di 1 ulteriore ogni volta che guadagni un livello del personaggio."
        },
        {
          name: "Percezione della Pietra",
          pageRef: "MdG 2024, cap. 4 (Nano - Percezione della Pietra)",
          desc: "Ottieni Percezione Tellurica (Tremorsense) fino a 3 metri quando sei a contatto con una superficie di pietra naturale o lavorata e non sei Incapacitato."
        }
      ]
    },
    halfling: {
      name: "Halfling",
      pageRef: "MdG 2024, cap. 4 (Halfling)",
      size: "Piccola",
      speed: 9,
      darkvision: 0,
      languages: ["Comune", "Halfling"],
      traits: [
        {
          name: "Fortunato",
          pageRef: "MdG 2024, cap. 4 (Halfling - Fortunato)",
          desc: "Quando ottieni un 1 naturale su un d20 per un tiro per colpire, una prova di caratteristica o un tiro salvezza, puoi ripetere il tiro e devi utilizzare il nuovo risultato."
        },
        {
          name: "Coraggioso",
          pageRef: "MdG 2024, cap. 4 (Halfling - Coraggioso)",
          desc: "Hai Vantaggio ai tiri salvezza per evitare o porre fine alla condizione Spaventato."
        },
        {
          name: "Agilità Halfling",
          pageRef: "MdG 2024, cap. 4 (Halfling - Agilità Halfling)",
          desc: "Puoi muoverti attraverso lo spazio occupato da qualsiasi creatura di taglia superiore alla tua, ma non puoi fermarti volontariamente in quello spazio."
        },
        {
          name: "Furtività Naturale",
          pageRef: "MdG 2024, cap. 4 (Halfling - Furtività Naturale)",
          desc: "Puoi tentare di Nasconderti anche se sei coperto solo da una creatura di almeno una taglia superiore alla tua."
        }
      ]
    },
    dragonide: {
      name: "Dragonide",
      pageRef: "MdG 2024, cap. 4 (Dragonide)",
      size: "Media",
      speed: 9,
      darkvision: 18,
      languages: ["Comune", "Draconico"],
      traits: [
        {
          name: "Ascendenza Draconica",
          pageRef: "MdG 2024, cap. 4 (Dragonide - Ascendenza Draconica)",
          desc: "Scegli un tipo di drago per determinare il tipo di danno del tuo soffio e ottenere Resistenza a quel tipo di danno."
        },
        {
          name: "Arma a Soffio",
          pageRef: "MdG 2024, cap. 4 (Dragonide - Arma a Soffio)",
          desc: "Puoi sostituire uno degli attacchi dell'azione di Attacco con un soffio ad area (linea o cono): le creature nell'area effettuano un TS Destrezza o subiscono danni che scalano con il livello."
        },
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Dragonide - Scurovisione)",
          desc: "Ottieni Scurovisione fino a 18 metri."
        },
        {
          name: "Volo Draconico",
          pageRef: "MdG 2024, cap. 4 (Dragonide - Volo Draconico)",
          desc: "A partire dal 5° livello, come Azione Bonus puoi far spuntare ali draconiche ottenendo velocità di volo pari alla tua velocità base per 10 minuti (1 volta per Riposo Lungo)."
        }
      ]
    },
    gnomo: {
      name: "Gnomo",
      pageRef: "MdG 2024, cap. 4 (Gnomo)",
      size: "Piccola",
      speed: 9,
      darkvision: 18,
      languages: ["Comune", "Gnomesco"],
      traits: [
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Gnomo - Scurovisione)",
          desc: "Ottieni Scurovisione fino a 18 metri."
        },
        {
          name: "Astuzia Gnomesca",
          pageRef: "MdG 2024, cap. 4 (Gnomo - Astuzia Gnomesca)",
          desc: "Ottieni Vantaggio ai tiri salvezza su Intelligenza, Saggezza e Carisma contro effetti magici e non."
        },
        {
          name: "Stirpe Gnomesca",
          pageRef: "MdG 2024, cap. 4 (Gnomo - Stirpe Gnomesca)",
          desc: "Scegli tra Gnomo delle Rocce (trucchetti Prestidigitazione e Riparazione) o Gnomo delle Foreste (trucchetto Prestigio e Parlare con gli Animali lanciabile gratuitamente)."
        }
      ]
    },
    goliath: {
      name: "Goliath",
      pageRef: "MdG 2024, cap. 4 (Goliath)",
      size: "Media",
      speed: 10.5,
      darkvision: 0,
      languages: ["Comune", "Gigante"],
      traits: [
        {
          name: "Discendenza Gigantesca",
          pageRef: "MdG 2024, cap. 4 (Goliath - Discendenza Gigantesca)",
          desc: "Scegli un dono ancestrale legato ai giganti (es. Passo delle Nuvole per teletrasporto, Resistenza delle Pietre per ridurre danni, o danni elementali extra su colpi)."
        },
        {
          name: "Corporatura Poderosa",
          pageRef: "MdG 2024, cap. 4 (Goliath - Corporatura Poderosa)",
          desc: "Hai Vantaggio alle prove per resistere o porre fine alla condizione Afferrato e conti come una taglia superiore per determinare capacità di trasporto e sollevamento."
        },
        {
          name: "Forma Grande",
          pageRef: "MdG 2024, cap. 4 (Goliath - Forma Grande)",
          desc: "Dal 5° livello, come Azione Bonus puoi aumentare la tua taglia a Grande per 10 minuti (se c'è spazio), ottenendo Vantaggio alle prove di Forza e +3 m di velocità (1/Riposo Lungo)."
        }
      ]
    },
    orco: {
      name: "Orco",
      pageRef: "MdG 2024, cap. 4 (Orco)",
      size: "Media",
      speed: 9,
      darkvision: 36,
      languages: ["Comune", "Orchesco"],
      traits: [
        {
          name: "Adrenalina",
          pageRef: "MdG 2024, cap. 4 (Orco - Adrenalina)",
          desc: "Come Azione Bonus puoi compiere l'azione di Scattare e guadagnare Punti Ferita temporanei pari al tuo Bonus di Competenza (usi pari al Bonus di Competenza per Riposo Lungo)."
        },
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Orco - Scurovisione)",
          desc: "Ottieni Scurovisione fino a 36 metri."
        },
        {
          name: "Tenacia Implacabile",
          pageRef: "MdG 2024, cap. 4 (Orco - Tenacia Implacabile)",
          desc: "Quando i tuoi Punti Ferita scendono a 0 ma non vieni ucciso sul colpo, puoi invece scendere a 1 Punto Ferita (1 volta per Riposo Lungo)."
        }
      ]
    },
    tiefling: {
      name: "Tiefling",
      pageRef: "MdG 2024, cap. 4 (Tiefling)",
      size: "Media (o Piccola)",
      speed: 9,
      darkvision: 18,
      languages: ["Comune", "Infernale"],
      traits: [
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Tiefling - Scurovisione)",
          desc: "Ottieni Scurovisione fino a 18 metri."
        },
        {
          name: "Eredità Inferiore",
          pageRef: "MdG 2024, cap. 4 (Tiefling - Eredità Inferiore)",
          desc: "Scegli un retaggio (Abissale, Ctonio o Infernale) che concede Resistenza a un tipo di danno e sblocca incantesimi dedicati al 1°, 3° e 5° livello."
        },
        {
          name: "Altre Presenze",
          pageRef: "MdG 2024, cap. 4 (Tiefling - Altre Presenze)",
          desc: "Conosci il trucchetto Taumaturgia e puoi lanciarlo usando Intelligenza, Saggezza o Carisma."
        }
      ]
    },
    aasimar: {
      name: "Aasimar",
      pageRef: "MdG 2024, cap. 4 (Aasimar)",
      size: "Media (o Piccola)",
      speed: 9,
      darkvision: 18,
      languages: ["Comune", "Celestiale"],
      traits: [
        {
          name: "Resistenza Celestiale",
          pageRef: "MdG 2024, cap. 4 (Aasimar - Resistenza Celestiale)",
          desc: "Ottieni Resistenza sia ai danni Necrotici sia ai danni Radianti."
        },
        {
          name: "Scurovisione",
          pageRef: "MdG 2024, cap. 4 (Aasimar - Scurovisione)",
          desc: "Ottieni Scurovisione fino a 18 metri."
        },
        {
          name: "Mani Guaritrici",
          pageRef: "MdG 2024, cap. 4 (Aasimar - Mani Guaritrici)",
          desc: "Come Azione puoi toccare una creatura e curarla di un numero di d4 pari al tuo Bonus di Competenza (1 volta per Riposo Lungo)."
        },
        {
          name: "Luce Celeste / Rivelazione Celestiale",
          pageRef: "MdG 2024, cap. 4 (Aasimar - Luce Celeste)",
          desc: "Conosci il trucchetto Luce; dal 3° livello puoi usare Rivelazione Celestiale (Azione Bonus, 1/Riposo Lungo) per ottenere volo/luce e danni extra."
        }
      ]
    }
  },

  /* ========================================================================
     CLASSI E SOTTOCLASSI (aggiungere nuove classi/sottoclassi/privilegi in fondo)
     ======================================================================== */
  classes: {
    barbaro: {
      name: "Barbaro",
      pageRef: "MdG 2024, cap. 5 (Barbaro)",
      hitDie: "d12",
      saves: ["str", "con"],
      armorProfs: { light: true, medium: true, shields: true, heavy: false },
      weaponProfs: { simple: true, martial: true },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Ira",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Ira)",
          desc: "Come Azione Bonus puoi entrare in Ira (se non indossi armatura pesante): ottieni Vantaggio alle prove e ai TS di Forza, aggiungi il danno da Ira agli attacchi in mischia basati su Forza e hai Resistenza ai danni contundenti, perforanti e taglienti."
        },
        {
          level: 1,
          name: "Difesa Senza Armatura",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Difesa Senza Armatura)",
          desc: "Quando non indossi alcuna armatura, la tua Classe Armatura base è pari a 10 + modificatore di Destrezza + modificatore di Costituzione; puoi comunque impugnare uno scudo."
        },
        {
          level: 1,
          name: "Maestria delle Armi",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Maestria delle Armi)",
          desc: "Ottieni la proprietà di Maestria su due armi da mischia a tua scelta, potendo attivare le relative proprietà speciali durante gli attacchi."
        },
        {
          level: 2,
          name: "Attacco Irruento",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Attacco Irruento)",
          desc: "Puoi decidere di ottenere Vantaggio ai tiri per colpire in mischia con Forza durante il tuo turno, ma in cambio i tiri per colpire contro di te hanno Vantaggio fino all'inizio del tuo turno successivo."
        },
        {
          level: 2,
          name: "Pericolo",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Pericolo)",
          desc: "Hai Vantaggio ai tiri salvezza su Destrezza contro effetti che puoi vedere, come trappole e incantesimi, a condizione di non essere Incapacitato."
        },
        {
          level: 3,
          name: "Sottoclasse del Barbaro",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Sottoclasse)",
          desc: "Scegli il tuo Cammino Primordiale, ricevendo i privilegi della sottoclasse al 3° livello e ai livelli successivi previsti."
        },
        {
          level: 5,
          name: "Attacco Extra",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Attacco Extra)",
          desc: "Puoi attaccare due volte anziché una ogni volta che effettui l'azione di Attacco durante il tuo turno."
        },
        {
          level: 5,
          name: "Movimento Veloce",
          pageRef: "MdG 2024, cap. 5 (Barbaro - Movimento Veloce)",
          desc: "La tua velocità di movimento aumenta di 3 metri (10 ft) finché non indossi un'armatura pesante."
        }
      ],
      subclasses: {
        berserker: {
          name: "Cammino del Berserker",
          pageRef: "MdG 2024, cap. 5 (Cammino del Berserker)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Frenesia",
              pageRef: "MdG 2024, cap. 5 (Berserker - Frenesia)",
              desc: "Se usi Attacco Irruento durante l'Ira, il primo attacco con Forza che colpisce nel tuo turno infligge danni extra (dadi d6 che aumentano con il livello da Barbaro)."
            },
            {
              level: 6,
              name: "Mente Indomita",
              pageRef: "MdG 2024, cap. 5 (Berserker - Mente Indomita)",
              desc: "Se fallisci un tiro salvezza contro Affascinato o Spaventato, puoi ripeterlo una volta per Ira."
            }
          ]
        },
        cuore_selvaggio: {
          name: "Cammino del Cuore Selvaggio",
          pageRef: "MdG 2024, cap. 5 (Cammino del Cuore Selvaggio)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Parlare con gli Animali",
              pageRef: "MdG 2024, cap. 5 (Cuore Selvaggio - Parlare con gli Animali)",
              desc: "Puoi lanciare Parlare con gli Animali come Rituale."
            },
            {
              level: 3,
              name: "Spirito Animale",
              pageRef: "MdG 2024, cap. 5 (Cuore Selvaggio - Spirito Animale)",
              desc: "Quando entri in Ira scegli uno Spirito (Orso, Aquila o Lupo) per ottenere PF temporanei, movimenti bonus o Vantaggio agli alleati vicini."
            }
          ]
        },
        albero_del_mondo: {
          name: "Cammino dell'Albero del Mondo",
          pageRef: "MdG 2024, cap. 5 (Cammino dell'Albero del Mondo)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Vitalità dell'Albero",
              pageRef: "MdG 2024, cap. 5 (Albero del Mondo - Vitalità dell'Albero)",
              desc: "Quando attivi l'Ira ottieni PF temporanei pari al livello da Barbaro e puoi assegnarne a un alleato vicino all'inizio dei tuoi turni."
            },
            {
              level: 6,
              name: "Rami dell'Albero",
              pageRef: "MdG 2024, cap. 5 (Albero del Mondo - Rami dell'Albero)",
              desc: "Come Azione Bonus durante l'Ira puoi teletrasportare una creatura vicina o te stesso in uno spazio libero visibile."
            }
          ]
        },
        zelota: {
          name: "Cammino dello Zelota",
          pageRef: "MdG 2024, cap. 5 (Cammino dello Zelota)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Furia Divina",
              pageRef: "MdG 2024, cap. 5 (Zelota - Furia Divina)",
              desc: "Il primo bersaglio che colpisci durante l'Ira subisce danni extra Necrotici o Radianti (a tua scelta)."
            },
            {
              level: 3,
              name: "Guerriero degli Dei",
              pageRef: "MdG 2024, cap. 5 (Zelota - Guerriero degli Dei)",
              desc: "Hai una riserva di dadi di cura legata al livello da Barbaro per recuperare PF come Azione Bonus."
            }
          ]
        }
      }
    },

    bardo: {
      name: "Bardo",
      pageRef: "MdG 2024, cap. 5 (Bardo)",
      hitDie: "d8",
      saves: ["dex", "cha"],
      armorProfs: { light: true, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: ["3 Strumenti musicali a scelta"],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Ispirazione Bardica",
          pageRef: "MdG 2024, cap. 5 (Bardo - Ispirazione Bardica)",
          desc: "Come Azione Bonus puoi conferire un dado di Ispirazione Bardica (inizialmente 1d6) a una creatura entro 18 metri che possa sentirti o comprenderti."
        },
        {
          level: 1,
          name: "Incantesimi del Bardo",
          pageRef: "MdG 2024, cap. 5 (Bardo - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Carisma come caratteristica da incantatore e puoi usare uno strumento musicale come focus arcano."
        },
        {
          level: 2,
          name: "Tuttofare",
          pageRef: "MdG 2024, cap. 5 (Bardo - Tuttofare)",
          desc: "Puoi aggiungere metà del tuo Bonus di Competenza (arrotondato per difetto) a qualsiasi prova di caratteristica in cui non hai già competenza."
        },
        {
          level: 2,
          name: "Canto di Riposo",
          pageRef: "MdG 2024, cap. 5 (Bardo - Canto di Riposo)",
          desc: "Durante un Riposo Breve, tu e le creature che spendono Dadi Vita per curarsi recuperate Punti Ferita extra pari a 1d6 (scala ai livelli superiori)."
        },
        {
          level: 3,
          name: "Sottoclasse del Bardo",
          pageRef: "MdG 2024, cap. 5 (Bardo - Sottoclasse)",
          desc: "Scegli il tuo Collegio Bardico al 3° livello."
        },
        {
          level: 5,
          name: "Fonte di Ispirazione",
          pageRef: "MdG 2024, cap. 5 (Bardo - Fonte di Ispirazione)",
          desc: "Recuperi tutti gli usi esauriti di Ispirazione Bardica al termine di un Riposo Breve o Lungo, e puoi anche convertire slot incantesimo per riottenerla."
        }
      ],
      subclasses: {
        sapienza: {
          name: "Collegio della Sapienza",
          pageRef: "MdG 2024, cap. 5 (Collegio della Sapienza)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Parole Taglienti",
              pageRef: "MdG 2024, cap. 5 (Sapienza - Parole Taglienti)",
              desc: "Quando una creatura entro 18 metri effettua un tiro per colpire, una prova di caratteristica o un tiro per i danni, puoi usare una Reazione e spendere Ispirazione Bardica per sottrarre il risultato dal tiro."
            },
            {
              level: 3,
              name: "Competenze Aggiuntive",
              pageRef: "MdG 2024, cap. 5 (Sapienza - Competenze Aggiuntive)",
              desc: "Ottieni competenza in tre abilità a tua scelta."
            }
          ]
        },
        valore: {
          name: "Collegio del Valore",
          pageRef: "MdG 2024, cap. 5 (Collegio del Valore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Armature e Armi Marziali",
              pageRef: "MdG 2024, cap. 5 (Valore - Armature e Armi Marziali)",
              desc: "Ottieni competenza nelle armature medie, negli scudi e nelle armi marziali."
            },
            {
              level: 6,
              name: "Attacco Extra",
              pageRef: "MdG 2024, cap. 5 (Valore - Attacco Extra)",
              desc: "Puoi attaccare due volte con l'azione di Attacco e sostituire uno di questi attacchi con il lancio di un trucchetto."
            }
          ]
        },
        danza: {
          name: "Collegio della Danza",
          pageRef: "MdG 2024, cap. 5 (Collegio della Danza)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Passo Danzante",
              pageRef: "MdG 2024, cap. 5 (Danza - Passo Danzante)",
              desc: "Senza armatura né scudo la tua CA base è 10 + mod. Destrezza + mod. Carisma e ottieni bonus alla velocità e all'Iniziativa."
            }
          ]
        },
        glamour: {
          name: "Collegio del Glamour",
          pageRef: "MdG 2024, cap. 5 (Collegio del Glamour)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Mantello dell'Ispirazione",
              pageRef: "MdG 2024, cap. 5 (Glamour - Mantello dell'Ispirazione)",
              desc: "Come Azione Bonus spendi Ispirazione Bardica per conferire PF temporanei e permettere agli alleati di muoversi fino alla loro velocità senza provocare attacchi di opportunità."
            }
          ]
        }
      }
    },

    chierico: {
      name: "Chierico",
      pageRef: "MdG 2024, cap. 5 (Chierico)",
      hitDie: "d8",
      saves: ["wis", "cha"],
      armorProfs: { light: true, medium: true, shields: true, heavy: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Incantesimi del Chierico",
          pageRef: "MdG 2024, cap. 5 (Chierico - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Saggezza come caratteristica da incantatore e puoi impiegare un simbolo sacro come focus."
        },
        {
          level: 1,
          name: "Ordine Divino",
          pageRef: "MdG 2024, cap. 5 (Chierico - Ordine Divino)",
          desc: "Scegli tra Protettore (competenza in armature pesanti e armi marziali) o Taumaturgo (un trucchetto extra e bonus alle prove di Arcano o Religione)."
        },
        {
          level: 2,
          name: "Incanalare Divinità",
          pageRef: "MdG 2024, cap. 5 (Chierico - Incanalare Divinità)",
          desc: "Incarni l'energia divina per effetti come Scacciare Non Morti o Impulso Divino; recuperi usi con Riposo Breve o Lungo."
        },
        {
          level: 3,
          name: "Sottoclasse del Chierico",
          pageRef: "MdG 2024, cap. 5 (Chierico - Sottoclasse)",
          desc: "Scegli il tuo Dominio Divino al 3° livello."
        },
        {
          level: 5,
          name: "Distruggere Non Morti",
          pageRef: "MdG 2024, cap. 5 (Chierico - Distruggere Non Morti)",
          desc: "Quando un non morto fallisce il tiro salvezza contro Scacciare Non Morti, subisce danni Radianti aggiuntivi."
        }
      ],
      subclasses: {
        vita: {
          name: "Dominio della Vita",
          pageRef: "MdG 2024, cap. 5 (Dominio della Vita)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Discepolo della Vita",
              pageRef: "MdG 2024, cap. 5 (Vita - Discepolo della Vita)",
              desc: "Quando lanci un incantesimo che ripristina Punti Ferita, il bersaglio recupera PF aggiuntivi pari a 2 + il livello dello slot incantesimo."
            },
            {
              level: 3,
              name: "Preservare Vita",
              pageRef: "MdG 2024, cap. 5 (Vita - Preservare Vita)",
              desc: "Tramite Incanalare Divinità puoi distribuire una riserva di PF curativi tra creature ferite entro 9 metri."
            }
          ]
        },
        luce: {
          name: "Dominio della Luce",
          pageRef: "MdG 2024, cap. 5 (Dominio della Luce)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Bagliore Protettivo",
              pageRef: "MdG 2024, cap. 5 (Luce - Bagliore Protettivo)",
              desc: "Puoi usare una Reazione per imporre Svantaggio a una creatura entro 9 metri che effettua un tiro per colpire contro di te."
            },
            {
              level: 3,
              name: "Radiazione dell'Alba",
              pageRef: "MdG 2024, cap. 5 (Luce - Radiazione dell'Alba)",
              desc: "Usa Incanalare Divinità per dissolvere oscurità magica ed infliggere danni Radianti in un'area."
            }
          ]
        },
        inganno: {
          name: "Dominio dell'Inganno",
          pageRef: "MdG 2024, cap. 5 (Dominio dell'Inganno)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Benedizione del Burlone",
              pageRef: "MdG 2024, cap. 5 (Inganno - Benedizione del Burlone)",
              desc: "Conferisci Vantaggio alle prove di Furtività a te stesso o a un'altra creatura consenziente."
            }
          ]
        },
        guerra: {
          name: "Dominio della Guerra",
          pageRef: "MdG 2024, cap. 5 (Dominio della Guerra)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Sacerdote della Guerra",
              pageRef: "MdG 2024, cap. 5 (Guerra - Sacerdote della Guerra)",
              desc: "Quando compi l'azione di Attacco puoi effettuare un attacco con arma come Azione Bonus un numero di volte pari al modificatore di Saggezza."
            }
          ]
        }
      }
    },

    druido: {
      name: "Druido",
      pageRef: "MdG 2024, cap. 5 (Druido)",
      hitDie: "d8",
      saves: ["int", "wis"],
      armorProfs: { light: true, medium: true, shields: true, heavy: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: ["Strumenti da erborista"],
      extraLanguages: ["Druidico"],
      features: [
        {
          level: 1,
          name: "Druidico",
          pageRef: "MdG 2024, cap. 5 (Druido - Druidico)",
          desc: "Conosci il linguaggio segreto del Druidico e puoi lasciare messaggi occulti comprensibili solo ad altri iniziati o tramite individuazione magica."
        },
        {
          level: 1,
          name: "Incantesimi del Druido",
          pageRef: "MdG 2024, cap. 5 (Druido - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Saggezza come caratteristica da incantatore."
        },
        {
          level: 1,
          name: "Ordine Primordiale",
          pageRef: "MdG 2024, cap. 5 (Druido - Ordine Primordiale)",
          desc: "Scegli Guardiano (competenza nelle armi marziali e addestramento con armature medie) o Mago (un trucchetto extra e bonus alle prove di Natura o Sopravvivenza)."
        },
        {
          level: 2,
          name: "Forma Selvatica",
          pageRef: "MdG 2024, cap. 5 (Druido - Forma Selvatica)",
          desc: "Come Azione Bonus puoi assumere la forma di una Bestia conosciuta; recuperi usi con Riposo Breve o Lungo."
        },
        {
          level: 2,
          name: "Compagno Selvatico",
          pageRef: "MdG 2024, cap. 5 (Druido - Compagno Selvatico)",
          desc: "Puoi spendere un uso di Forma Selvatica per lanciare Trova Famiglio senza componenti materiali."
        }
      ],
      subclasses: {
        luna: {
          name: "Circolo della Luna",
          pageRef: "MdG 2024, cap. 5 (Circolo della Luna)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Forma Selvatica da Combattimento",
              pageRef: "MdG 2024, cap. 5 (Luna - Forma Selvatica da Combattimento)",
              desc: "Puoi assumere forme bestiali con Grado di Sfida più elevato e ottenere Punti Ferita temporanei aggiuntivi in forma animale."
            }
          ]
        },
        terra: {
          name: "Circolo della Terra",
          pageRef: "MdG 2024, cap. 5 (Circolo della Terra)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Incantesimi del Circolo",
              pageRef: "MdG 2024, cap. 5 (Terra - Incantesimi del Circolo)",
              desc: "Ottieni incantesimi sempre preparati legati a un ambiente naturale (Arido, Polare, Temperato o Tropicale)."
            }
          ]
        },
        mare: {
          name: "Circolo del Mare",
          pageRef: "MdG 2024, cap. 5 (Circolo del Mare)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Ira del Mare",
              pageRef: "MdG 2024, cap. 5 (Mare - Ira del Mare)",
              desc: "Tramite Forma Selvatica emani un'emanazione acquosa/tempestosa che infligge danni da Freddo o Fulmine e spinge i bersagli."
            }
          ]
        },
        stelle: {
          name: "Circolo delle Stelle",
          pageRef: "MdG 2024, cap. 5 (Circolo delle Stelle)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Mappa Stellare e Forme Astrali",
              pageRef: "MdG 2024, cap. 5 (Stelle - Forme Astrali)",
              desc: "Puoi assumere forma Arciere, Calice o Drago per potenziare attacchi a distanza, cure o mantenimento della Concentrazione."
            }
          ]
        }
      }
    },

    guerriero: {
      name: "Guerriero",
      pageRef: "MdG 2024, cap. 5 (Guerriero)",
      hitDie: "d10",
      saves: ["str", "con"],
      armorProfs: { light: true, medium: true, heavy: true, shields: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Stile di Combattimento",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Stile di Combattimento)",
          desc: "Ottieni uno Stile di Combattimento a tua scelta tra i talenti di Stile di Combattimento (es. Difesa, Duello, Tiro Preciso)."
        },
        {
          level: 1,
          name: "Secondo Fiato",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Secondo Fiato)",
          desc: "Come Azione Bonus recuperi Punti Ferita pari a 1d10 + il tuo livello da Guerriero; recuperi usi al termine di un Riposo Breve o Lungo."
        },
        {
          level: 1,
          name: "Maestria delle Armi",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Maestria delle Armi)",
          desc: "Ottieni la proprietà di Maestria su tre armi a tua scelta, potendo applicarne gli effetti quando attacchi con esse."
        },
        {
          level: 2,
          name: "Azione Impetuosa",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Azione Impetuosa)",
          desc: "Nel tuo turno puoi compiere un'azione aggiuntiva (esclusa l'azione di Magia se previsto dalle regole) una volta per Riposo Breve o Lungo."
        },
        {
          level: 2,
          name: "Mentore Tattico",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Mentore Tattico)",
          desc: "Quando fallisci una prova di caratteristica puoi spendere un uso di Secondo Fiato per aggiungere 1d10 al tiro (senza consumare l'uso se la prova fallisce comunque)."
        },
        {
          level: 3,
          name: "Sottoclasse del Guerriero",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Sottoclasse)",
          desc: "Scegli il tuo Archetipo Marziale al 3° livello."
        },
        {
          level: 5,
          name: "Attacco Extra",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Attacco Extra)",
          desc: "Puoi effettuare due attacchi ogni volta che compi l'azione di Attacco durante il tuo turno."
        },
        {
          level: 5,
          name: "Cambiamento Tattico",
          pageRef: "MdG 2024, cap. 5 (Guerriero - Cambiamento Tattico)",
          desc: "Quando usi Azione Impetuosa puoi muoverti fino a metà della tua velocità senza provocare attacchi di opportunità."
        }
      ],
      subclasses: {
        campione: {
          name: "Campione",
          pageRef: "MdG 2024, cap. 5 (Campione)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Critico Migliorato",
              pageRef: "MdG 2024, cap. 5 (Campione - Critico Migliorato)",
              desc: "I tuoi attacchi effettuati con armi o colpi senz'armi mettono a segno un colpo critico con un risultato di 19 o 20 sul d20."
            },
            {
              level: 3,
              name: "Atleta Straordinario",
              pageRef: "MdG 2024, cap. 5 (Campione - Atleta Straordinario)",
              desc: "Ottieni Vantaggio alle prove di Iniziativa e alle prove di Atletica."
            }
          ]
        },
        maestro_di_battaglia: {
          name: "Maestro di Battaglia",
          pageRef: "MdG 2024, cap. 5 (Maestro di Battaglia)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Manovre e Dadi Superiorità",
              pageRef: "MdG 2024, cap. 5 (Maestro di Battaglia - Manovre)",
              desc: "Impari manovre tattiche e ottieni dadi di superiorità (d8) da spendere per aggiungere danni o applicare effetti come disarmare, sbilanciare o parare."
            }
          ]
        },
        cavaliere_mistico: {
          name: "Cavaliere Mistico",
          pageRef: "MdG 2024, cap. 5 (Cavaliere Mistico)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Incantesimi del Cavaliere Mistico",
              pageRef: "MdG 2024, cap. 5 (Cavaliere Mistico - Incantesimi)",
              desc: "Prepari e lanci incantesimi usando Intelligenza come caratteristica da incantatore."
            },
            {
              level: 3,
              name: "Arma Vincolata",
              pageRef: "MdG 2024, cap. 5 (Cavaliere Mistico - Arma Vincolata)",
              desc: "Puoi legare fino a due armi così da non poter essere disarmato e poterle richiamare alla mano."
            }
          ]
        },
        psi_guerriero: {
          name: "Psi-Guerriero",
          pageRef: "MdG 2024, cap. 5 (Psi-Guerriero)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Energia Psionica",
              pageRef: "MdG 2024, cap. 5 (Psi-Guerriero - Energia Psionica)",
              desc: "Ottieni dadi di energia psionica per ridurre danni subiti, infliggere danni psichici extra o compiere balzi telecinetici."
            }
          ]
        }
      }
    },

    ladro: {
      name: "Ladro",
      pageRef: "MdG 2024, cap. 5 (Ladro)",
      hitDie: "d8",
      saves: ["dex", "int"],
      armorProfs: { light: true, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: true, martial: true },
      extraTools: ["Strumenti da ladro"],
      extraLanguages: ["Gergo dei Ladri"],
      features: [
        {
          level: 1,
          name: "Maestria",
          pageRef: "MdG 2024, cap. 5 (Ladro - Maestria)",
          desc: "Raddoppi il Bonus di Competenza per due competenze a scelta (abilità o strumenti da ladro)."
        },
        {
          level: 1,
          name: "Attacco Furtivo",
          pageRef: "MdG 2024, cap. 5 (Ladro - Attacco Furtivo)",
          desc: "Una volta per turno puoi infliggere danni extra (1d6 al 1° livello, in aumento con i livelli) a una creatura colpita con un'arma Accurata o a distanza se hai Vantaggio o un alleato attivo entro 1,5 m dal bersaglio (senza avere Svantaggio)."
        },
        {
          level: 1,
          name: "Gergo dei Ladri",
          pageRef: "MdG 2024, cap. 5 (Ladro - Gergo dei Ladri)",
          desc: "Conosci il linguaggio in codice del Gergo dei Ladri per scambiare messaggi nascosti."
        },
        {
          level: 1,
          name: "Maestria delle Armi",
          pageRef: "MdG 2024, cap. 5 (Ladro - Maestria delle Armi)",
          desc: "Ottieni la proprietà di Maestria su due armi a tua scelta dotate della proprietà Accurata."
        },
        {
          level: 2,
          name: "Azione Astuta",
          pageRef: "MdG 2024, cap. 5 (Ladro - Azione Astuta)",
          desc: "Come Azione Bonus in ciascun turno puoi compiere l'azione di Scattare, Disimpegnarti o Nasconderti."
        },
        {
          level: 3,
          name: "Sottoclasse del Ladro",
          pageRef: "MdG 2024, cap. 5 (Ladro - Sottoclasse)",
          desc: "Scegli il tuo Archetipo da Ladro al 3° livello."
        },
        {
          level: 5,
          name: "Colpi Astuti",
          pageRef: "MdG 2024, cap. 5 (Ladro - Colpi Astuti)",
          desc: "Quando applichi Attacco Furtivo puoi rinunciare a uno o più dadi del danno furtivo per applicare effetti speciali (es. Avvelenato, Sbilanciato o Ritirata)."
        },
        {
          level: 5,
          name: "Schivata Prodigiosa",
          pageRef: "MdG 2024, cap. 5 (Ladro - Schivata Prodigiosa)",
          desc: "Quando un attaccante che puoi vedere ti colpisce con un tiro per colpire, puoi usare una Reazione per dimezzare i danni dell'attacco contro di te."
        }
      ],
      subclasses: {
        furfante: {
          name: "Furfante",
          pageRef: "MdG 2024, cap. 5 (Furfante)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Mani Veloci",
              pageRef: "MdG 2024, cap. 5 (Furfante - Mani Veloci)",
              desc: "Come Azione Bonus puoi effettuare una prova di Rapidità di Mano per scassinare/disarmare con Strumenti da Ladro o compiere l'azione di Utilizzare."
            },
            {
              level: 3,
              name: "Arrampicatore Supremo",
              pageRef: "MdG 2024, cap. 5 (Furfante - Arrampicatore Supremo)",
              desc: "Scalare non costa movimento extra e ottieni Vantaggio alle prove per salti in lungo o in alto."
            }
          ]
        },
        assassino: {
          name: "Assassino",
          pageRef: "MdG 2024, cap. 5 (Assassino)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Assassino",
              pageRef: "MdG 2024, cap. 5 (Assassino - Assassino)",
              desc: "Hai Vantaggio all'Iniziativa e, nel primo round di combattimento, hai Vantaggio ai tiri per colpire contro chi non ha ancora agito e infliggi danni extra pari al livello da Ladro."
            }
          ]
        },
        mistificatore_arcano: {
          name: "Mistificatore Arcano",
          pageRef: "MdG 2024, cap. 5 (Mistificatore Arcano)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Incantesimi del Mistificatore",
              pageRef: "MdG 2024, cap. 5 (Mistificatore Arcano - Incantesimi)",
              desc: "Prepari e lanci incantesimi usando Intelligenza come caratteristica da incantatore."
            },
            {
              level: 3,
              name: "Mano Magica Astuta",
              pageRef: "MdG 2024, cap. 5 (Mistificatore Arcano - Mano Magica)",
              desc: "La mano evocata da Mano Magica è invisibile e può compiere azioni di Rapidità di Mano a distanza."
            }
          ]
        },
        anima_coltello: {
          name: "Anima di Coltello",
          pageRef: "MdG 2024, cap. 5 (Anima di Coltello)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Lame Psichiche",
              pageRef: "MdG 2024, cap. 5 (Anima di Coltello - Lame Psichiche)",
              desc: "Puoi manifestare lame di energia psichica per attacchi in mischia o a distanza (gittata 18 m) con danni psichici e un attacco bonus dedicato."
            }
          ]
        }
      }
    },

    mago: {
      name: "Mago",
      pageRef: "MdG 2024, cap. 5 (Mago)",
      hitDie: "d6",
      saves: ["int", "wis"],
      armorProfs: { light: false, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: false, martial: false },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Incantesimi del Mago",
          pageRef: "MdG 2024, cap. 5 (Mago - Incantesimi)",
          desc: "Prepari e lanci incantesimi tramite il tuo libro degli incantesimi usando Intelligenza come caratteristica da incantatore."
        },
        {
          level: 1,
          name: "Recupero Arcano",
          pageRef: "MdG 2024, cap. 5 (Mago - Recupero Arcano)",
          desc: "Durante un Riposo Breve puoi recuperare slot incantesimo esauriti la cui somma dei livelli non superi metà del tuo livello da Mago (arrotondato per eccesso)."
        },
        {
          level: 2,
          name: "Adepto dei Rituali",
          pageRef: "MdG 2024, cap. 5 (Mago - Adepto dei Rituali)",
          desc: "Puoi lanciare come Rituale qualsiasi incantesimo con l'etichetta Rituale presente nel tuo libro degli incantesimi, anche se non lo hai preparato per la giornata."
        },
        {
          level: 2,
          name: "Erudizione Accademica",
          pageRef: "MdG 2024, cap. 5 (Mago - Erudizione Accademica)",
          desc: "Ottieni Maestria in una abilità di Intelligenza a tua scelta (Arcano, Indagare, Natura, Religione o Storia)."
        },
        {
          level: 3,
          name: "Sottoclasse del Mago",
          pageRef: "MdG 2024, cap. 5 (Mago - Sottoclasse)",
          desc: "Scegli la tua Tradizione Arcana al 3° livello."
        },
        {
          level: 5,
          name: "Memorizzazione degli Incantesimi",
          pageRef: "MdG 2024, cap. 5 (Mago - Memorizzazione)",
          desc: "Al termine di un Riposo Lungo puoi modificare gli incantesimi preparati consultando il tuo libro degli incantesimi."
        }
      ],
      subclasses: {
        abiuratore: {
          name: "Abiuratore",
          pageRef: "MdG 2024, cap. 5 (Abiuratore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Guardia Arcana",
              pageRef: "MdG 2024, cap. 5 (Abiuratore - Guardia Arcana)",
              desc: "Generi una barriera magica di Punti Ferita dedicata che assorbe danni al posto tuo e si ricarica quando lanci incantesimi di Abiurazione."
            }
          ]
        },
        divinatore: {
          name: "Divinatore",
          pageRef: "MdG 2024, cap. 5 (Divinatore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Presagio",
              pageRef: "MdG 2024, cap. 5 (Divinatore - Presagio)",
              desc: "Dopo un Riposo Lungo tiri dadi di Presagio (d20) e puoi sostituire il risultato di un tiro per colpire, tiro salvezza o prova di caratteristica tuo o di una creatura visibile."
            }
          ]
        },
        ammaliatore: {
          name: "Ammaliatore",
          pageRef: "MdG 2024, cap. 5 (Ammaliatore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Sguardo Ipnotico",
              pageRef: "MdG 2024, cap. 5 (Ammaliatore - Sguardo Ipnotico)",
              desc: "Puoi tentare di Affascinare e Incapacitare una creatura vicina finché mantieni il contatto visivo e la concentrazione."
            }
          ]
        },
        evocatore: {
          name: "Evocatore",
          pageRef: "MdG 2024, cap. 5 (Evocatore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Modellare Incantesimi",
              pageRef: "MdG 2024, cap. 5 (Evocatore - Modellare Incantesimi)",
              desc: "Quando lanci un incantesimo di Invocazione che colpisce creature che puoi vedere, puoi proteggere un numero di alleati così che superino automaticamente il TS e non subiscano danni."
            }
          ]
        }
      }
    },

    monaco: {
      name: "Monaco",
      pageRef: "MdG 2024, cap. 5 (Monaco)",
      hitDie: "d8",
      saves: ["str", "dex"],
      armorProfs: { light: false, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: ["1 Strumento da artigiano o Strumento musicale"],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Arti Marziali",
          pageRef: "MdG 2024, cap. 5 (Monaco - Arti Marziali)",
          desc: "Finché non indossi armature né scudi, puoi usare Destrezza per colpire e danni con colpi senz'armi e armi da monaco, infliggendo dadi di Arti Marziali (1d6 al 1° livello) e compiendo un colpo senz'armi come Azione Bonus."
        },
        {
          level: 1,
          name: "Difesa Senza Armatura",
          pageRef: "MdG 2024, cap. 5 (Monaco - Difesa Senza Armatura)",
          desc: "Senza armatura né scudo, la tua Classe Armatura base è pari a 10 + modificatore di Destrezza + modificatore di Saggezza."
        },
        {
          level: 2,
          name: "Concentrazione / Ki",
          pageRef: "MdG 2024, cap. 5 (Monaco - Punti Focalizzazione)",
          desc: "Ottieni punti Focalizzazione pari al tuo livello da Monaco per attivare Raffica di Colpi, Difesa Paziente e Passo del Vento; si recuperano con Riposo Breve o Lungo."
        },
        {
          level: 2,
          name: "Movimento Senza Armatura",
          pageRef: "MdG 2024, cap. 5 (Monaco - Movimento Senza Armatura)",
          desc: "La tua velocità aumenta quando non indossi armature e non impugni scudi."
        },
        {
          level: 3,
          name: "Sottoclasse del Monaco",
          pageRef: "MdG 2024, cap. 5 (Monaco - Sottoclasse)",
          desc: "Scegli la tua Tradizione Monastica al 3° livello."
        },
        {
          level: 3,
          name: "Deviare Attacchi",
          pageRef: "MdG 2024, cap. 5 (Monaco - Deviare Attacchi)",
          desc: "Quando vieni colpito da un attacco che include danni contundenti, perforanti o taglienti, puoi usare una Reazione per ridurre i danni e, se li riduci a 0, reindirizzarli."
        },
        {
          level: 5,
          name: "Attacco Extra",
          pageRef: "MdG 2024, cap. 5 (Monaco - Attacco Extra)",
          desc: "Puoi effettuare due attacchi ogni volta che compi l'azione di Attacco durante il tuo turno."
        },
        {
          level: 5,
          name: "Colpo Stordente",
          pageRef: "MdG 2024, cap. 5 (Monaco - Colpo Stordente)",
          desc: "Una volta per turno, quando colpisci una creatura con un attacco da monaco, puoi spendere 1 punto Focalizzazione per costringerla a un TS Costituzione o renderla Stordita fino all'inizio del tuo turno successivo."
        }
      ],
      subclasses: {
        mano_aperta: {
          name: "Via della Mano Aperta",
          pageRef: "MdG 2024, cap. 5 (Via della Mano Aperta)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Tecnica della Mano Aperta",
              pageRef: "MdG 2024, cap. 5 (Mano Aperta - Tecnica)",
              desc: "Ogni volta che colpisci una creatura con Raffica di Colpi puoi costringerla a un TS per buttarla Prona, spingerla fino a 4,5 m o impedirle di compiere Reazioni fino alla fine del suo turno."
            }
          ]
        },
        ombra: {
          name: "Via dell'Ombra",
          pageRef: "MdG 2024, cap. 5 (Via dell'Ombra)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Arti dell'Ombra",
              pageRef: "MdG 2024, cap. 5 (Ombra - Arti dell'Ombra)",
              desc: "Puoi lanciare Oscurità spendendo punti Focalizzazione e muoverti nell'ombra con maggiore furtività."
            }
          ]
        },
        elementi: {
          name: "Via dei Quattro Elementi",
          pageRef: "MdG 2024, cap. 5 (Via dei Quattro Elementi)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Discepolo degli Elementi",
              pageRef: "MdG 2024, cap. 5 (Quattro Elementi - Discepolo)",
              desc: "Ottieni portata e effetti elementali sui tuoi attacchi senz'armi e conosci il trucchetto Folata Elementale."
            }
          ]
        },
        misericordia: {
          name: "Via della Misericordia",
          pageRef: "MdG 2024, cap. 5 (Via della Misericordia)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Mano Guaritrice e Mano Nociva",
              pageRef: "MdG 2024, cap. 5 (Misericordia - Mani)",
              desc: "Puoi curare PF o infliggere danni Necrotici extra spendendo punti Focalizzazione senza richiedere un'azione separata."
            }
          ]
        }
      }
    },

    paladino: {
      name: "Paladino",
      pageRef: "MdG 2024, cap. 5 (Paladino)",
      hitDie: "d10",
      saves: ["wis", "cha"],
      armorProfs: { light: true, medium: true, heavy: true, shields: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Imposizione delle Mani",
          pageRef: "MdG 2024, cap. 5 (Paladino - Imposizione delle Mani)",
          desc: "Possiedi una riserva curativa pari a 5 × livello da Paladino (ricaricata con Riposo Lungo) per curare PF come Azione Bonus o spendere 5 PF della riserva per rimuovere Avvelenato."
        },
        {
          level: 1,
          name: "Incantesimi del Paladino",
          pageRef: "MdG 2024, cap. 5 (Paladino - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Carisma come caratteristica da incantatore."
        },
        {
          level: 1,
          name: "Maestria delle Armi",
          pageRef: "MdG 2024, cap. 5 (Paladino - Maestria delle Armi)",
          desc: "Ottieni la proprietà di Maestria su due armi marziali a tua scelta."
        },
        {
          level: 2,
          name: "Stile di Combattimento",
          pageRef: "MdG 2024, cap. 5 (Paladino - Stile di Combattimento)",
          desc: "Ottieni uno Stile di Combattimento a tua scelta."
        },
        {
          level: 2,
          name: "Punizione Divina",
          pageRef: "MdG 2024, cap. 5 (Paladino - Punizione Divina)",
          desc: "Hai sempre preparato Punizione Divina e puoi lanciarla gratuitamente una volta al giorno oltre che tramite slot incantesimo."
        },
        {
          level: 3,
          name: "Sottoclasse del Paladino",
          pageRef: "MdG 2024, cap. 5 (Paladino - Sottoclasse)",
          desc: "Scegli il tuo Giuramento Sacro al 3° livello."
        },
        {
          level: 3,
          name: "Incanalare Divinità",
          pageRef: "MdG 2024, cap. 5 (Paladino - Incanalare Divinità)",
          desc: "Ottieni usi di Incanalare Divinità (es. Senso Divino) recuperabili con Riposo Breve o Lungo."
        },
        {
          level: 5,
          name: "Attacco Extra",
          pageRef: "MdG 2024, cap. 5 (Paladino - Attacco Extra)",
          desc: "Puoi effettuare due attacchi ogni volta che compi l'azione di Attacco durante il tuo turno."
        },
        {
          level: 5,
          name: "Destriero Fedele",
          pageRef: "MdG 2024, cap. 5 (Paladino - Destriero Fedele)",
          desc: "Hai sempre preparato Destriero Fedele e puoi lanciarlo gratuitamente una volta per Riposo Lungo."
        }
      ],
      subclasses: {
        devozione: {
          name: "Giuramento di Devozione",
          pageRef: "MdG 2024, cap. 5 (Giuramento di Devozione)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Arma Sacra",
              pageRef: "MdG 2024, cap. 5 (Devozione - Arma Sacra)",
              desc: "Tramite Incanalare Divinità infondi un'arma di luce sacra, aggiungendo il modificatore di Carisma ai tiri per colpire e rendendola luminosa."
            }
          ]
        },
        gloria: {
          name: "Giuramento della Gloria",
          pageRef: "MdG 2024, cap. 5 (Giuramento della Gloria)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Colpo Ispiratore",
              pageRef: "MdG 2024, cap. 5 (Gloria - Colpo Ispiratore)",
              desc: "Quando infliggi danni con un attacco con arma puoi conferire PF temporanei a te o a una creatura entro 9 metri."
            }
          ]
        },
        antichi: {
          name: "Giuramento degli Antichi",
          pageRef: "MdG 2024, cap. 5 (Giuramento degli Antichi)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Ira della Natura",
              pageRef: "MdG 2024, cap. 5 (Antichi - Ira della Natura)",
              desc: "Usa Incanalare Divinità per evocare radici spettrali che intralciano e trattengono le creature entro 4,5 metri."
            }
          ]
        },
        vendetta: {
          name: "Giuramento di Vendetta",
          pageRef: "MdG 2024, cap. 5 (Giuramento di Vendetta)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Voto di Ostilità",
              pageRef: "MdG 2024, cap. 5 (Vendetta - Voto di Ostilità)",
              desc: "Come Azione Bonus spendi Incanalare Divinità per ottenere Vantaggio ai tiri per colpire contro una creatura entro 3 metri per 1 minuto."
            }
          ]
        }
      }
    },

    ranger: {
      name: "Ranger",
      pageRef: "MdG 2024, cap. 5 (Ranger)",
      hitDie: "d10",
      saves: ["str", "dex"],
      armorProfs: { light: true, medium: true, shields: true, heavy: false },
      weaponProfs: { simple: true, martial: true },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Incantesimi del Ranger",
          pageRef: "MdG 2024, cap. 5 (Ranger - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Saggezza come caratteristica da incantatore."
        },
        {
          level: 1,
          name: "Nemico Prescelto",
          pageRef: "MdG 2024, cap. 5 (Ranger - Nemico Prescelto)",
          desc: "Hai sempre preparato Marchio del Cacciatore e puoi lanciarlo senza consumare slot incantesimo un numero di volte al giorno legato al livello."
        },
        {
          level: 1,
          name: "Maestria delle Armi",
          pageRef: "MdG 2024, cap. 5 (Ranger - Maestria delle Armi)",
          desc: "Ottieni la proprietà di Maestria su due armi a tua scelta."
        },
        {
          level: 2,
          name: "Stile di Combattimento",
          pageRef: "MdG 2024, cap. 5 (Ranger - Stile di Combattimento)",
          desc: "Ottieni uno Stile di Combattimento a tua scelta."
        },
        {
          level: 2,
          name: "Esploratore Esperto",
          pageRef: "MdG 2024, cap. 5 (Ranger - Esploratore Esperto)",
          desc: "Ottieni Maestria in una tua competenza di abilità e impari due linguaggi aggiuntivi."
        },
        {
          level: 3,
          name: "Sottoclasse del Ranger",
          pageRef: "MdG 2024, cap. 5 (Ranger - Sottoclasse)",
          desc: "Scegli il tuo Archetipo da Ranger al 3° livello."
        },
        {
          level: 5,
          name: "Attacco Extra",
          pageRef: "MdG 2024, cap. 5 (Ranger - Attacco Extra)",
          desc: "Puoi effettuare due attacchi ogni volta che compi l'azione di Attacco durante il tuo turno."
        }
      ],
      subclasses: {
        cacciatore: {
          name: "Cacciatore",
          pageRef: "MdG 2024, cap. 5 (Cacciatore)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Preda del Cacciatore",
              pageRef: "MdG 2024, cap. 5 (Cacciatore - Preda del Cacciatore)",
              desc: "Una volta per turno, quando colpisci una creatura marchiata dal tuo Marchio del Cacciatore, infliggi 1d8 danni extra del tipo dell'arma."
            }
          ]
        },
        signore_bestie: {
          name: "Signore delle Bestie",
          pageRef: "MdG 2024, cap. 5 (Signore delle Bestie)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Compagno Primordiale",
              pageRef: "MdG 2024, cap. 5 (Signore delle Bestie - Compagno Primordiale)",
              desc: "Evoca uno spirito bestiale (Cielo, Terra o Mare) che agisce nel tuo turno e può attaccare o compiere azioni su tuo comando."
            }
          ]
        },
        predatore_oscurita: {
          name: "Predatore dell'Oscurità",
          pageRef: "MdG 2024, cap. 5 (Predatore dell'Oscurità)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Assalto dell'Oscurità e Scurovisione",
              pageRef: "MdG 2024, cap. 5 (Predatore dell'Oscurità - Assalto)",
              desc: "Ottieni o aumenti la Scurovisione di 18 metri e, nel primo turno di ogni combattimento, puoi effettuare un attacco aggiuntivo con danni extra."
            }
          ]
        }
      }
    },

    stregone: {
      name: "Stregone",
      pageRef: "MdG 2024, cap. 5 (Stregone)",
      hitDie: "d6",
      saves: ["con", "cha"],
      armorProfs: { light: false, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: false, martial: false },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Incantesimi dello Stregone",
          pageRef: "MdG 2024, cap. 5 (Stregone - Incantesimi)",
          desc: "Prepari e lanci incantesimi usando Carisma come caratteristica da incantatore."
        },
        {
          level: 1,
          name: "Magia Innata",
          pageRef: "MdG 2024, cap. 5 (Stregone - Magia Innata)",
          desc: "Come Azione Bonus puoi risvegliare la tua magia innata per 1 minuto, ottenendo Vantaggio ai tiri per colpire con incantesimi da Stregone e +1 alla CD dei tuoi incantesimi."
        },
        {
          level: 2,
          name: "Fonte di Magia",
          pageRef: "MdG 2024, cap. 5 (Stregone - Fonte di Magia)",
          desc: "Ottieni Punti Stregoneria pari al livello da Stregone per creare slot incantesimo o convertire slot in punti e alimentare la Metamagia."
        },
        {
          level: 2,
          name: "Metamagia",
          pageRef: "MdG 2024, cap. 5 (Stregone - Metamagia)",
          desc: "Ottieni due opzioni di Metamagia per alterare il lancio dei tuoi incantesimi (es. lanciare come Azione Bonus, estendere gittata o proteggere bersagli)."
        },
        {
          level: 3,
          name: "Sottoclasse dello Stregone",
          pageRef: "MdG 2024, cap. 5 (Stregone - Sottoclasse)",
          desc: "Scegli la tua Stirpe Stregonesca al 3° livello."
        },
        {
          level: 5,
          name: "Incarico Magico",
          pageRef: "MdG 2024, cap. 5 (Stregone - Incarico Magico)",
          desc: "Quando completi un Riposo Breve puoi recuperare Punti Stregoneria fino a metà del livello da Stregone (1 volta per Riposo Lungo)."
        }
      ],
      subclasses: {
        draconica: {
          name: "Stirpe Draconica",
          pageRef: "MdG 2024, cap. 5 (Stirpe Draconica)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Resilienza Draconica",
              pageRef: "MdG 2024, cap. 5 (Draconica - Resilienza Draconica)",
              desc: "Senza armatura la tua CA base è 10 + mod. Destrezza + mod. Carisma, e i tuoi PF massimi aumentano di 1 per ogni livello da Stregone."
            }
          ]
        },
        magia_selvaggia: {
          name: "Magia Selvaggia",
          pageRef: "MdG 2024, cap. 5 (Magia Selvaggia)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Magia Selvaggia e Tides of Chaos",
              pageRef: "MdG 2024, cap. 5 (Magia Selvaggia - Tides)",
              desc: "Puoi ottenere Vantaggio a un d20 tramite Tides of Chaos e scatenare effetti imprevedibili della Tabella della Magia Selvaggia."
            }
          ]
        },
        aberrazione: {
          name: "Stregoneria Aberrante",
          pageRef: "MdG 2024, cap. 5 (Stregoneria Aberrante)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Parola Telepatica",
              pageRef: "MdG 2024, cap. 5 (Aberrante - Parola Telepatica)",
              desc: "Puoi comunicare telepaticamente con una creatura entro 9 metri e ottieni incantesimi psionici aggiuntivi."
            }
          ]
        },
        ombra: {
          name: "Magia dell'Ombra",
          pageRef: "MdG 2024, cap. 5 (Magia dell'Ombra)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Occhi dell'Oscurità",
              pageRef: "MdG 2024, cap. 5 (Ombra - Occhi dell'Oscurità)",
              desc: "Ottieni Scurovisione fino a 36 metri e puoi vedere attraverso l'area di Oscurità creata dai tuoi incantesimi."
            }
          ]
        }
      }
    },

    warlock: {
      name: "Warlock",
      pageRef: "MdG 2024, cap. 5 (Warlock)",
      hitDie: "d8",
      saves: ["wis", "cha"],
      armorProfs: { light: true, medium: false, shields: false, heavy: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: [],
      extraLanguages: [],
      features: [
        {
          level: 1,
          name: "Suppliche Occulte",
          pageRef: "MdG 2024, cap. 5 (Warlock - Suppliche Occulte)",
          desc: "Ottieni Suppliche Occulte che conferiscono poteri passivi o attivi (come Patto della Lama, Patto del Tomo o Patto del Famiglio) e puoi sostituirne una a ogni passaggio di livello."
        },
        {
          level: 1,
          name: "Magia del Patto",
          pageRef: "MdG 2024, cap. 5 (Warlock - Magia del Patto)",
          desc: "Prepari e lanci incantesimi usando Carisma; i tuoi slot incantesimo sono sempre del massimo livello disponibile per la tua Magia del Patto e si ricaricano a ogni Riposo Breve o Lungo."
        },
        {
          level: 2,
          name: "Recupero Magico",
          pageRef: "MdG 2024, cap. 5 (Warlock - Recupero Magico)",
          desc: "Al termine di un Riposo Breve puoi recuperare uno slot di Magia del Patto esaurito (1 volta per Riposo Lungo)."
        },
        {
          level: 3,
          name: "Sottoclasse del Warlock",
          pageRef: "MdG 2024, cap. 5 (Warlock - Sottoclasse)",
          desc: "Scegli il tuo Patrono Ultraterreno al 3° livello."
        }
      ],
      subclasses: {
        immondo: {
          name: "L'Immondo",
          pageRef: "MdG 2024, cap. 5 (Patrono: L'Immondo)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Benedizione del Signore Oscuro",
              pageRef: "MdG 2024, cap. 5 (Immondo - Benedizione)",
              desc: "Quando riduci una creatura ostile a 0 Punti Ferita, ottieni Punti Ferita temporanei pari al modificatore di Carisma + livello da Warlock."
            }
          ]
        },
        grande_antico: {
          name: "Il Grande Antico",
          pageRef: "MdG 2024, cap. 5 (Patrono: Il Grande Antico)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Mente Risvegliata",
              pageRef: "MdG 2024, cap. 5 (Grande Antico - Mente Risvegliata)",
              desc: "Puoi stabilire un legame telepatico bidirezionale con una creatura entro 9 metri e lanciare incantesimi di Ammaliamento o Illusione senza componenti verbali/somatiche dove previsto."
            }
          ]
        },
        archfey: {
          name: "L'Archfey",
          pageRef: "MdG 2024, cap. 5 (Patrono: L'Archfey)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Passi Fatati",
              pageRef: "MdG 2024, cap. 5 (Archfey - Passi Fatati)",
              desc: "Puoi lanciare Passo Velato senza slot incantesimo un numero di volte legato al Bonus di Competenza e aggiungere un effetto extra (Vantaggio, Disimpegno o PF temporanei)."
            }
          ]
        },
        celestiale: {
          name: "Il Celestiale",
          pageRef: "MdG 2024, cap. 5 (Patrono: Il Celestiale)",
          level: 3,
          features: [
            {
              level: 3,
              name: "Luce Guaritrice",
              pageRef: "MdG 2024, cap. 5 (Celestiale - Luce Guaritrice)",
              desc: "Ottieni una riserva di dadi d6 per curare PF a una creatura visibile entro 18 metri come Azione Bonus."
            }
          ]
        }
      }
    }
  },

  /* ========================================================================
     BACKGROUND (aggiungere nuovi background sempre in fondo a questo oggetto)
     ======================================================================== */
  backgrounds: {
    accolito: {
      name: "Accolito",
      pageRef: "MdG 2024, cap. 4 (Background: Accolito)",
      featKey: "iniziato_magia",
      skills: ["insight", "religion"],
      tool: "Strumenti da calligrafo",
      abilityOptions: ["int", "wis", "cha"],
      equipment: "Libro delle preghiere, incensiere, 10 bastoncini d'incenso, paramenti, 8 mo"
    },
    artigiano: {
      name: "Artigiano",
      pageRef: "MdG 2024, cap. 4 (Background: Artigiano)",
      featKey: "artigiano",
      skills: ["investigation", "persuasion"],
      tool: "Strumenti da artigiano a scelta",
      abilityOptions: ["str", "dex", "int"],
      equipment: "Strumenti da artigiano, lettera di presentazione, abiti da viaggio, 32 mo"
    },
    ciarlatano: {
      name: "Ciarlatano",
      pageRef: "MdG 2024, cap. 4 (Background: Ciarlatano)",
      featKey: "allerta",
      skills: ["deception", "sleight_of_hand"],
      tool: "Strumenti da falsario",
      abilityOptions: ["dex", "con", "cha"],
      equipment: "Strumenti da falsario, abiti raffinati, 19 mo"
    },
    criminale: {
      name: "Criminale",
      pageRef: "MdG 2024, cap. 4 (Background: Criminale)",
      featKey: "allerta",
      skills: ["sleight_of_hand", "stealth"],
      tool: "Strumenti da ladro",
      abilityOptions: ["dex", "con", "int"],
      equipment: "2 pugnali, strumenti da ladro, piede di porco, abiti scuri con cappuccio, 16 mo"
    },
    eremita: {
      name: "Eremita",
      pageRef: "MdG 2024, cap. 4 (Background: Eremita)",
      featKey: "guaritore",
      skills: ["medicine", "religion"],
      tool: "Strumenti da erborista",
      abilityOptions: ["con", "wis", "cha"],
      equipment: "Strumenti da erborista, pergamena filosofica, giaciglio, olio, 26 mo"
    },
    fattore: {
      name: "Fattore",
      pageRef: "MdG 2024, cap. 4 (Background: Fattore)",
      featKey: "tenace",
      skills: ["animal_handling", "nature"],
      tool: "Strumenti da carpentiere",
      abilityOptions: ["str", "con", "wis"],
      equipment: "Strumenti da carpentiere, pala, pentola di ferro, abiti comuni, 30 mo"
    },
    forestiero: {
      name: "Forestiero",
      pageRef: "MdG 2024, cap. 4 (Background: Forestiero)",
      featKey: "selvaggio_attaccante",
      skills: ["athletics", "survival"],
      tool: "1 Strumento musicale a scelta",
      abilityOptions: ["str", "dex", "con"],
      equipment: "Bastone ferrato, trappola da caccia, trofeo animale, abiti da viaggio, 16 mo"
    },
    guida: {
      name: "Guida",
      pageRef: "MdG 2024, cap. 4 (Background: Guida)",
      featKey: "iniziato_magia",
      skills: ["stealth", "survival"],
      tool: "Strumenti da cartografo",
      abilityOptions: ["dex", "con", "wis"],
      equipment: "Strumenti da cartografo, tenda, abiti da viaggio, 3 mo"
    },
    intrattenitore: {
      name: "Intrattenitore",
      pageRef: "MdG 2024, cap. 4 (Background: Intrattenitore)",
      featKey: "musicista",
      skills: ["acrobatics", "performance"],
      tool: "1 Strumento musicale a scelta",
      abilityOptions: ["str", "dex", "cha"],
      equipment: "Strumento musicale, 2 costumi, specchio, abiti da viaggio, 21 mo"
    },
    marinaio: {
      name: "Marinaio",
      pageRef: "MdG 2024, cap. 4 (Background: Marinaio)",
      featKey: "lottatore_taverna",
      skills: ["acrobatics", "perception"],
      tool: "Strumenti da navigatore",
      abilityOptions: ["str", "dex", "wis"],
      equipment: "Strumenti da navigatore, corda di canapa, pugnale, 20 mo"
    },
    mercante: {
      name: "Mercante",
      pageRef: "MdG 2024, cap. 4 (Background: Mercante)",
      featKey: "fortunato",
      skills: ["animal_handling", "persuasion"],
      tool: "Strumenti da navigatore",
      abilityOptions: ["con", "int", "cha"],
      equipment: "Strumenti da navigatore, borsa, abiti raffinati, 22 mo"
    },
    nobile: {
      name: "Nobile",
      pageRef: "MdG 2024, cap. 4 (Background: Nobile)",
      featKey: "abile",
      skills: ["history", "persuasion"],
      tool: "1 Set di gioco a scelta",
      abilityOptions: ["str", "int", "cha"],
      equipment: "Set di gioco, abiti raffinati, profumo, 29 mo"
    },
    sapiente: {
      name: "Sapiente",
      pageRef: "MdG 2024, cap. 4 (Background: Sapiente)",
      featKey: "iniziato_magia",
      skills: ["arcana", "history"],
      tool: "Strumenti da calligrafo",
      abilityOptions: ["con", "int", "wis"],
      equipment: "Strumenti da calligrafo, libro accademico, pergamena, abiti comuni, 8 mo"
    },
    scriba: {
      name: "Scriba",
      pageRef: "MdG 2024, cap. 4 (Background: Scriba)",
      featKey: "abile",
      skills: ["investigation", "perception"],
      tool: "Strumenti da calligrafo",
      abilityOptions: ["dex", "int", "wis"],
      equipment: "Strumenti da calligrafo, abiti raffinati, lampada, 23 mo"
    },
    soldato: {
      name: "Soldato",
      pageRef: "MdG 2024, cap. 4 (Background: Soldato)",
      featKey: "selvaggio_attaccante",
      skills: ["athletics", "intimidation"],
      tool: "1 Set di gioco a scelta",
      abilityOptions: ["str", "dex", "con"],
      equipment: "Set di gioco, faretra, 20 frecce, mantello, abiti comuni, 14 mo"
    },
    monello: {
      name: "Monello",
      pageRef: "MdG 2024, cap. 4 (Background: Monello)",
      featKey: "allerta",
      skills: ["sleight_of_hand", "stealth"],
      tool: "Strumenti da ladro",
      abilityOptions: ["dex", "wis", "cha"],
      equipment: "Strumenti da ladro, 2 pugnali, gatto giocattolo, zaino, 30 mo"
    }
  },

  /* ========================================================================
     TALENTI (aggiungere nuovi talenti sempre in fondo a questo oggetto)
     ======================================================================== */
  feats: {
    allerta: {
      name: "Allerta",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Allerta)",
      category: "Origine",
      desc: "Aggiungi il tuo Bonus di Competenza ai tiri di Iniziativa. Inoltre, subito dopo aver tirato l'Iniziativa, puoi scambiare il tuo posto di iniziativa con un alleato consenziente che non abbia ancora agito."
    },
    iniziato_magia: {
      name: "Iniziato alla Magia",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Iniziato alla Magia)",
      category: "Origine",
      desc: "Apprendi due trucchetti e un incantesimo di 1° livello da una lista a scelta (Chierico, Druido o Mago), potendo lanciare l'incantesimo di 1° livello gratuitamente una volta per Riposo Lungo (o con slot dedicati)."
    },
    artigiano: {
      name: "Artigiano",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Artigiano)",
      category: "Origine",
      desc: "Ottieni competenza in tre strumenti da artigiano a tua scelta e puoi fabbricare oggetti non magici in modo più rapido ed efficiente durante il tempo libero."
    },
    musicista: {
      name: "Musicista",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Musicista)",
      category: "Origine",
      desc: "Ottieni competenza in tre strumenti musicali a tua scelta e, al termine di un Riposo Breve o Lungo, puoi suonare per conferire Ispirazione Eroica agli alleati."
    },
    guaritore: {
      name: "Guaritore",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Guaritore)",
      category: "Origine",
      desc: "Quando usi un kit da guaritore per curare una creatura puoi farle spendere Dadi Vita per recuperare PF, e puoi far ripetere qualsiasi dado di cura (anche da incantesimi) che mostri un 1 o un 2."
    },
    lottatore_taverna: {
      name: "Lottatore da Taverna",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Lottatore da Taverna)",
      category: "Origine",
      desc: "I tuoi colpi senz'armi infliggono danni contundenti pari a 1d4 + modificatore di Forza, hai Vantaggio per mantenere una creatura in Lotta e puoi spingere un bersaglio colpito come parte dell'attacco."
    },
    selvaggio_attaccante: {
      name: "Selvaggio Attaccante",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Selvaggio Attaccante)",
      category: "Origine",
      desc: "Una volta per turno, quando colpisci un bersaglio con un'arma, puoi tirare i dadi del danno dell'arma due volte e scegliere il risultato che preferisci."
    },
    abile: {
      name: "Abile",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Abile)",
      category: "Origine",
      desc: "Ottieni competenza in tre competenze a tua scelta tra abilità e strumenti (puoi anche prendere Maestria su una competenza già posseduta secondo le regole del talento)."
    },
    fortunato: {
      name: "Fortunato",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Fortunato)",
      category: "Origine",
      desc: "Ottieni un numero di Punti Fortuna pari al Bonus di Competenza (recuperati a Riposo Lungo) per ottenere Vantaggio ai tuoi tiri di d20 o imporre Svantaggio ai tiri per colpire contro di te."
    },
    tenace: {
      name: "Tenace",
      pageRef: "MdG 2024, cap. 5 (Talenti di Origine - Tenace)",
      category: "Origine",
      desc: "I tuoi Punti Ferita massimi aumentano di 2 e aumentano di 2 ulteriori a ogni livello ottenuto; inoltre puoi spendere un Dado Vita come Azione Bonus per recuperare PF."
    },
    difesa: {
      name: "Difesa",
      pageRef: "MdG 2024, cap. 5 (Stili di Combattimento - Difesa)",
      category: "Stile di Combattimento",
      desc: "Finché indossi un'armatura leggera, media o pesante, ottieni un bonus di +1 alla Classe Armatura."
    },
    duello: {
      name: "Duello",
      pageRef: "MdG 2024, cap. 5 (Stili di Combattimento - Duello)",
      category: "Stile di Combattimento",
      desc: "Quando impugni un'arma da mischia in una mano e non impugni altre armi, ottieni un bonus di +2 ai tiri per i danni con quell'arma."
    },
    tiro_preciso: {
      name: "Tiro Preciso",
      pageRef: "MdG 2024, cap. 5 (Stili di Combattimento - Tiro Preciso)",
      category: "Stile di Combattimento",
      desc: "Ottieni un bonus di +2 ai tiri per colpire che effettui con armi a distanza."
    },
    combattimento_con_due_armi: {
      name: "Combattimento con Due Armi",
      pageRef: "MdG 2024, cap. 5 (Stili di Combattimento - Due Armi)",
      category: "Stile di Combattimento",
      desc: "Quando effettui l'attacco extra derivante dall'uso di un'arma Leggera, puoi aggiungere il modificatore di caratteristica ai danni (se non è già aggiunto e non è negativo)."
    },
    maestro_delle_armi_pesanti: {
      name: "Maestro delle Armi Pesanti",
      pageRef: "MdG 2024, cap. 5 (Talenti Generali - Armi Pesanti)",
      category: "Generale",
      desc: "Aumenta Forza di 1 (fino a 20). Quando colpisci con un'arma dotata della proprietà Pesante, aggiungi il Bonus di Competenza ai danni; inoltre puoi compiere un attacco con arma come Azione Bonus dopo un colpo critico o dopo aver ridotto una creatura a 0 PF."
    },
    incantatore_guerriero: {
      name: "Incantatore Guerriero",
      pageRef: "MdG 2024, cap. 5 (Talenti Generali - Incantatore Guerriero)",
      category: "Generale",
      desc: "Aumenta Forza, Destrezza o Saggezza di 1 (fino a 20). Ottieni Vantaggio ai tiri salvezza su Costituzione per mantenere la Concentrazione e puoi lanciare incantesimi con componente somatica anche a mani impegnate da armi/scudo."
    }
  },

  /* ========================================================================
     EQUIPAGGIAMENTO (aggiungere nuovi elementi sempre in fondo a weapons/armor/items)
     ======================================================================== */
  equipment: {
    weapons: {
      dagger: {
        name: "Pugnale",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Pugnale)",
        ability: "dex",
        damage: "1d4",
        dmgType: "perforanti",
        properties: ["Accurata", "Leggera", "Lancio (6/18 m)"]
      },
      shortsword: {
        name: "Spada corta",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Spada corta)",
        ability: "dex",
        damage: "1d6",
        dmgType: "perforanti",
        properties: ["Accurata", "Leggera"]
      },
      rapier: {
        name: "Stocco",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Stocco)",
        ability: "dex",
        damage: "1d8",
        dmgType: "perforanti",
        properties: ["Accurata"]
      },
      longsword: {
        name: "Spada lunga",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Spada lunga)",
        ability: "str",
        damage: "1d8",
        dmgType: "taglienti",
        properties: ["Versatile (1d10)"]
      },
      greatsword: {
        name: "Spadone",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Spadone)",
        ability: "str",
        damage: "2d6",
        dmgType: "taglienti",
        properties: ["Pesante", "A due mani"]
      },
      greataxe: {
        name: "Ascia bipenne",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Ascia bipenne)",
        ability: "str",
        damage: "1d12",
        dmgType: "taglienti",
        properties: ["Pesante", "A due mani"]
      },
      handaxe: {
        name: "Ascia a mano",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Ascia a mano)",
        ability: "str",
        damage: "1d6",
        dmgType: "taglienti",
        properties: ["Leggera", "Lancio (6/18 m)"]
      },
      mace: {
        name: "Mazza",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Mazza)",
        ability: "str",
        damage: "1d6",
        dmgType: "contundenti",
        properties: []
      },
      quarterstaff: {
        name: "Bastone ferrato",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Bastone ferrato)",
        ability: "str",
        damage: "1d6",
        dmgType: "contundenti",
        properties: ["Versatile (1d8)"]
      },
      shortbow: {
        name: "Arco corto",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Arco corto)",
        ability: "dex",
        damage: "1d6",
        dmgType: "perforanti",
        properties: ["Munizioni (24/96 m)", "A due mani"]
      },
      longbow: {
        name: "Arco lungo",
        pageRef: "MdG 2024, cap. 6 (Armi Marziali - Arco lungo)",
        ability: "dex",
        damage: "1d8",
        dmgType: "perforanti",
        properties: ["Munizioni (45/180 m)", "Pesante", "A due mani"]
      },
      light_crossbow: {
        name: "Balestra leggera",
        pageRef: "MdG 2024, cap. 6 (Armi Semplici - Balestra leggera)",
        ability: "dex",
        damage: "1d8",
        dmgType: "perforanti",
        properties: ["Munizioni (24/96 m)", "Caricamento", "A due mani"]
      }
    },

    armor: {
      padded: {
        name: "Imbottita",
        pageRef: "MdG 2024, cap. 6 (Armature Leggere - Imbottita)",
        cat: "armor",
        kind: "light",
        baseAC: 11,
        dexCap: null,
        weight: 4,
        note: "Svantaggio Furtività"
      },
      leather: {
        name: "Cuoio",
        pageRef: "MdG 2024, cap. 6 (Armature Leggere - Cuoio)",
        cat: "armor",
        kind: "light",
        baseAC: 11,
        dexCap: null,
        weight: 5,
        note: ""
      },
      studded_leather: {
        name: "Cuoio borchiato",
        pageRef: "MdG 2024, cap. 6 (Armature Leggere - Cuoio borchiato)",
        cat: "armor",
        kind: "light",
        baseAC: 12,
        dexCap: null,
        weight: 6.5,
        note: ""
      },
      hide: {
        name: "Pelle",
        pageRef: "MdG 2024, cap. 6 (Armature Medie - Pelle)",
        cat: "armor",
        kind: "medium",
        baseAC: 12,
        dexCap: 2,
        weight: 6,
        note: ""
      },
      chain_shirt: {
        name: "Cotta di maglia",
        pageRef: "MdG 2024, cap. 6 (Armature Medie - Cotta di maglia)",
        cat: "armor",
        kind: "medium",
        baseAC: 13,
        dexCap: 2,
        weight: 10,
        note: ""
      },
      scale_mail: {
        name: "Corazza a scaglie",
        pageRef: "MdG 2024, cap. 6 (Armature Medie - Corazza a scaglie)",
        cat: "armor",
        kind: "medium",
        baseAC: 14,
        dexCap: 2,
        weight: 22.5,
        note: "Svantaggio Furtività"
      },
      breastplate: {
        name: "Corazza di piastre",
        pageRef: "MdG 2024, cap. 6 (Armature Medie - Corazza di piastre)",
        cat: "armor",
        kind: "medium",
        baseAC: 14,
        dexCap: 2,
        weight: 10,
        note: ""
      },
      half_plate: {
        name: "Mezza armatura",
        pageRef: "MdG 2024, cap. 6 (Armature Medie - Mezza armatura)",
        cat: "armor",
        kind: "medium",
        baseAC: 15,
        dexCap: 2,
        weight: 20,
        note: "Svantaggio Furtività"
      },
      ring_mail: {
        name: "Armatura ad anelli",
        pageRef: "MdG 2024, cap. 6 (Armature Pesanti - Armatura ad anelli)",
        cat: "armor",
        kind: "heavy",
        baseAC: 14,
        dexCap: 0,
        weight: 20,
        note: "Svantaggio Furtività"
      },
      chain_mail: {
        name: "Cotta di maglia pesante",
        pageRef: "MdG 2024, cap. 6 (Armature Pesanti - Cotta di maglia pesante)",
        cat: "armor",
        kind: "heavy",
        baseAC: 16,
        dexCap: 0,
        weight: 27.5,
        note: "Forza 13, Svantaggio Furtività"
      },
      splint: {
        name: "Armatura a bande",
        pageRef: "MdG 2024, cap. 6 (Armature Pesanti - Armatura a bande)",
        cat: "armor",
        kind: "heavy",
        baseAC: 17,
        dexCap: 0,
        weight: 30,
        note: "Forza 15, Svantaggio Furtività"
      },
      plate: {
        name: "Armatura a piastre",
        pageRef: "MdG 2024, cap. 6 (Armature Pesanti - Armatura a piastre)",
        cat: "armor",
        kind: "heavy",
        baseAC: 18,
        dexCap: 0,
        weight: 32.5,
        note: "Forza 15, Svantaggio Furtività"
      },
      shield: {
        name: "Scudo",
        pageRef: "MdG 2024, cap. 6 (Scudi - Scudo)",
        cat: "shield",
        kind: "shield",
        acBonus: 2,
        weight: 3,
        note: "+2 CA"
      }
    },

    items: [
      {
        name: "Zaino",
        pageRef: "MdG 2024, cap. 6 (Equipaggiamento - Zaino)",
        weight: 2.5,
        desc: "Contiene fino a 15 kg di oggetti distribuiti al suo interno."
      },
      {
        name: "Razioni (1 giorno)",
        pageRef: "MdG 2024, cap. 6 (Equipaggiamento - Razioni)",
        weight: 1,
        desc: "Viveri secchi e pronti al consumo per sostenere una creatura per una giornata."
      },
      {
        name: "Corda di canapa (15 m)",
        pageRef: "MdG 2024, cap. 6 (Equipaggiamento - Corda di canapa)",
        weight: 5,
        desc: "Corda resistente (2 PF, CA 11) utile per arrampicate, calate e legature."
      },
      {
        name: "Torcia",
        pageRef: "MdG 2024, cap. 6 (Equipaggiamento - Torcia)",
        weight: 0.5,
        desc: "Brucia per 1 ora emettendo luce viva in un raggio di 12 metri e luce fioca per altri 12 metri; può anche infliggere 1 danno da Fuoco se usata per colpire."
      },
      {
        name: "Kit da guaritore",
        pageRef: "MdG 2024, cap. 6 (Equipaggiamento - Kit da guaritore)",
        weight: 1.5,
        desc: "Dispone di 10 utilizzi per stabilizzare automaticamente una creatura a 0 PF senza richiedere una prova di Medicina."
      },
      {
        name: "Strumenti da ladro",
        pageRef: "MdG 2024, cap. 6 (Strumenti - Strumenti da ladro)",
        weight: 0.5,
        desc: "Include grimaldelli, lime sottili, specchietto e strumenti per forzare serrature e disinnescare trappole."
      },
      {
        name: "Pozione di guarigione",
        pageRef: "MdG 2024, cap. 6 (Oggetti Magici / Consumabili - Pozione di guarigione)",
        weight: 0.25,
        desc: "Beve o somministra la pozione (Azione Bonus secondo le regole 2024 o Azione) per recuperare 2d4 + 2 Punti Ferita."
      }
    ]
  },

  /* ========================================================================
     INCANTESIMI (aggiungere nuovi incantesimi sempre in fondo a questo array)
     ======================================================================== */
  spells: [
    {
      name: "Dardo Incantato",
      pageRef: "MdG 2024, cap. 7 (Dardo Incantato)",
      level: 1,
      school: "Invocazione",
      classes: ["mago", "stregone"],
      desc: "Crei tre dardi luminosi di forza magica che colpiscono automaticamente bersagli visibili entro 36 metri; ogni dardo infligge 1d4 + 1 danni da Forza (aumentano con slot di livello superiore)."
    },
    {
      name: "Scudo",
      pageRef: "MdG 2024, cap. 7 (Scudo)",
      level: 1,
      school: "Abiurazione",
      classes: ["mago", "stregone"],
      desc: "Come Reazione quando vieni colpito o bersagliato da Dardo Incantato, ottieni +5 alla CA fino all'inizio del tuo prossimo turno (incluso contro l'attacco scatenante) e neghi i danni di Dardo Incantato."
    },
    {
      name: "Cura Ferite",
      pageRef: "MdG 2024, cap. 7 (Cura Ferite)",
      level: 1,
      school: "Abiurazione",
      classes: ["bardo", "chierico", "druido", "paladino", "ranger"],
      desc: "Tocchi una creatura e le ripristini Punti Ferita pari a 2d8 + modificatore della caratteristica da incantatore (scala per ogni livello di slot superiore)."
    },
    {
      name: "Parola Guaritrice",
      pageRef: "MdG 2024, cap. 7 (Parola Guaritrice)",
      level: 1,
      school: "Abiurazione",
      classes: ["bardo", "chierico", "druido"],
      desc: "Come Azione Bonus scegli una creatura visibile entro 18 metri e le ripristini 2d4 + modificatore della caratteristica da incantatore in Punti Ferita (scala per ogni livello di slot superiore)."
    },
    {
      name: "Benedizione",
      pageRef: "MdG 2024, cap. 7 (Benedizione)",
      level: 1,
      school: "Ammaliamento",
      classes: ["chierico", "paladino"],
      desc: "Fino a tre creature a tua scelta entro 9 metri (Concentrazione, 1 minuto) aggiungono 1d4 a ogni tiro per colpire e tiro salvezza che effettuano."
    },
    {
      name: "Marchio del Cacciatore",
      pageRef: "MdG 2024, cap. 7 (Marchio del Cacciatore)",
      level: 1,
      school: "Divinazione",
      classes: ["ranger"],
      desc: "Come Azione Bonus marchi una creatura entro 27 metri (Concentrazione): infliggi 1d6 danni extra da Forza ogni volta che la colpisci con un attacco e hai Vantaggio alle prove di Percezione e Sopravvivenza per trovarla."
    },
    {
      name: "Raggio di Fuoco",
      pageRef: "MdG 2024, cap. 7 (Raggio di Fuoco)",
      level: 0,
      school: "Invocazione",
      classes: ["mago", "stregone"],
      desc: "Effettui un tiro per colpire con incantesimo a distanza (36 m): se colpisce infligge 1d10 danni da Fuoco (2d10 al 5°, 3d10 all'11°, 4d10 al 17°) e può incendiare oggetti infiammabili non indossati."
    },
    {
      name: "Prestidigitazione",
      pageRef: "MdG 2024, cap. 7 (Prestidigitazione)",
      level: 0,
      school: "Trasmutazione",
      classes: ["bardo", "mago", "stregone", "warlock"],
      desc: "Trucchetto utilitario (3 m) per creare effetti magici minori come scintille, suoni, pulizia/insudiciamento, riscaldamento/raffreddamento o piccoli simboli temporanei."
    },
    {
      name: "Fiamma Sacra",
      pageRef: "MdG 2024, cap. 7 (Fiamma Sacra)",
      level: 0,
      school: "Invocazione",
      classes: ["chierico"],
      desc: "Una creatura visibile entro 18 metri effettua un TS Destrezza (ignorando copertura): se lo fallisce subisce 1d8 danni Radianti (scala ai livelli 5, 11 e 17)."
    },
    {
      name: "Palla di Fuoco",
      pageRef: "MdG 2024, cap. 7 (Palla di Fuoco)",
      level: 3,
      school: "Invocazione",
      classes: ["mago", "stregone"],
      desc: "Un lampo di fuoco esplode in una sfera di 6 metri di raggio fino a 45 metri: le creature nell'area effettuano un TS Destrezza, subendo 8d6 danni da Fuoco se falliscono o la metà se riescono (scala con slot superiori)."
    }
  ]
};
