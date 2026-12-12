// =========================================================================
// COMPENDIO MODULARE UFFICIALE D&D 5.5E (MANUALE DEL GIOCATORE 2024 - PHB)
// Organizzato per branche indipendenti: species, classes, backgrounds,
// feats, equipment, spells
// =========================================================================

window.DND_COMPENDIUM_2024 = {
  version: '2024.2.0',

  // -----------------------------------------------------------------------
  // BRANCA 1: TUTTE LE 10 SPECIE (PHB 2024, Cap. 4, Pag. 184-197)
  // -----------------------------------------------------------------------
  species: {
    umano: {
      name: { it: 'Umano', en: 'Human' },
      size: 'Media o Piccola (a scelta)',
      speed: '9 m',
      vision: 'Normale',
      languages: 'Comune + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 197',
      traitsList: [
        {
          name: 'Intraprendente (Resourceful)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 197',
          desc: 'Ottieni Ispirazione Eroica ogni volta che termini un Riposo Lungo.'
        },
        {
          name: 'Abile (Skillful)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 197',
          desc: 'Ottieni competenza in una abilità a tua scelta.'
        },
        {
          name: 'Versatile (Versatile)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 197',
          desc: 'Ottieni un Talento di Origine (Origin Feat) a tua scelta (Abile è consigliato).'
        }
      ]
    },
    elfo: {
      name: { it: 'Elfo', en: 'Elf' },
      size: 'Media',
      speed: '9 m',
      vision: 'Scurovisione 18 m',
      languages: 'Comune, Elfico + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
      traitsList: [
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
          desc: 'Hai Scurovisione con raggio di 18 metri. Entro questo raggio puoi vedere nella luce fioca come se fosse luce intensa e nell\'oscurità come se fosse luce fioca (discernendo solo tonalità di grigio nell\'oscurità).'
        },
        {
          name: 'Discendenza Fatata (Fey Ancestry)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
          desc: 'Hai Vantaggio ai Tiri Salvezza che effettui per evitare o porre fine alla condizione Affascinato.'
        },
        {
          name: 'Lignaggio Elfico (Elven Lineage)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
          desc: 'Appartieni a un lignaggio che ti conferisce capacità soprannaturali. Scegli un lignaggio tra Drow, Elfo Alto o Elfo dei Boschi:\n• Drow: Scurovisione aumenta a 36 m. Impari il trucchetto Luci Danzanti. Al 3° livello impari Luminescenza; al 5° livello impari Oscurità.\n• Elfo Alto: Impari il trucchetto Prestidigitazione (puoi sostituirlo dopo un Riposo Lungo con un altro trucchetto da Mago). Al 3° livello impari Individuazione del Magico; al 5° livello impari Passo Velato.\n• Elfo dei Boschi: La tua Velocità aumenta a 10,5 metri. Impari il trucchetto Artificio Druidico. Al 3° livello impari Passo Veloce; al 5° livello impari Passare senza Tracce.\n\nPuoi lanciare ciascuno degli incantesimi di 1° e 2° livello del tuo lignaggio una volta senza spendere uno slot incantesimo per Riposo Lungo, scegliendo Intelligenza, Saggezza o Carisma come caratteristica da incantatore.'
        },
        {
          name: 'Sensi Acuti (Keen Senses)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
          desc: 'Ottieni competenza nell\'abilità Intuizione, Percezione o Sopravvivenza.'
        },
        {
          name: 'Trance',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 189',
          desc: 'Non hai bisogno di dormire e la magia non può farti addormentare. Puoi terminare un Riposo Lungo in 4 ore se trascorri quelle ore in una meditazione simile alla trance, durante la quale mantieni la coscienza.'
        }
      ]
    },
    nano: {
      name: { it: 'Nano', en: 'Dwarf' },
      size: 'Media',
      speed: '9 m',
      vision: 'Scurovisione 36 m',
      languages: 'Comune, Nanico + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 188',
      traitsList: [
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 188',
          desc: 'Hai Scurovisione con raggio di 36 metri.'
        },
        {
          name: 'Resilienza Nanica (Dwarven Resilience)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 188',
          desc: 'Hai Resistenza ai danni da veleno. Hai inoltre Vantaggio ai Tiri Salvezza che effettui per evitare o porre fine alla condizione Avvelenato.'
        },
        {
          name: 'Tempra Nanica (Dwarven Toughness)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 188',
          desc: 'Il tuo massimo dei Punti Ferita aumenta di 1, e aumenta di ulteriori 1 ogni volta che ottieni un livello.'
        },
        {
          name: 'Percezione Tellurica (Stonecunning)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 188',
          desc: 'Come Azione Bonus, ottieni Percezione Tellurica con raggio di 18 metri per 10 minuti. Devi trovarti su una superficie di pietra o toccare una superficie di pietra per usare questa Percezione Tellurica. La pietra può essere naturale o lavorata. Puoi usare questo tratto un numero di volte pari al tuo Bonus di Competenza e recuperi tutti gli usi spesi quando termini un Riposo Lungo.'
        }
      ]
    },
    halfling: {
      name: { it: 'Halfling', en: 'Halfling' },
      size: 'Piccola',
      speed: '9 m',
      vision: 'Normale',
      languages: 'Comune, Halfling + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 193',
      traitsList: [
        {
          name: 'Coraggioso (Brave)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 193',
          desc: 'Hai Vantaggio ai Tiri Salvezza che effettui per evitare o porre fine alla condizione Spaventato.'
        },
        {
          name: 'Agilità Halfling (Halfling Nimbleness)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 193',
          desc: 'Puoi attraversare lo spazio di qualsiasi creatura di taglia superiore alla tua, ma non puoi fermarti nello stesso spazio.'
        },
        {
          name: 'Fortunato (Luck)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 193',
          desc: 'Quando ottieni un 1 sul d20 per un Test d20, puoi ritirare il dado e devi usare il nuovo risultato.'
        },
        {
          name: 'Furtività Innata (Naturally Stealthy)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 193',
          desc: 'Puoi eseguire l\'azione Nascondersi anche quando sei oscurato soltanto da una creatura di almeno una taglia più grande di te.'
        }
      ]
    },
    dragonide: {
      name: { it: 'Dragonide', en: 'Dragonborn' },
      size: 'Media',
      speed: '9 m',
      vision: 'Scurovisione 18 m',
      languages: 'Comune, Draconico + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
      traitsList: [
        {
          name: 'Discendenza Draconica (Draconic Ancestry)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
          desc: 'Il tuo lignaggio deriva da un progenitore draconico. Scegli il tipo di drago dalla tabella Discendenza Draconica (Bianco/Freddo, Blu/Fulmine, Bronzo/Fulmine, Nero/Acido, Oro/Fuoco, Ottone/Fuoco, Rame/Acido, Rosso/Fuoco, Verde/Veleno, Argento/Freddo). Questa scelta determina il tipo di danno dell\'Arma a Soffio e della Resistenza ai Danni.'
        },
        {
          name: 'Arma a Soffio (Breath Weapon)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
          desc: 'Quando esegui l\'azione Attacco nel tuo turno, puoi sostituire uno dei tuoi attacchi con un\'esalazione di energia magica in un Cono di 4,5 metri o una Linea lunga 9 metri e larga 1,5 metri (scegli la forma ogni volta). Ogni creatura nell\'area deve effettuare un Tiro Salvezza su Destrezza (CD 8 + modificatore di Costituzione + Bonus di Competenza). In caso di fallimento, subisce 1d10 danni del tipo associato alla tua Discendenza Draconica (2d10 al 5° livello, 3d10 all\'11°, 4d10 al 17°), o la metà se riesce. Puoi usare l\'Arma a Soffio un numero di volte pari al tuo Bonus di Competenza per Riposo Lungo.'
        },
        {
          name: 'Resistenza ai Danni (Damage Resistance)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
          desc: 'Hai Resistenza al tipo di danno determinato dal tratto Discendenza Draconica.'
        },
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
          desc: 'Hai Scurovisione con raggio di 18 metri.'
        },
        {
          name: 'Volo Draconico (Draconic Flight — Liv. 5+)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 187',
          desc: 'Quando raggiungi il 5° livello del personaggio, puoi incanalare la magia draconica per manifestare temporaneamente delle ali spettrali. Come Azione Bonus, ottieni una Velocità di Volo pari alla tua Velocità per 10 minuti o finché non ritratti le ali (nessuna azione richiesta) o hai la condizione Incapacitato. Una volta usato questo tratto, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
        }
      ]
    },
    gnomo: {
      name: { it: 'Gnomo', en: 'Gnome' },
      size: 'Piccola',
      speed: '9 m',
      vision: 'Scurovisione 18 m',
      languages: 'Comune, Gnomesco + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 191',
      traitsList: [
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 191',
          desc: 'Hai Scurovisione con raggio di 18 metri.'
        },
        {
          name: 'Astuzia Gnomesca (Gnomish Cunning)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 191',
          desc: 'Hai Vantaggio ai Tiri Salvezza su Intelligenza, Saggezza e Carisma.'
        },
        {
          name: 'Lignaggio Gnomesco (Gnomish Lineage)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 191',
          desc: 'Appartieni a un lignaggio che ti conferisce capacità soprannaturali. Scegli una delle seguenti opzioni (Intelligenza, Saggezza o Carisma è la tua caratteristica da incantatore):\n• Gnomo delle Foreste: Impari il trucchetto Illusione Minore. Hai inoltre sempre preparato l\'incantesimo Parlare con gli Animali e puoi lanciarlo senza slot incantesimo un numero di volte pari al tuo Bonus di Competenza per Riposo Lungo.\n• Gnomo delle Rocce: Impari i trucchetti Riparare e Prestidigitazione. Inoltre, puoi impiegare 10 minuti lanciando Prestidigitazione per creare un piccolo congegno meccanico a orologeria (Piccolo oggetto con CA 5, 1 PF) che replica uno degli effetti di Prestidigitazione.'
        }
      ]
    },
    tiefling: {
      name: { it: 'Tiefling', en: 'Tiefling' },
      size: 'Media o Piccola (a scelta)',
      speed: '9 m',
      vision: 'Scurovisione 18 m',
      languages: 'Comune, Infernale o Abissale + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 196',
      traitsList: [
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 196',
          desc: 'Hai Scurovisione con raggio di 18 metri.'
        },
        {
          name: 'Eredità Planare (Fiendish Legacy)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 196',
          desc: 'Sei il ricettacolo di un\'eredità che ti conferisce capacità soprannaturali. Scegli un\'eredità tra Abissale, Ctonia o Infernale (Intelligenza, Saggezza o Carisma è la tua caratteristica da incantatore):\n• Abissale: Resistenza ai danni da veleno. Impari il trucchetto Spruzzo Velenoso. Al 3° livello impari Raggio di Infermità; al 5° livello impari Blocca Persone.\n• Ctonia: Resistenza ai danni necrotici. Impari il trucchetto Tocco Gelido. Al 3° livello impari Vita Falsata; al 5° livello impari Raggio di Indebolimento.\n• Infernale: Resistenza ai danni da fuoco. Impari il trucchetto Produrre Fiamma. Al 3° livello impari Intimorire Infernale; al 5° livello impari Oscurità.\n\nPuoi lanciare ciascuno degli incantesimi di 1° e 2° livello della tua eredità una volta per Riposo Lungo senza spendere uno slot incantesimo.'
        },
        {
          name: 'Presenza Ultraterrena (Otherworldly Presence)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 196',
          desc: 'Conosci il trucchetto Taumaturgia. Quando lo lanci con questo tratto, l\'incantesimo usa la stessa caratteristica da incantatore della tua Eredità Planare.'
        }
      ]
    },
    orco: {
      name: { it: 'Orco', en: 'Orc' },
      size: 'Media',
      speed: '9 m',
      vision: 'Scurovisione 36 m',
      languages: 'Comune, Orchesco + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 195',
      traitsList: [
        {
          name: 'Scatta con Adrenalina (Adrenaline Rush)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 195',
          desc: 'Puoi eseguire l\'azione Scatto come Azione Bonus. Quando lo fai, ottieni un numero di Punti Ferita Temporanei pari al tuo Bonus di Competenza. Puoi usare questo tratto un numero di volte pari al tuo Bonus di Competenza e recuperi tutti gli usi spesi quando termini un Riposo Breve o un Riposo Lungo.'
        },
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 195',
          desc: 'Hai Scurovisione con raggio di 36 metri.'
        },
        {
          name: 'Tenacia Implaccabile (Relentless Endurance)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 195',
          desc: 'Quando scendi a 0 Punti Ferita ma non vieni ucciso sul colpo, puoi invece scendere a 1 Punto Ferita. Una volta usato questo tratto, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
        }
      ]
    },
    goliath: {
      name: { it: 'Goliath', en: 'Goliath' },
      size: 'Media',
      speed: '10,5 m',
      vision: 'Normale',
      languages: 'Comune, Gigante + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 192',
      traitsList: [
        {
          name: 'Discendenza Gigante (Giant Ancestry)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 192',
          desc: 'Discendi dai giganti. Scegli uno dei seguenti benefici soprannaturali (puoi usarlo un numero di volte pari al tuo Bonus di Competenza per Riposo Lungo):\n• Ustione del Gigante del Fuoco: Quando colpisci un bersaglio con un tiro per colpire e infliggi danni, puoi infliggere 1d10 danni da fuoco extra.\n• Gelo del Gigante del Gelo: Quando colpisci un bersaglio con un tiro per colpire e infliggi danni, puoi infliggere 1d6 danni da freddo extra e ridurre la Velocità del bersaglio di 3 metri fino all\'inizio del tuo turno successivo.\n• Balzo del Gigante delle Nuvole: Come Azione Bonus, ti teletrasporti magicamente fino a 9 metri verso uno spazio non occupato che puoi vedere.\n• Resistenza del Gigante delle Pietre: Quando subisci danni, puoi usare la tua Reazione per tirare 1d12, aggiungere il tuo modificatore di Costituzione e ridurre i danni del totale.\n• Rovesciamento del Gigante delle Colline: Quando colpisci una creatura Grande o più piccola con un tiro per colpire e infliggi danni, puoi farle ottenere la condizione Prono.\n• Tuono del Gigante delle Tempeste: Quando subisci danni da una creatura entro 18 metri, puoi usare la tua Reazione per infliggere 1d8 danni da tuono a quella creatura.'
        },
        {
          name: 'Forma Grande (Large Form — Liv. 5+)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 192',
          desc: 'A partire dal 5° livello del personaggio, puoi cambiare la tua taglia in Grande come Azione Bonus per 10 minuti (o finché non la termini senza azione). Mentre sei Grande, hai Vantaggio alle prove di Forza e la tua Velocità aumenta di 3 metri. Una volta usato questo tratto, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
        },
        {
          name: 'Corporatura Possente (Powerful Build)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 192',
          desc: 'Hai Vantaggio a qualsiasi prova di caratteristica effettuata per porre fine alla condizione Afferrato. Inoltre, conti come di una taglia più grande per determinare la tua capacità di carico.'
        }
      ]
    },
    aasimar: {
      name: { it: 'Aasimar', en: 'Aasimar' },
      size: 'Media o Piccola (a scelta)',
      speed: '9 m',
      vision: 'Scurovisione 18 m',
      languages: 'Comune, Celestiale + 2 linguaggi standard a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
      traitsList: [
        {
          name: 'Resistenza Celestiale (Celestial Resistance)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
          desc: 'Hai Resistenza ai danni necrotici e ai danni radiosi.'
        },
        {
          name: 'Scurovisione (Darkvision)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
          desc: 'Hai Scurovisione con raggio di 18 metri.'
        },
        {
          name: 'Mani Guaritrici (Healing Hands)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
          desc: 'Come azione Magic, tocchi una creatura e tiri un numero di d4 pari al tuo Bonus di Competenza. La creatura recupera un numero di Punti Ferita pari al totale tirato. Una volta usato questo tratto, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
        },
        {
          name: 'Portatore di Luce (Light Bearer)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
          desc: 'Conosci il trucchetto Luce. Carisma è la tua caratteristica da incantatore per esso.'
        },
        {
          name: 'Rivelazione Celestiale (Celestial Revelation — Liv. 3+)',
          pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 186',
          desc: 'Quando raggiungi il 3° livello del personaggio, puoi trasformarti come Azione Bonus per 1 minuto scegliendo una delle seguenti forme (una volta per Riposo Lungo). Una volta per turno puoi infliggere danni extra pari al tuo Bonus di Competenza (radiosi o necrotici):\n• Ali Celestiali: Ottieni una Velocità di Volo pari alla tua Velocità.\n• Sudario Necrotico: Le creature entro 3 metri devono superare un TS Carisma (CD 8 + mod. Carisma + Bonus di Competenza) o essere Spaventate da te fino alla fine del tuo turno successivo.\n• Radianza Interiore: Emetti luce intensa in 3 metri e alla fine di ogni tuo turno infliggi danni radiosi pari al tuo Bonus di Competenza a ogni creatura entro 3 metri.'
        }
      ]
    }
  },

  // -----------------------------------------------------------------------
  // BRANCA 2: COMPETENZE, LINGUAGGI E PRIVILEGI DELLE 12 CLASSI (PHB 2024)
  // -----------------------------------------------------------------------
  classes: {
    barbaro: {
      armorProfs: { light: true, medium: true, heavy: false, shield: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: 'Maestria nelle Armi (2 armi da mischia a scelta)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 50-57',
      features: {
        1: [
          {
            name: 'Ira (Rage)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 51',
            desc: 'Puoi infonderti di una ferocia primordiale chiamata Ira, una forza che ti conferisce potere e resistenza straordinari. Puoi entrare in Ira come Azione Bonus se non indossi armature pesanti.\n\nFinché la tua Ira è attiva, ottieni i seguenti benefici:\n• Resistenza ai Danni: Hai Resistenza ai danni contundenti, perforanti e taglienti.\n• Danni da Ira: Quando effettui un attacco usando Forza (con un\'arma o un Colpo Senz\'Armi) e infliggi danni al bersaglio, ottieni un bonus ai danni che aumenta man mano che avanzi come Barbaro (+2 al liv. 1, +3 al liv. 9, +4 al liv. 16).\n• Vantaggio sulla Forza: Hai Vantaggio alle prove di Forza e ai Tiri Salvezza su Forza.\n• Nessuna Concentrazione o Incantesimi: Non puoi mantenere la Concentrazione e non puoi lanciare incantesimi.\n\nL\'Ira dura fino alla fine del tuo turno successivo e si estende di 1 altro round ogni volta che effettui un tiro per colpire contro un nemico, costringi un nemico a effettuare un Tiro Salvezza o usi un\'Azione Bonus per estenderla (fino a un massimo di 10 minuti).'
          },
          {
            name: 'Difesa Senza Armatura (Unarmored Defense)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 51',
            desc: 'Mentre non indossi alcuna armatura, la tua Classe Armatura base è pari a 10 + il tuo modificatore di Destrezza + il tuo modificatore di Costituzione. Puoi usare uno scudo e ottenere comunque questo beneficio.'
          },
          {
            name: 'Maestria nelle Armi (Weapon Mastery)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 51',
            desc: 'Il tuo addestramento con le armi ti consente di usare le proprietà di maestria di due tipi di armi da mischia Semplici o da Guerra a tua scelta (come Ascia Bipenne e Ascia da Battaglia). Quando termini un Riposo Lungo, puoi esercitarti con le armi e cambiare una delle tue scelte.'
          }
        ],
        2: [
          {
            name: 'Attacco Irruento (Reckless Attack)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 52',
            desc: 'Puoi mettere da parte ogni preoccupazione per la difesa per attaccare con disperata ferocia. Quando effettui il tuo primo tiro per colpire nel tuo turno, puoi decidere di attaccare in modo irruento. Farlo ti conferisce Vantaggio ai tiri per colpire che usano Forza fino all\'inizio del tuo turno successivo, ma anche i tiri per colpire contro di te hanno Vantaggio durante quel periodo.'
          },
          {
            name: 'Percezione del Pericolo (Danger Sense)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 52',
            desc: 'Ottieni un senso soprannaturale di quando le cose non sono come dovrebbero essere, dandoti un vantaggio nello schivare i pericoli. Hai Vantaggio ai Tiri Salvezza su Destrezza a meno che tu non abbia la condizione Incapacitato.'
          }
        ],
        3: [
          {
            name: 'Conoscenza Primordiale (Primal Knowledge)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 52',
            desc: 'Ottieni competenza in un\'altra abilità della lista del Barbaro. Inoltre, mentre la tua Ira è attiva, puoi incanalare il potere primordiale quando tenti determinate azioni: ogni volta che effettui una prova di Acrobazia, Furtività, Intimidire, Percezione o Sopravvivenza, puoi effettuarla come prova di Forza anche se normalmente usa un\'altra caratteristica.'
          }
        ],
        5: [
          {
            name: 'Attacco Extra (Extra Attack)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 53',
            desc: 'Puoi attaccare due volte invece di una ogni volta che esegui l\'azione Attacco nel tuo turno.'
          },
          {
            name: 'Movimento Veloce (Fast Movement)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 53',
            desc: 'La tua velocità aumenta di 3 metri mentre non indossi armature pesanti.'
          }
        ]
      }
    },
    ladro: {
      armorProfs: { light: true, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Armi da guerra con proprietà Accurata o Leggera, Arnesi da Scasso, Maestria in 2 armi',
      extraLanguages: 'Gergo Ladresco (Thieves\' Cant)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 128-135',
      features: {
        1: [
          {
            name: 'Maestria (Expertise)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 129',
            desc: 'Ottieni Maestria in due delle tue competenze nelle abilità a tua scelta (raddoppiando il tuo Bonus di Competenza per qualsiasi prova di caratteristica che le utilizzi). Al 6° livello ottieni Maestria in altre due abilità.'
          },
          {
            name: 'Attacco Furtivo (Sneak Attack)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 129',
            desc: 'Sai come colpire con precisione e sfruttare la distrazione di un nemico. Una volta per turno, puoi infliggere 1d6 danni extra a una creatura che colpisci con un tiro per colpire se hai Vantaggio al tiro e l\'attacco utilizza un\'arma Accurata o un\'arma a distanza. I danni extra sono dello stesso tipo dell\'arma.\n\nNon hai bisogno di Vantaggio al tiro per colpire se almeno un tuo alleato si trova entro 1,5 metri dal bersaglio, quell\'alleato non ha la condizione Incapacitato e tu non hai Svantaggio al tiro per colpire. I danni extra aumentano man mano che ottieni livelli da Ladro (1d6 al liv. 1, 2d6 al liv. 3, 3d6 al liv. 5, fino a 10d6 al liv. 19).'
          },
          {
            name: 'Gergo Ladresco (Thieves\' Cant)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 129',
            desc: 'Hai appreso il Gergo Ladresco, un misto segreto di dialetto, gergo e codice che ti consente di nascondere messaggi in conversazioni apparentemente normali. Conosci inoltre un altro linguaggio a tua scelta.'
          },
          {
            name: 'Maestria nelle Armi (Weapon Mastery)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 129',
            desc: 'Il tuo addestramento con le armi ti consente di usare le proprietà di maestria di due tipi di armi a tua scelta in cui hai competenza (come Pugnali e Archi Corti).'
          }
        ],
        2: [
          {
            name: 'Azione Scaltra (Cunning Action)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 130',
            desc: 'La tua rapidità di pensiero e agilità ti consentono di muoverti e agire velocemente. Nel tuo turno, puoi eseguire una delle seguenti azioni come Azione Bonus: Scatto, Disimpegno o Nascondersi.'
          }
        ],
        3: [
          {
            name: 'Mira Stabile (Steady Aim)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 130',
            desc: 'Come Azione Bonus, ti dai Vantaggio al tuo prossimo tiro per colpire nel turno attuale. Puoi usare questo privilegio solo se non ti sei mosso durante questo turno, e dopo averlo usato la tua Velocità diventa 0 fino alla fine del turno attuale.'
          }
        ],
        5: [
          {
            name: 'Colpo Scaltro (Cunning Strike)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 130',
            desc: 'Hai sviluppato modi astuti per usare il tuo Attacco Furtivo. Quando infliggi danni da Attacco Furtivo, puoi rinunciare a uno o più dadi di danno per aggiungere uno dei seguenti effetti (CD TS = 8 + mod. Destrezza + Bonus di Competenza):\n• Veleno (Costo: 1d6): Il bersaglio deve superare un TS Costituzione o ha la condizione Avvelenato per 1 minuto.\n• Sbilanciare (Costo: 1d6): Se il bersaglio è Grande o più piccolo, deve superare un TS Destrezza o ha la condizione Prono.\n• Ritirata (Costo: 1d6): Subito dopo l\'attacco, ti muovi fino a metà della tua Velocità senza provocare Attacchi d\'Opportunità.'
          },
          {
            name: 'Schivata Prodigiosa (Uncanny Dodge)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 131',
            desc: 'Quando un attaccante che puoi vedere ti colpisce con un tiro per colpire, puoi usare la tua Reazione per dimezzare i danni dell\'attacco contro di te (arrotondati per difetto).'
          }
        ]
      }
    },
    guerriero: {
      armorProfs: { light: true, medium: true, heavy: true, shield: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: 'Maestria nelle Armi (3 armi a scelta)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 90-97',
      features: {
        1: [
          {
            name: 'Stile di Combattimento (Fighting Style)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 91',
            desc: 'Hai affinato la tua maestria marziale e ottieni un talento Stile di Combattimento a tua scelta (es. Combattere con Due Armi, Difesa, Duellare, Combattere con Armi Possenti, Protezione, Tiro).'
          },
          {
            name: 'Recuperare Energie (Second Wind)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 91',
            desc: 'Hai una riserva limitata di resistenza fisica e mentale a cui puoi attingere. Come Azione Bonus, puoi recuperare Punti Ferita pari a 1d10 + il tuo livello da Guerriero. Puoi usare questo privilegio due volte (3 volte al 4° livello, 4 volte al 10°). Recuperi un utilizzo speso quando termini un Riposo Breve e tutti gli utilizzi quando termini un Riposo Lungo.'
          },
          {
            name: 'Maestria nelle Armi (Weapon Mastery)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 91',
            desc: 'Il tuo addestramento con le armi ti consente di usare le proprietà di maestria di tre tipi di armi Semplici o da Guerra a tua scelta.'
          }
        ],
        2: [
          {
            name: 'Azione Impetuosa (Action Surge)',
            uses: '1 / Riposo Breve',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 92',
            desc: 'Puoi spingerti oltre i tuoi normali limiti per un momento. Nel tuo turno, puoi eseguire un\'azione aggiuntiva, tranne l\'azione Magia. Una volta usato questo privilegio, non puoi riutilizzarlo finché non termini un Riposo Breve o un Riposo Lungo.'
          },
          {
            name: 'Mente Tattica (Tactical Mind)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 92',
            desc: 'Hai una mente analitica sul campo di battaglia e fuori. Quando fallisci una prova di caratteristica, puoi spendere un utilizzo del tuo Recuperare Energie per spingerti verso il successo: invece di recuperare PF, tiri 1d10 e aggiungi il numero tirato alla prova di caratteristica, trasformando potenzialmente un fallimento in un successo. Se la prova fallisce comunque, questo utilizzo di Recuperare Energie non viene speso.'
          }
        ],
        5: [
          {
            name: 'Attacco Extra (Extra Attack)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 93',
            desc: 'Puoi attaccare due volte invece di una ogni volta che esegui l\'azione Attacco nel tuo turno.'
          },
          {
            name: 'Spostamento Tattico (Tactical Shift)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 93',
            desc: 'Ogni volta che attivi il tuo Recuperare Energie con un\'Azione Bonus, puoi muoverti fino a metà della tua Velocità senza provocare Attacchi d\'Opportunità.'
          }
        ]
      }
    },
    mago: {
      armorProfs: { light: false, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Libro degli Incantesimi (Grimorio)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 164-173',
      features: {
        1: [
          {
            name: 'Incantesimi & Grimorio (Spellcasting)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 165',
            desc: 'Come studente della magia arcana, possiedi un libro degli incantesimi contenente incantesimi che mostrano i primi barlumi del tuo vero potere.\n• Trucchetti: Conosci 3 trucchetti da Mago a tua scelta.\n• Libro degli Incantesimi: Il tuo libro contiene 6 incantesimi di 1° livello da Mago a tua scelta.\n• Preparare Incantesimi: Prepari una lista di incantesimi da Mago disponibili dal tuo libro (4 al liv. 1, fino a 25 al liv. 20).\n• Lancio Rituale: Puoi lanciare come rituale qualsiasi incantesimo nel tuo libro che possieda il tag Rituale, senza doverlo avere preparato.\n• Caratteristica da Incantatore: Intelligenza.'
          },
          {
            name: 'Recupero Arcano (Arcane Recovery)',
            uses: '1 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 166',
            desc: 'Puoi recuperare parte della tua energia magica studiando il tuo libro degli incantesimi. Quando termini un Riposo Breve, puoi scegliere slot incantesimo spesi da recuperare. Gli slot incantesimo possono avere un livello combinato pari o inferiore alla metà del tuo livello da Mago (arrotondata per eccesso) e nessuno degli slot può essere di 6° livello o superiore. Una volta usato questo privilegio, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
          }
        ],
        2: [
          {
            name: 'Studioso (Scholar)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 166',
            desc: 'Mentre studiavi magia, ti sei anche specializzato in un altro campo di studio. Scegli una delle seguenti abilità in cui sei già competente: Arcano, Storia, Indagare, Medicina, Natura o Religione. Ottieni Maestria in quell\'abilità.'
          }
        ],
        5: [
          {
            name: 'Memorizzare Incantesimo (Memorize Spell)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 167',
            desc: 'Ogni volta che termini un Riposo Breve, puoi studiare il tuo libro degli incantesimi e sostituire uno degli incantesimi di 1° livello o superiore che hai preparato con un altro incantesimo di 1° livello o superiore dal tuo libro.'
          }
        ]
      }
    },
    chierico: {
      armorProfs: { light: true, medium: true, heavy: false, shield: true },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Simbolo Sacro (Focus da Incantatore)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 68-77',
      features: {
        1: [
          {
            name: 'Ordine Divino (Divine Order)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 69',
            desc: 'Ti sei dedicato a uno dei seguenti ruoli sacri a tua scelta:\n• Protettore: Addestrato per il combattimento, ottieni competenza nelle Armi da Guerra e nell\'addestramento con le Armature Pesanti.\n• Taumaturgo: Conosci un trucchetto extra dalla lista degli incantesimi del Chierico. Inoltre, la tua connessione mistica con il divino ti conferisce un bonus alle prove di Intelligenza (Arcano o Religione) pari al tuo modificatore di Saggezza (minimo +1).'
          },
          {
            name: 'Incantesimi (Spellcasting)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 69',
            desc: 'Hai imparato a lanciare incantesimi attraverso la preghiera e la meditazione. Conosci 3 trucchetti da Chierico e prepari 4 incantesimi di 1° livello dalla lista del Chierico (aumentando con il livello). Caratteristica da Incantatore: Saggezza.'
          }
        ],
        2: [
          {
            name: 'Incanalare Divinità (Channel Divinity)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 70',
            desc: 'Ottieni la capacità di incanalare energia divina direttamente dalle Planizie Esterne per alimentare effetti magici. Inizi con due effetti: Scintilla Divina e Scacciare Non Morti.\n• Scintilla Divina (Azione Magia): Punti il tuo Simbolo Sacro verso un\'altra creatura entro 9 metri e tiri 1d8 + tuo modificatore di Saggezza (2d8 al liv. 7, 3d8 al liv. 13, 4d8 al liv. 18). Puoi ripristinare quel numero di Punti Ferita alla creatura oppure costringerla a superare un TS Costituzione o subire quel numero di danni necrotici o radiosi (a tua scelta).\n• Scacciare Non Morti (Azione Magia): Presenti il tuo Simbolo Sacro e costringi ogni creatura Non Morta a tua scelta entro 9 metri a effettuare un TS Saggezza; se fallisce, ha le condizioni Spaventato e Incapacitato per 1 minuto.'
          }
        ]
      }
    },
    paladino: {
      armorProfs: { light: true, medium: true, heavy: true, shield: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: 'Maestria nelle Armi (2 armi a scelta), Simbolo Sacro',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 108-117',
      features: {
        1: [
          {
            name: 'Imposizione delle Mani (Lay on Hands)',
            uses: '5 × Liv. PF',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 109',
            desc: 'Il tuo tocco benedetto può curare le ferite. Hai una riserva di potere curativo che si ricarica quando termini un Riposo Lungo. Con quella riserva puoi ripristinare un numero totale di Punti Ferita pari a cinque volte il tuo livello da Paladino.\n\nCome Azione Bonus, puoi toccare una creatura (che può essere te stesso) e attingere potere dalla riserva per ripristinare un numero di Punti Ferita a quella creatura, fino all\'ammontare massimo rimasto nella riserva. Puoi anche spendere 5 Punti Ferita dalla riserva di potere curativo per rimuovere la condizione Avvelenato dalla creatura.'
          },
          {
            name: 'Maestria nelle Armi (Weapon Mastery)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 109',
            desc: 'Il tuo addestramento con le armi ti consente di usare le proprietà di maestria di due tipi di armi a tua scelta in cui hai competenza.'
          }
        ],
        2: [
          {
            name: 'Punizione del Paladino (Paladin\'s Smite)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 110',
            desc: 'Hai sempre preparato l\'incantesimo Punizione Divina (Divine Smite). Inoltre, puoi lanciarlo una volta senza spendere uno slot incantesimo e recuperi la capacità di farlo in questo modo quando termini un Riposo Lungo.'
          },
          {
            name: 'Stile di Combattimento (Fighting Style)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 110',
            desc: 'Ottieni un talento Stile di Combattimento a tua scelta oppure Guerriero Benedetto (due trucchetti da Chierico).'
          }
        ]
      }
    },
    ranger: {
      armorProfs: { light: true, medium: true, heavy: false, shield: true },
      weaponProfs: { simple: true, martial: true },
      extraTools: 'Maestria nelle Armi (2 armi a scelta)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 118-127',
      features: {
        1: [
          {
            name: 'Nemico Prescelto (Favored Enemy)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 119',
            desc: 'Hai sempre preparato l\'incantesimo Marchio del Cacciatore (Hunter\'s Mark). Puoi lanciarlo due volte senza spendere uno slot incantesimo e recuperi tutti gli utilizzi spesi di questa capacità quando termini un Riposo Lungo (gli utilizzi aumentano a 3 al liv. 5, 4 al liv. 9, 5 al liv. 13, 6 al liv. 17).'
          },
          {
            name: 'Maestria nelle Armi (Weapon Mastery)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 119',
            desc: 'Il tuo addestramento con le armi ti consente di usare le proprietà di maestria di due tipi di armi a tua scelta in cui hai competenza.'
          }
        ],
        2: [
          {
            name: 'Esploratore Esperto (Deft Explorer)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 120',
            desc: 'Grazie ai tuoi viaggi, ottieni i seguenti benefici:\n• Maestria: Scegli una delle tue competenze nelle abilità in cui non hai già Maestria. Ottieni Maestria in quell\'abilità.\n• Linguaggi: Conosci due linguaggi a tua scelta dalla tabella dei Linguaggi.'
          }
        ]
      }
    },
    monaco: {
      armorProfs: { light: false, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Armi da guerra con proprietà Leggera, 1 Strumento da Artigiano o Strumento Musicale',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 100-107',
      features: {
        1: [
          {
            name: 'Arti Marziali (Martial Arts)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 101',
            desc: 'La tua pratica delle arti marziali ti conferisce la padronanza degli stili di combattimento che usano i tuoi Colpi Senz\'Armi e le Armi da Monaco (armi da mischia Semplici e armi da mischia da Guerra con proprietà Leggera). Ottieni i seguenti benefici mentre sei disarmato o impugni solo Armi da Monaco e non indossi alcuna armatura o scudo:\n• Colpo Senz\'Armi Bonus: Puoi effettuare un Colpo Senz\'Armi come Azione Bonus.\n• Dado Arti Marziali: Puoi tirare 1d6 al posto dei normali danni del tuo Colpo Senz\'Armi o delle Armi da Monaco (aumenta a 1d8 al liv. 5, 1d10 al liv. 11, 1d12 al liv. 17).\n• Attacchi Agili: Puoi usare il tuo modificatore di Destrezza invece di Forza per i tiri per colpire e per i danni dei tuoi Colpi Senz\'Armi e delle Armi da Monaco, nonché per la CD della tua Lotta o Spinta.'
          },
          {
            name: 'Difesa Senza Armatura (Unarmored Defense)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 101',
            desc: 'Mentre non indossi alcuna armatura e non impugni uno scudo, la tua Classe Armatura base è pari a 10 + il tuo modificatore di Destrezza + il tuo modificatore di Saggezza.'
          }
        ],
        2: [
          {
            name: 'Concentrazione del Monaco (Monk\'s Focus)',
            uses: 'Livello Punti',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 101',
            desc: 'La tua concentrazione e il tuo addestramento marziale ti consentono di attingere a un pozzo di energia straordinaria dentro di te. Questo potere è rappresentato dai Punti Concentrazione (pari al tuo livello da Monaco, recuperati dopo un Riposo Breve o Lungo):\n• Raffica di Colpi: Spendi 1 Punto Concentrazione per effettuare due Colpi Senz\'Armi come Azione Bonus.\n• Difesa Paziente: Puoi eseguire l\'azione Disimpegno come Azione Bonus, oppure spendere 1 Punto Concentrazione per eseguire sia Disimpegno che Schivata come Azione Bonus.\n• Passo del Vento: Puoi eseguire l\'azione Scatto come Azione Bonus, oppure spendere 1 Punto Concentrazione per eseguire sia Disimpegno che Scatto come Azione Bonus e raddoppiare la distanza di salto per il turno.'
          }
        ]
      }
    },
    bardo: {
      armorProfs: { light: true, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Tre Strumenti Musicali a scelta',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 58-67',
      features: {
        1: [
          {
            name: 'Ispirazione Bardica (Bardic Inspiration)',
            uses: 'Mod. Carisma',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 59',
            desc: 'Puoi ispirare gli altri attraverso parole stimolanti, musica o danza. Come Azione Bonus, ispiri un\'altra creatura entro 18 metri da te che può vederti o sentirti. Quella creatura ottiene uno dei tuoi dadi di Ispirazione Bardica (1d6 al liv. 1, 1d8 al liv. 5, 1d10 al liv. 10, 1d12 al liv. 15). Una volta entro l\'ora successiva, quando la creatura fallisce un Test d20, può tirare il dado di Ispirazione Bardica e aggiungere il numero tirato al d20, trasformando potenzialmente il fallimento in un successo.'
          },
          {
            name: 'Incantesimi (Spellcasting)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 59',
            desc: 'Hai imparato a tessere la magia attraverso la tua arte. Conosci 2 trucchetti da Bardo e prepari 4 incantesimi di 1° livello dalla lista del Bardo. Caratteristica da Incantatore: Carisma.'
          }
        ]
      }
    },
    druido: {
      armorProfs: { light: true, medium: false, heavy: false, shield: true },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Borsa da Erborista, Focus Druidico',
      extraLanguages: 'Druidico (Druidic)',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 78-89',
      features: {
        1: [
          {
            name: 'Ordine Primordiale (Primal Order)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 79',
            desc: 'Ti sei dedicato a uno dei seguenti ruoli sacri a tua scelta:\n• Mago (Magician): Conosci un trucchetto extra dalla lista del Druido. Inoltre, la tua connessione mistica con la natura ti conferisce un bonus alle prove di Intelligenza (Arcano o Natura) pari al tuo modificatore di Saggezza (minimo +1).\n• Custode (Warden): Addestrato per la battaglia, ottieni competenza nelle Armi da Guerra e nell\'addestramento con le Armature Medie.'
          },
          {
            name: 'Druidico (Druidic)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 79',
            desc: 'Conosci il Druidico, il linguaggio segreto dei druidi. Inoltre, hai sempre preparato l\'incantesimo Parlare con gli Animali.'
          }
        ],
        2: [
          {
            name: 'Forma Selvatica (Wild Shape)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 80',
            desc: 'Il potere della natura ti permette di assumere la forma di un animale. Come Azione Bonus, assumi la forma di una Bestia che hai imparato per questo privilegio (GS max 1/4 senza Volo al liv. 2). Ottieni un numero di Punti Ferita Temporanei pari al tuo livello da Druido e mantieni i tuoi punteggi di Intelligenza, Saggezza e Carisma.'
          }
        ]
      }
    },
    stregone: {
      armorProfs: { light: false, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Focus Arcano',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 136-147',
      features: {
        1: [
          {
            name: 'Stregoneria Innata (Innate Sorcery)',
            uses: '2 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 137',
            desc: 'Un evento nel tuo passato ha lasciato un segno indelebile su di te, infondendoti magia grezza. Come Azione Bonus, puoi scatenare quella magia per 1 minuto, durante il quale ottieni i seguenti benefici:\n• La CD dei Tiri Salvezza dei tuoi incantesimi da Stregone aumenta di 1.\n• Hai Vantaggio ai tiri per colpire con incantesimi degli incantesimi da Stregone che lanci.\n\nPuoi usare questo privilegio due volte e recuperi tutti gli utilizzi spesi quando termini un Riposo Lungo.'
          },
          {
            name: 'Incantesimi (Spellcasting)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 137',
            desc: 'Attingendo alla tua magia innata, puoi lanciare incantesimi. Conosci 4 trucchetti da Stregone e prepari 2 incantesimi di 1° livello dalla lista dello Stregone. Caratteristica da Incantatore: Carisma.'
          }
        ],
        2: [
          {
            name: 'Fonte di Magia (Font of Magic)',
            uses: 'Livello Punti',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 138',
            desc: 'Puoi attingere al pozzo interiore della magia dentro di te. Questo pozzo è rappresentato dai Punti Stregoneria (pari al tuo livello da Stregone a partire dal 2° livello), che puoi usare per creare slot incantesimo o alimentare la Metamagia.'
          }
        ]
      }
    },
    warlock: {
      armorProfs: { light: true, medium: false, heavy: false, shield: false },
      weaponProfs: { simple: true, martial: false },
      extraTools: 'Focus Arcano',
      pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 148-163',
      features: {
        1: [
          {
            name: 'Suppliche Occulte (Eldritch Invocations)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 149',
            desc: 'Hai portato alla luce Suppliche Occulte, frammenti di conoscenza proibita che ti infondono un\'abilità magica permanente o altre benedizioni (1 supplica al liv. 1, es. Patto della Lama, Patto della Catena, Patto del Tomo; 3 suppliche al liv. 2, es. Deflagrazione Agonizzante, Vista del Diavolo).'
          },
          {
            name: 'Magia del Patto (Pact Magic)',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 149',
            desc: 'Attraverso le cerimonie occulte, hai stretto un patto con un\'entità misteriosa per ottenere poteri magici. Recuperi tutti i tuoi slot incantesimo spesi di Magia del Patto quando termini un Riposo Breve o un Riposo Lungo. Tutti i tuoi slot incantesimo di Magia del Patto sono dello stesso livello. Caratteristica da Incantatore: Carisma.'
          }
        ],
        2: [
          {
            name: 'Astuzia Magica (Magical Cunning)',
            uses: '1 / Riposo Lungo',
            pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 150',
            desc: 'Puoi eseguire un rito esoterico per 1 minuto. Al termine, recuperi slot incantesimo spesi di Magia del Patto fino a un numero pari alla metà del tuo massimo di slot incantesimo (arrotondata per eccesso). Una volta usato questo privilegio, non puoi riutilizzarlo finché non termini un Riposo Lungo.'
          }
        ]
      }
    }
  },

  // -----------------------------------------------------------------------
  // BRANCA 3: TUTTI I 16 BACKGROUND (PHB 2024, Cap. 4, Pag. 177-185)
  // -----------------------------------------------------------------------
  backgrounds: {
    accolito: { name: { it: 'Accolito', en: 'Acolyte' }, featKey: 'iniziato_magia', skills: ['insight', 'religion'], tool: 'Strumenti da Calligrafo', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 178' },
    artigiano: { name: { it: 'Artigiano', en: 'Artisan' }, featKey: 'artigiano', skills: ['investigation', 'persuasion'], tool: 'Strumenti da Artigiano (1 tipo a scelta)', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 178' },
    ciarlatano: { name: { it: 'Ciarlatano', en: 'Charlatan' }, featKey: 'abile', skills: ['deception', 'sleight_of_hand'], tool: 'Trucchi per Camuffamento', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 179' },
    criminale: { name: { it: 'Criminale', en: 'Criminal' }, featKey: 'allerta', skills: ['sleight_of_hand', 'stealth'], tool: 'Arnesi da Scasso', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 179' },
    intrattenitore: { name: { it: 'Intrattenitore', en: 'Entertainer' }, featKey: 'musicista', skills: ['acrobatics', 'performance'], tool: 'Strumento Musicale (1 tipo a scelta)', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 180' },
    contadino: { name: { it: 'Contadino', en: 'Farmer' }, featKey: 'robusto', skills: ['animal_handling', 'nature'], tool: 'Strumenti da Falegname', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 180' },
    guardia: { name: { it: 'Guardia', en: 'Guard' }, featKey: 'allerta', skills: ['athletics', 'perception'], tool: 'Set da Gioco (1 tipo a scelta)', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 181' },
    guida: { name: { it: 'Guida', en: 'Guide' }, featKey: 'iniziato_magia', skills: ['stealth', 'survival'], tool: 'Strumenti da Cartografo', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 181' },
    eremita: { name: { it: 'Eremita', en: 'Hermit' }, featKey: 'guaritore', skills: ['medicine', 'religion'], tool: 'Borsa da Erborista', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 182' },
    mercante: { name: { it: 'Mercante', en: 'Merchant' }, featKey: 'fortunato', skills: ['animal_handling', 'persuasion'], tool: 'Strumenti da Navigatore', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 182' },
    nobile: { name: { it: 'Nobile', en: 'Noble' }, featKey: 'abile', skills: ['history', 'persuasion'], tool: 'Set da Gioco (1 tipo a scelta)', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 183' },
    sapiente: { name: { it: 'Sapiente', en: 'Sage' }, featKey: 'iniziato_magia', skills: ['arcana', 'history'], tool: 'Strumenti da Calligrafo', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 183' },
    marinaio: { name: { it: 'Marinaio', en: 'Sailor' }, featKey: 'lottatore_taverna', skills: ['acrobatics', 'perception'], tool: 'Strumenti da Navigatore', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 184' },
    scriba: { name: { it: 'Scriba', en: 'Scribe' }, featKey: 'abile', skills: ['investigation', 'perception'], tool: 'Strumenti da Calligrafo', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 184' },
    soldato: { name: { it: 'Soldato', en: 'Soldier' }, featKey: 'selvaggio_attaccante', skills: ['athletics', 'intimidation'], tool: 'Set da Gioco (1 tipo a scelta)', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 185' },
    viandante: { name: { it: 'Viandante', en: 'Wayfarer' }, featKey: 'fortunato', skills: ['insight', 'stealth'], tool: 'Arnesi da Scasso', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 185' }
  },

  // -----------------------------------------------------------------------
  // BRANCA 4: EQUIPAGGIAMENTO, ARMI & ARMATURE (PHB 2024, Cap. 6, Pag. 213-229)
  // -----------------------------------------------------------------------
  equipment: {
    weapons: {
      spada_lunga: { name: { it: 'Spada Lunga', en: 'Longsword' }, dice: '1d8', dmgType: { it: 'taglienti', en: 'slashing' }, mastery: 'Prosciugare (Sap)', finesse: false, ranged: false, range: '1,5 m', weight: 1.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra da mischia. Proprietà: Versatile (1d10). Maestria Prosciugare (Sap): Se colpisci una creatura con quest\'arma, quella creatura ha Svantaggio al suo prossimo tiro per colpire prima dell\'inizio del tuo prossimo turno.' },
      spadone: { name: { it: 'Spadone', en: 'Greatsword' }, dice: '2d6', dmgType: { it: 'taglienti', en: 'slashing' }, mastery: 'Graffiare (Graze)', finesse: false, ranged: false, range: '1,5 m', weight: 3, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra da mischia. Proprietà: Pesante, A Due Mani. Maestria Graffiare (Graze): Se il tuo tiro per colpire con quest\'arma manca una creatura, puoi infliggere alla creatura danni pari al modificatore di caratteristica usato per effettuare il tiro per colpire.' },
      stocco: { name: { it: 'Spada Striscia / Stocco', en: 'Rapier' }, dice: '1d8', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Vessare (Vex)', finesse: true, ranged: false, range: '1,5 m', weight: 1, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra da mischia. Proprietà: Accurata. Maestria Vessare (Vex): Se colpisci una creatura con quest\'arma e le infliggi danni, hai Vantaggio al tuo prossimo tiro per colpire contro quella creatura prima della fine del tuo prossimo turno.' },
      spada_corta: { name: { it: 'Spada Corta', en: 'Shortsword' }, dice: '1d6', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Vessare (Vex)', finesse: true, ranged: false, range: '1,5 m', weight: 1, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra da mischia. Proprietà: Accurata, Leggera. Maestria Vessare (Vex): Se colpisci una creatura con quest\'arma e le infliggi danni, hai Vantaggio al tuo prossimo tiro per colpire contro quella creatura prima della fine del tuo prossimo turno.' },
      pugnale: { name: { it: 'Pugnale', en: 'Dagger' }, dice: '1d4', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Incalzare (Nick)', finesse: true, ranged: false, range: '1,5 m (6/18 m)', weight: 0.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma semplice da mischia. Proprietà: Accurata, Leggera, Lancio (6/18 m). Maestria Incalzare (Nick): Quando effettui l\'attacco extra della proprietà Leggera, puoi effettuarlo come parte dell\'azione Attacco invece che come Azione Bonus.' },
      ascia_bipenne: { name: { it: 'Ascia Bipenne', en: 'Greataxe' }, dice: '1d12', dmgType: { it: 'taglienti', en: 'slashing' }, mastery: 'Fendere (Cleave)', finesse: false, ranged: false, range: '1,5 m', weight: 3.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra da mischia. Proprietà: Pesante, A Due Mani. Maestria Fendere (Cleave): Se colpisci una creatura con un tiro per colpire in mischia usando quest\'arma, puoi effettuare un tiro per colpire in mischia con l\'arma contro una seconda creatura entro 1,5 metri dalla prima che sia anche entro la tua portata.' },
      arco_lungo: { name: { it: 'Arco Lungo', en: 'Longbow' }, dice: '1d8', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Rallentare (Slow)', finesse: false, ranged: true, range: '45/180 m', weight: 1, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma da guerra a distanza. Proprietà: Munizioni (45/180 m), Pesante, A Due Mani. Maestria Rallentare (Slow): Se colpisci una creatura con quest\'arma e le infliggi danni, puoi ridurre la sua Velocità di 3 metri fino all\'inizio del tuo prossimo turno.' },
      arco_corto: { name: { it: 'Arco Corto', en: 'Shortbow' }, dice: '1d6', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Vessare (Vex)', finesse: false, ranged: true, range: '24/96 m', weight: 1, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma semplice a distanza. Proprietà: Munizioni (24/96 m), A Due Mani. Maestria Vessare (Vex): Ottieni Vantaggio al prossimo tiro per colpire contro il bersaglio colpito.' },
      balestra_leggera: { name: { it: 'Balestra Leggera', en: 'Light Crossbow' }, dice: '1d8', dmgType: { it: 'perforanti', en: 'piercing' }, mastery: 'Rallentare (Slow)', finesse: false, ranged: true, range: '24/96 m', weight: 2.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 215', desc: 'Arma semplice a distanza. Proprietà: Munizioni (24/96 m), Ricarica, A Due Mani. Maestria Rallentare (Slow): Riduce la Velocità del bersaglio di 3 metri.' }
    },
    items: {
      armatura_cuoio: { name: { it: 'Armatura di Cuoio', en: 'Leather Armor' }, cat: 'armor', acBase: 11, dexCap: null, weight: 5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Leggera. CA 11 + modificatore di Destrezza.' },
      cuoio_borchiato: { name: { it: 'Armatura di Cuoio Borchiato', en: 'Studded Leather Armor' }, cat: 'armor', acBase: 12, dexCap: null, weight: 6.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Leggera. CA 12 + modificatore di Destrezza.' },
      giaco_maglia: { name: { it: 'Giaco di Maglia', en: 'Chain Shirt' }, cat: 'armor', acBase: 13, dexCap: 2, weight: 10, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Media. CA 13 + modificatore di Destrezza (massimo +2).' },
      corazza_scaglie: { name: { it: 'Corazza di Scaglie', en: 'Scale Mail' }, cat: 'armor', acBase: 14, dexCap: 2, weight: 22.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Media. CA 14 + modificatore di Destrezza (massimo +2). Svantaggio alle prove di Furtività.' },
      mezza_armatura: { name: { it: 'Mezza Armatura', en: 'Half Plate Armor' }, cat: 'armor', acBase: 15, dexCap: 2, weight: 20, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Media. CA 15 + modificatore di Destrezza (massimo +2). Svantaggio alle prove di Furtività.' },
      cotta_maglia: { name: { it: 'Cotta di Maglia', en: 'Chain Mail' }, cat: 'armor', acBase: 16, dexCap: 0, weight: 27.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Pesante. CA 16. Richiede Forza 13. Svantaggio alle prove di Furtività.' },
      armatura_piastre: { name: { it: 'Armatura a Piastre', en: 'Plate Armor' }, cat: 'armor', acBase: 18, dexCap: 0, weight: 32.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Armatura Pesante. CA 18. Richiede Forza 15. Svantaggio alle prove di Furtività.' },
      scudo: { name: { it: 'Scudo', en: 'Shield' }, cat: 'shield', acBonus: 2, weight: 3, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 219', note: 'Conferisce +2 alla Classe Armatura finché impugnato.' },
      zaino: { name: { it: 'Zaino', en: 'Backpack' }, cat: 'gear', weight: 2.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 224', note: 'Contiene fino a 15 kg di equipaggiamento.' },
      arnesi_scasso: { name: { it: 'Arnesi da Scasso', en: 'Thieves\' Tools' }, cat: 'gear', weight: 0.5, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 221', note: 'Permette di scassinare serrature e disinnescare trappole (Destrezza CD 15).' },
      pozione_guarigione: { name: { it: 'Pozione di Guarigione', en: 'Potion of Healing' }, cat: 'gear', weight: 0.25, pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 228', note: 'Come Azione Bonus, bevi questa pozione e recuperi 2d4 + 2 Punti Ferita.' }
    }
  },

  // -----------------------------------------------------------------------
  // BRANCA 5: INCANTESIMI BASE PHB 2024 (Cap. 7, Pag. 239-343)
  // -----------------------------------------------------------------------
  spells: {
    '0': {
      def_occulta: { name: { it: 'Deflagrazione Occulta', en: 'Eldritch Blast' }, school: 'Invocazione', castingTime: '1 Azione', range: '36 m', components: 'V, S', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 267', desc: 'Un raggio di energia crepitante sfreccia verso una creatura entro gittata. Effettui un tiro per colpire con incantesimo a distanza contro il bersaglio. Se colpisci, il bersaglio subisce 1d10 danni da forza.\n\nPotenziamento di Livello: L\'incantesimo crea più raggi quando raggiungi livelli superiori: due raggi al 5° livello, tre raggi all\'11° livello e quattro raggi al 17° livello.' },
      dardo_fuoco: { name: { it: 'Dardo di Fuoco', en: 'Fire Bolt' }, school: 'Invocazione', castingTime: '1 Azione', range: '36 m', components: 'V, S', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 274', desc: 'Scagli un dardo di fuoco contro una creatura o un oggetto entro gittata. Effettui un tiro per colpire con incantesimo a distanza contro il bersaglio. Se colpisci, il bersaglio subisce 1d10 danni da fuoco. Un oggetto infiammabile colpito da questo incantesimo prende fuoco se non è indossato o trasportato. I danni aumentano di 1d10 al 5°, 11° e 17° livello.' },
      prestidigitazione: { name: { it: 'Prestidigitazione', en: 'Prestidigitation' }, school: 'Trasmutazione', castingTime: '1 Azione', range: '3 m', components: 'V, S', duration: 'Fino a 1 ora', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 307', desc: 'Questo incantesimo è un trucco magico minore che gli incantatori novizi usano per fare pratica. Crei uno dei seguenti effetti magici entro gittata: effetto sensoriale innocuo, accendere/spegnere una candela o torcia, pulire o sporcare un oggetto di 30 cm cubi, raffreddare/riscaldare/insaporire materiale non vivente, far apparire un marchio o creare un ninnolo illusorio fino alla fine del turno successivo.' },
      guida: { name: { it: 'Guida', en: 'Guidance' }, school: 'Divinazione', castingTime: '1 Azione', range: 'Contatto', components: 'V, S', duration: 'Concentrazione, fino a 1 minuto', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 282', desc: 'Tocchi una creatura consenziente e scegli un\'abilità. Finché l\'incantesimo non termina, la creatura può tirare 1d4 e aggiungere il numero tirato a qualsiasi prova di caratteristica che effettua usando l\'abilità scelta.' }
    },
    '1': {
      dardo_incantato: { name: { it: 'Dardo Incantato', en: 'Magic Missile' }, school: 'Invocazione', castingTime: '1 Azione', range: '36 m', components: 'V, S', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 295', desc: 'Crei tre dardi luminosi di forza magica. Ogni dardo colpisce una creatura a tua scelta che puoi vedere entro gittata. Un dardo infligge 1d4 + 1 danni da forza al suo bersaglio. Tutti i dardi colpiscono simultaneamente e puoi dirigerli contro una singola creatura o contro più creature.\n\nUsando uno Slot di Livello Superiore: L\'incantesimo crea un dardo aggiuntivo per ogni livello dello slot superiore al 1°.' },
      scudo_spell: { name: { it: 'Scudo', en: 'Shield' }, school: 'Abiurazione', castingTime: '1 Reazione', range: 'Incantatore', components: 'V, S', duration: '1 round', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 316', desc: 'Una barriera invisibile di forza magica appare e ti protegge. Fino all\'inizio del tuo turno successivo, hai un bonus di +5 alla Classe Armatura, incluso contro l\'attacco che ha innescato l\'incantesimo, e non subisci danni da Dardo Incantato.' },
      cura_ferite: { name: { it: 'Cura Ferite', en: 'Cure Wounds' }, school: 'Abiurazione', castingTime: '1 Azione', range: 'Contatto', components: 'V, S', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 259', desc: 'Una creatura che tocchi recupera un numero di Punti Ferita pari a 2d8 + il tuo modificatore di caratteristica da incantatore.\n\nUsando uno Slot di Livello Superiore: Le cure aumentano di 2d8 per ogni livello dello slot superiore al 1°.' }
    },
    '2': {
      passo_velato: { name: { it: 'Passo Velato', en: 'Misty Step' }, school: 'Evocazione', castingTime: '1 Azione Bonus', range: 'Incantatore', components: 'V', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 299', desc: 'Avvolto per un istante da una foschia argentea, ti teletrasporti fino a 9 metri verso uno spazio non occupato che puoi vedere.' }
    },
    '3': {
      palla_di_fuoco: { name: { it: 'Palla di Fuoco', en: 'Fireball' }, school: 'Invocazione', castingTime: '1 Azione', range: '45 m', components: 'V, S, M', duration: 'Istantanea', pageRef: 'Manuale del Giocatore 2024 (PHB) • Pag. 274', desc: 'Una striscia luminosa sfreccia dal tuo indice verso un punto a tua scelta entro gittata e poi esplode con un basso boato in una deflagrazione di fiamme. Ogni creatura in una Sfera con raggio di 6 metri centrata su quel punto effettua un Tiro Salvezza su Destrezza, subendo 8d6 danni da fuoco se fallisce o la metà dei danni se riesce.\n\nUsando uno Slot di Livello Superiore: I danni aumentano di 1d6 per ogni livello dello slot superiore al 3°.' }
    }
  }
};
// ============================================================================
// SOTTOCLASSI UFFICIALI D&D 5.5E (PHB 2024) - AGGIUNTA IN CODA AL COMPENDIO
// ============================================================================
(function attachOfficial2024Subclasses() {
  const comp = window.DND_COMPENDIUM_2024;
  if (!comp || !comp.classes) return;

  const subclassesByClass = {
    barbaro: {
      berserker: {
        name: { it: 'Berserker', en: 'Path of the Berserker' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Frenesia', desc: 'Durante l\'Ira, se usi l\'azione Attacco puoi effettuare un attacco aggiuntivo con arma o senz\'armi come Azione Bonus infliggendo danni extra in d6 pari ai dadi Rabbia.' },
          { level: 6, name: 'Mente Indomita', desc: 'Se fallisci un tiro salvezza su Saggezza o Carisma mentre sei in Ira, puoi ripeterlo e devi usare il nuovo risultato.' },
          { level: 10, name: 'Rappresaglia', desc: 'Quando subisci danni da una creatura entro 1,5 m da te, puoi usare la tua Reazione per effettuare un attacco con arma o senz\'armi contro di essa.' },
          { level: 14, name: 'Presenza Intimidatoria', desc: 'Azione Bonus: costringi le creature entro 9 m a un TS Saggezza o subiscono la condizione Spaventato.' }
        ]
      },
      cuore_selvaggio: {
        name: { it: 'Cuore Selvaggio', en: 'Path of the Wild Heart' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Istinti Animali', desc: 'Scegli un istinto (Orso, Aquila o Lupo) legato all\'Ira per ottenere resistenze, movimento/vantaggio o supporto agli alleati.' },
          { level: 6, name: 'Aspetto della Bestia', desc: 'Ottieni un beneficio permanente legato a una bestia.' },
          { level: 10, name: 'Parlare con gli Animali', desc: 'Puoi lanciare Parlare con gli Animali come rituale.' },
          { level: 14, name: 'Potere della Natura', desc: 'Potenzia l\'effetto del tuo Istinto Animale durante l\'Ira.' }
        ]
      },
      albero_del_mondo: {
        name: { it: 'Albero del Mondo', en: 'Path of the World Tree' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Vitalità dell\'Albero & Rami dell\'Albero', desc: 'Conferisci Punti Ferita Temporanei in Ira e puoi usare la Reazione per avvicinare creature entro 9 m riducendone la velocità a 0.' },
          { level: 6, name: 'Battering Roots', desc: 'Le armi da mischia con proprietà Pesante o Versatile ottengono benefici tattici extra.' },
          { level: 10, name: 'Viaggio tra i Rami', desc: 'Azione Bonus durante l\'Ira: ti teletrasporti fino a 18 m e puoi portare con te un alleato consenziente.' },
          { level: 14, name: 'Radici del Mondo', desc: 'Estendi la portata e i benefici del teletrasporto e dei rami dell\'Albero del Mondo.' }
        ]
      },
      zelota: {
        name: { it: 'Zelota', en: 'Path of the Zealot' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Furia Divina & Guerriero degli Dei', desc: 'Danni extra necrotici o radianti 1/turno in Ira; puoi curarti con Azione Bonus e gli incantesimi di resurrezione su di te non richiedono materiali.' },
          { level: 6, name: 'Fanatismo', desc: 'Una volta per Ira, se fallisci un tiro salvezza, puoi ripeterlo con Vantaggio.' },
          { level: 10, name: 'Presenza Zelante', desc: 'Azione Bonus: concedi Vantaggio ai tiri per colpire e ai TS a un numero di alleati pari al modificatore di Carisma.' },
          { level: 14, name: 'Furia Oltre la Morte', desc: 'Mentre sei in Ira, non muori a 0 PF finché l\'Ira non termina.' }
        ]
      }
    },
    bardo: {
      danza: {
        name: { it: 'Collegio della Danza', en: 'College of Dance' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Agilità Danzante', desc: 'Senza armatura e senza scudo, CA 10 + DES + COS (o CAR), velocità aumentata e uso di Ispirazione Bardica per ridurre danni o muoverti.' },
          { level: 6, name: 'Colpi Danzanti', desc: 'Colpi senz\'armi agili e spostamenti extra.' },
          { level: 14, name: 'Danze Principali', desc: 'Potenziamenti avanzati di movimento, reazione e Ispirazione Bardica.' }
        ]
      },
      incanto: {
        name: { it: 'Collegio dell\'Incanto', en: 'College of Glamour' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Mantello dell\'Ispirazione', desc: 'Azione Bonus: spendi Ispirazione Bardica per dare PF temporanei agli alleati e permettere loro di muoversi senza provocare attacchi di opportunità.' },
          { level: 6, name: 'Maestria Ammaliatrice', desc: 'Lanci Comando senza slot con Ispirazione Bardica e i bersagli hanno svantaggio al TS.' },
          { level: 14, name: 'Maestria Ammaliatrice Superiore', desc: 'Mantello dell\'Ispirazione e incantesimi di ammaliamento ancora più efficaci.' }
        ]
      },
      sapienza: {
        name: { it: 'Collegio della Sapienza', en: 'College of Lore' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Parole Taglienti', desc: 'Reazione: sottrai il dado di Ispirazione Bardica al tiro per colpire, danno o prova di una creatura entro 18 m.' },
          { level: 6, name: 'Segreti Magici', desc: 'Aggiungi incantesimi di altre liste alla tua lista di incantesimi preparati.' },
          { level: 14, name: 'Competenza Impareggiabile', desc: 'Puoi aggiungere un dado di Ispirazione Bardica alle tue prove di caratteristica.' }
        ]
      },
      valore: {
        name: { it: 'Collegio del Valore', en: 'College of Valor' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Ispirazione da Combattimento', desc: 'Gli alleati possono usare il dado di Ispirazione Bardica per aumentare il danno di un attacco o la CA contro un colpo.' },
          { level: 6, name: 'Attacco Extra', desc: 'Due attacchi con l\'azione Attacco; puoi sostituire uno degli attacchi con un Trucchetto.' },
          { level: 14, name: 'Magia di Battaglia', desc: 'Quando lanci un incantesimo da 1 Azione, puoi effettuare un attacco con arma come Azione Bonus.' }
        ]
      }
    },
    chierico: {
      vita: {
        name: { it: 'Dominio della Vita', en: 'Life Domain' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Discepolo della Vita & Guarigione Conservativa', desc: 'Incantesimi di cura di 1°+ liv. curano 2 + livello incantesimo extra; curando un alleato recuperi anche tu PF.' },
          { level: 6, name: 'Benedetto Guaritore', desc: 'Benefici aggiuntivi di protezione/recupero con gli incantesimi di cura.' },
          { level: 17, name: 'Guarigione Suprema', desc: 'Massimizzi i dadi di guarigione nelle condizioni previste.' }
        ]
      },
      luce: {
        name: { it: 'Dominio della Luce', en: 'Light Domain' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Bagliore Protettivo & Radianza dell\'Alba', desc: 'Reazione per imporre Svantaggio a un attacco entro 9 m; Azione per luce radiante ad area (TS Costituzione).' },
          { level: 6, name: 'Bagliore Migliorato', desc: 'Usa Bagliore Protettivo anche per proteggere gli alleati.' },
          { level: 17, name: 'Corona di Luce', desc: 'Emani luce intensa con danni radianti/fuoco e svantaggio ai TS nemici contro fuoco o luce.' }
        ]
      },
      inganno: {
        name: { it: 'Dominio dell\'Inganno', en: 'Trickery Domain' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Benedizione del Trickster & Invocare il Duplicato', desc: 'Vantaggio a Furtività; crei un duplicato illusorio da cui lanciare incantesimi e ottenere Vantaggio in mischia.' },
          { level: 6, name: 'Colpo del Duplicato', desc: 'Danni extra quando attacchi mentre il duplicato è attivo.' },
          { level: 17, name: 'Duplicato Migliorato', desc: 'Effetti di inganno e duplicati potenziati.' }
        ]
      },
      guerra: {
        name: { it: 'Dominio della Guerra', en: 'War Domain' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Sacerdote di Guerra & Colpo Guidato', desc: 'Attacco con Azione Bonus (SAG volte/Riposo Lungo) e bonus per trasformare un mancato in colpo.' },
          { level: 6, name: 'Benedizione del Dio della Guerra', desc: 'Concedi Colpo Guidato anche agli alleati.' },
          { level: 17, name: 'Avatar della Battaglia', desc: 'Resistenza ai danni contundenti, perforanti e taglienti da attacchi non magici.' }
        ]
      }
    },
    druido: {
      terra: {
        name: { it: 'Circolo della Terra', en: 'Circle of the Land' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Incantesimi del Circolo & Recupero Naturale', desc: 'Incantesimi tematici per ambiente e recupero slot su Riposo Breve con effetti elementali/cura.' },
          { level: 6, name: 'Passo nella Terra', desc: 'Nessun costo extra in terreno difficile/vegetazione e vantaggio ai TS contro veleni/piante.' },
          { level: 10, name: 'Guardiano della Terra', desc: 'Resistenza al tipo di danno del tuo ambiente.' },
          { level: 14, name: 'Santuario della Natura', desc: 'Le creature ostili devono superare un TS per attaccarti o bersagliarti.' }
        ]
      },
      luna: {
        name: { it: 'Circolo della Luna', en: 'Circle of the Moon' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Forma Selvatica Lunare', desc: 'Forma Selvatica come Azione Bonus, GS superiore e PF temporanei.' },
          { level: 6, name: 'Attacchi Magici Migliorati', desc: 'Attacchi in forma animale con danni extra radianti.' },
          { level: 10, name: 'Forma Selvatica Avanzata', desc: 'Trasformazioni più potenti e versatili.' },
          { level: 14, name: 'Maestria Lunare', desc: 'Trasformazioni continue e resistenza ai danni.' }
        ]
      },
      mare: {
        name: { it: 'Circolo del Mare', en: 'Circle of the Sea' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Ira del Mare', desc: 'Aura marina con danni da freddo/fulmine o spinta (TS Costituzione).' },
          { level: 6, name: 'Velocità Acquatica', desc: 'Velocità di nuoto e respirazione sott\'acqua.' },
          { level: 10, name: 'Tempesta del Mare', desc: 'Danni e mobilità legati all\'acqua e alla tempesta potenziati.' },
          { level: 14, name: 'Signore delle Onde', desc: 'Controllo avanzato degli effetti acquatici e difensivi.' }
        ]
      },
      stelle: {
        name: { it: 'Circolo delle Stelle', en: 'Circle of the Stars' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Carta Astrale & Forma Stellare', desc: 'Forma Stellare (Arciere, Calice o Drago) con Azione Bonus per attacchi radianti, cure extra o concentrazione solida.' },
          { level: 6, name: 'Presagi Cosmici', desc: 'Dadi di Presagio con Reazione per aiutare o ostacolare tiri di d20.' },
          { level: 10, name: 'Costellazioni Lucenti', desc: 'Potenzia Arciere, Calice e Drago con dadi aggiuntivi e volo.' },
          { level: 14, name: 'Pieno Cielo Stellato', desc: 'Combinazione avanzata delle costellazioni e resistenza ai danni.' }
        ]
      }
    },
    guerriero: {
      maestro_battaglia: {
        name: { it: 'Maestro di Battaglia', en: 'Battle Master' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Manovre & Dadi di Superiorità', desc: 'Manovre tattiche e Dadi di Superiorità per aggiungere effetti e danni agli attacchi.' },
          { level: 7, name: 'Conoscere il Nemico', desc: 'Osservando una creatura scopri informazioni sulle sue capacità marziali.' },
          { level: 10, name: 'Superiorità Migliorata', desc: 'I Dadi di Superiorità aumentano di taglia.' },
          { level: 15, name: 'Impareggiabile', desc: 'Recuperi 1 Dado di Superiorità se inizi l\'iniziativa senza averne.' }
        ]
      },
      campione: {
        name: { it: 'Campione', en: 'Champion' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Critico Migliorato & Atleta Straordinario', desc: 'Colpo critico su 19-20; Vantaggio a Iniziativa e Atletica.' },
          { level: 7, name: 'Stile di Combattimento Aggiuntivo', desc: 'Ottieni un secondo Stile di Combattimento.' },
          { level: 10, name: 'Difesa Atletica / Tenacia', desc: 'Benefici difensivi extra.' },
          { level: 15, name: 'Critico Superiore', desc: 'Colpo critico con 18-20.' }
        ]
      },
      cavaliere_mistico: {
        name: { it: 'Cavaliere Mistico', en: 'Eldritch Knight' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Incantesimi del Cavaliere Mistico & Arma Vincolata', desc: 'Incantesimi arcani e legame con fino a due armi.' },
          { level: 7, name: 'Magia da Guerra', desc: 'Sostituisci un attacco dell\'azione Attacco con un Trucchetto.' },
          { level: 10, name: 'Colpo Mistico', desc: 'Colpire con un\'arma rende il bersaglio più vulnerabile al tuo prossimo incantesimo.' },
          { level: 15, name: 'Carica Arcana', desc: 'Teletrasporto fino a 9 m quando usi Azione Impetuosa.' }
        ]
      },
      guerriero_psionico: {
        name: { it: 'Guerriero Psionico', en: 'Psi Warrior' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Energia Psionica', desc: 'Dadi di Energia Psionica per colpi psionici, protezione e movimento telecinetico.' },
          { level: 7, name: 'Spinta Telecinetica', desc: 'Sposti creature o oggetti con la mente e puoi volare brevemente.' },
          { level: 10, name: 'Guardia Mentale', desc: 'Protezione contro danni psionici e condizioni mentali.' },
          { level: 15, name: 'Padronanza Psionica', desc: 'Poteri psionici avanzati.' }
        ]
      }
    },
    monaco: {
      misericordia: {
        name: { it: 'Guerriero della Misericordia', en: 'Warrior of Mercy' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Mano Guaritrice & Mano Nociva', desc: 'Spendi Punti Focus per curare con un tocco o infliggere danni necrotici extra.' },
          { level: 6, name: 'Guarigione del Medico', desc: 'Potenzia le cure e rimuovi condizioni come Avvelenato, Paralizzato o Stordito.' },
          { level: 11, name: 'Mano della Misericordia', desc: 'Uso più efficiente di Mano Guaritrice e Mano Nociva.' },
          { level: 17, name: 'Mano della Morte Definitiva', desc: 'Effetto potente su un bersaglio ferito.' }
        ]
      },
      ombra: {
        name: { it: 'Guerriero dell\'Ombra', en: 'Warrior of the Shadow' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Arti dell\'Ombra', desc: 'Lanci Oscurità con Punti Focus e hai Scurovisione.' },
          { level: 6, name: 'Passo nell\'Ombra', desc: 'Azione Bonus: ti teletrasporti tra ombre entro 18 m con Vantaggio al prossimo attacco in mischia.' },
          { level: 11, name: 'Mantello d\'Ombra', desc: 'Invisibilità in luce fioca o buio.' },
          { level: 17, name: 'Opportunità nell\'Ombra', desc: 'Attacchi di opportunità con i poteri d\'ombra.' }
        ]
      },
      elementi: {
        name: { it: 'Guerriero degli Elementi', en: 'Warrior of the Elements' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Sintonia Elementale', desc: 'Portata estesa e danni elementali (fuoco, freddo, fulmine, tuono) con gli attacchi senz\'armi.' },
          { level: 6, name: 'Falcata Elementale', desc: 'Velocità di volo durante i poteri elementali.' },
          { level: 11, name: 'Avanzamento Elementale', desc: 'Resistenze elementali e attacchi ad area/spinta.' },
          { level: 17, name: 'Forma Elementale', desc: 'Trasformazione o aura elementale avanzata.' }
        ]
      },
      mano_aperta: {
        name: { it: 'Guerriero della Mano Aperta', en: 'Warrior of the Open Hand' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Tecnica della Mano Aperta', desc: 'Con Raffiche di Colpi puoi buttare Prono, spingere o impedire reazioni al bersaglio.' },
          { level: 6, name: 'Integrità Corporea', desc: 'Azione per recuperare PF pari a un multiplo del livello da Monaco.' },
          { level: 11, name: 'Tranquillità', desc: 'Beneficio simile a Santuario attivo su di te.' },
          { level: 17, name: 'Palmo Vibrante', desc: 'Vibrazioni letali su un bersaglio colpito.' }
        ]
      }
    },
    paladino: {
      devozione: {
        name: { it: 'Giuramento di Devozione', en: 'Oath of Devotion' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Arma Sacra', desc: 'Con Incanalare Divinità infondi un\'arma di luce radiante e aggiungi il modificatore di Carisma al tiro per colpire.' },
          { level: 7, name: 'Aura di Devozione', desc: 'Tu e gli alleati vicini siete immuni alla condizione Affascinato.' },
          { level: 15, name: 'Pura Devozione', desc: 'Protezione dal Male e dal Bene attiva.' },
          { level: 20, name: 'Campione Santo', desc: 'Luce solare e benefici difensivi/radianti.' }
        ]
      },
      gloria: {
        name: { it: 'Giuramento di Gloria', en: 'Oath of Glory' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Atletica Esaltante & Colpo Ispiratore', desc: 'Prove fisiche potenziate e PF temporanei agli alleati con Incanalare Divinità.' },
          { level: 7, name: 'Aura di Alacrità', desc: 'Velocità aumentata per te e gli alleati vicini.' },
          { level: 15, name: 'Difesa Gloriosa', desc: 'Reazione per aumentare la CA tua o di un alleato colpito.' },
          { level: 20, name: 'Leggenda Vivente', desc: 'Trasformazione gloriosa con Vantaggio e bonus eroici.' }
        ]
      },
      antichi: {
        name: { it: 'Giuramento degli Antichi', en: 'Oath of the Ancients' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Ira della Natura', desc: 'Con Incanalare Divinità vincoli le creature con radici o effetti naturali.' },
          { level: 7, name: 'Aura di Protezione Magica', desc: 'Resistenza ai danni da incantesimo per te e gli alleati vicini.' },
          { level: 15, name: 'Sentinella Immortale', desc: 'Resti in piedi a 1 PF quando scendi a 0 PF (1/Riposo Lungo).' },
          { level: 20, name: 'Signore Antico', desc: 'Aura di energia naturale e rigenerazione.' }
        ]
      },
      vendetta: {
        name: { it: 'Giuramento di Vendetta', en: 'Oath of Vengeance' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Voto di Castigo', desc: 'Azione Bonus con Incanalare Divinità: Vantaggio ai tiri per colpire contro una creatura entro 3 m per 1 minuto.' },
          { level: 7, name: 'Vendicatore Implacabile', desc: 'Dopo un attacco di opportunità colpito puoi muoverti fino a metà velocità senza provocare attacchi.' },
          { level: 15, name: 'Anima della Vendetta', desc: 'Reazione per attaccare chi attacca il bersaglio del tuo Voto.' },
          { level: 20, name: 'Angelo della Vendetta', desc: 'Ali e aura che impongono Spaventato ai nemici.' }
        ]
      }
    },
    ranger: {
      signore_bestie: {
        name: { it: 'Signore delle Bestie', en: 'Beast Master' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Compagno Primordiale', desc: 'Bestia (Cielo, Terra o Mare) che agisce su tua indicazione.' },
          { level: 7, name: 'Addestramento Eccezionale', desc: 'Attacchi magici del compagno e azioni bonus di Schivata/Corsa/Disimpegno.' },
          { level: 11, name: 'Furia Bestiale', desc: 'Il compagno può attaccare più volte quando usa l\'azione Attacco.' },
          { level: 15, name: 'Condivisione degli Incantesimi', desc: 'Estendi ai compagno gli incantesimi lanciati su di te.' }
        ]
      },
      ramingo_fatato: {
        name: { it: 'Ramingo Fatato', en: 'Fey Wanderer' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Colpi Fatati & Benedizione Fatata', desc: 'Danni psichici extra con gli attacchi e modificatore di Saggezza alle prove di Carisma.' },
          { level: 7, name: 'Dono Fatato', desc: 'Vantaggio ai TS contro Affascinato e Spaventato.' },
          { level: 11, name: 'Rinforzi Fatati', desc: 'Incantesimi di evocazione e potenziamento degli attacchi.' },
          { level: 15, name: 'Camminatore Fatato', desc: 'Teletrasporto e viaggio con gli alleati.' }
        ]
      },
      cacciatore_ombra: {
        name: { it: 'Cacciatore nell\'Ombra', en: 'Gloom Stalker' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Predatore dell\'Ombra', desc: 'Saggezza all\'Iniziativa, movimento extra nel primo round e attacco extra con danni psichici.' },
          { level: 7, name: 'Volontà d\'Acciaio', desc: 'Competenza o protezione extra nei TS su Saggezza.' },
          { level: 11, name: 'Colpo dell\'Inseguitore', desc: 'Ripeti un attacco mancato o infliggi danni extra.' },
          { level: 15, name: 'Schivata D\'Ombra', desc: 'Reazione per resistenza ai danni da attacchi.' }
        ]
      },
      cacciatore: {
        name: { it: 'Cacciatore', en: 'Hunter' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Preda del Cacciatore', desc: 'Scegli un tratto come Sterminatore di Colossi o Assassino di Orde per danni o attacchi extra.' },
          { level: 7, name: 'Tattiche Difensive', desc: 'Difesa Multiattacco o Schivata Straordinaria.' },
          { level: 11, name: 'Multiattacco', desc: 'Attacchi ad area contro gruppi di nemici vicini.' },
          { level: 15, name: 'Difesa Superiore del Cacciatore', desc: 'Resistenza o schivata avanzata.' }
        ]
      }
    },
    ladro: {
      furfante: {
        name: { it: 'Furfante', en: 'Thief' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Mani Veloci & Lavoro di Seconda Storia', desc: 'Azione Bonus per Scassinare, Disarmare Trappole, Borseggiare, Utilizzare o usare oggetti magici; velocità di scalata pari alla velocità.' },
          { level: 9, name: 'Furtività Suprema', desc: 'Nuovo effetto di Colpo Scaltro per restare nascosto dopo aver attaccato da copertura.' },
          { level: 13, name: 'Usare Oggetti Magici', desc: 'Fino a 4 oggetti magici sintonizzati e uso potenziato di pergamene/cariche.' },
          { level: 17, name: 'Riflessi del Ladro', desc: 'Due turni nel primo round di combattimento (a Iniziativa e a Iniziativa - 10).' }
        ]
      },
      assassino: {
        name: { it: 'Assassino', en: 'Assassin' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Assassino', desc: 'Vantaggio ai tiri per colpire contro chi non ha ancora agito e danni extra di Attacco Furtivo nel primo round.' },
          { level: 9, name: 'Competenza nell\'Infiltrazione', desc: 'Identità, falsificazioni e infiltrazione rapida.' },
          { level: 13, name: 'Avvelenare le Armi', desc: 'Danni da veleno extra sulle armi.' },
          { level: 17, name: 'Colpo Mortale', desc: 'Nel primo round il bersaglio colpito può subire il raddoppio dei danni dell\'attacco.' }
        ]
      },
      lama_anima: {
        name: { it: 'Lama d\'Anima', en: 'Soulknife' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Potere Psionico & Lame Psichiche', desc: 'Lame psioniche per attacchi a distanza/mischia (danni psichici) e Dadi di Energia Psionica.' },
          { level: 9, name: 'Teletrasporto dell\'Anima', desc: 'Ti teletrasporti lanciando una lama psichica.' },
          { level: 13, name: 'Velare l\'Anima', desc: 'Invisibilità spendendo Energia Psionica.' },
          { level: 17, name: 'Rabbia Psichica', desc: 'Danni psichici ed efficacia delle lame potenziati.' }
        ]
      },
      mistificatore_arcano: {
        name: { it: 'Mistificatore Arcano', en: 'Arcane Trickster' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Incantesimi & Mano Magica Ingannatrice', desc: 'Incantesimi da Mago (Intelligenza) e Mano Magica con azioni a distanza.' },
          { level: 9, name: 'Agguato Magico', desc: 'Se sei nascosto quando lanci un incantesimo, i bersagli hanno svantaggio al TS.' },
          { level: 13, name: 'Ingannatore Versatile', desc: 'Usa Mano Magica per distrarre i nemici e ottenere Vantaggio.' },
          { level: 17, name: 'Ladronerie con Incantesimi', desc: 'Maggiore flessibilità nell\'uso degli incantesimi.' }
        ]
      }
    },
    stregone: {
      aberrante: {
        name: { it: 'Stregoneria Aberrante', en: 'Aberrant Sorcery' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Mente Telepatica & Incantesimi Psionici', desc: 'Telepatia e incantesimi psionici/aberranti lanciabili con Punti Stregoneria.' },
          { level: 6, name: 'Difese Psioniche', desc: 'Resistenza ai danni psichici e vantaggio ai TS contro Affascinato o Spaventato.' },
          { level: 14, name: 'Rivelazione Astrale', desc: 'Volo o sensi aberranti.' },
          { level: 18, name: 'Deformazione della Realtà', desc: 'Effetti avanzati di alterazione dello spazio e dei bersagli.' }
        ]
      },
      meccanica: {
        name: { it: 'Stregoneria Meccanica', en: 'Clockwork Sorcery' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Incantesimi Meccanici & Ripristino dell\'Equilibrio', desc: 'Incantesimi legati all\'ordine e annullamento di Vantaggio/Svantaggio.' },
          { level: 6, name: 'Bastione dell\'Ordine', desc: 'Barriera di dadi che assorbe danni.' },
          { level: 14, name: 'Trance dell\'Ordine', desc: 'I tiri di d20 contano almeno come 10 per 1 minuto.' },
          { level: 18, name: 'Cavalcata dell\'Ordine', desc: 'Evocazioni e controllo dell\'ordine.' }
        ]
      },
      draconica: {
        name: { it: 'Stregoneria Draconica', en: 'Draconic Sorcery' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Resilienza Draconica', desc: 'PF massimi aumentati e CA base draconica senza armatura (10 + DES + CAR).' },
          { level: 6, name: 'Affinità Elementale', desc: 'Carisma ai danni di un incantesimo del tuo tipo draconico.' },
          { level: 14, name: 'Ali di Drago', desc: 'Azione Bonus per spiegare ali di drago e volare.' },
          { level: 18, name: 'Presenza Draconica', desc: 'Aura che impone Affascinato o Spaventato.' }
        ]
      },
      selvatica: {
        name: { it: 'Magia Selvatica', en: 'Wild Magic' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Stregoneria Selvatica & Ondata di Fortuna', desc: 'Effetti della Tabella della Magia Selvatica e +1d4 a tiri di d20.' },
          { level: 6, name: 'Piega Fortuna', desc: 'Reazione per aggiungere o sottrarre 2d4 a un tiro di un\'altra creatura.' },
          { level: 14, name: 'Caos Controllato', desc: 'Tiri due volte sulla tabella e scegli il risultato.' },
          { level: 18, name: 'Sovraccarico Magico', desc: 'Effetti caotici e danni extra.' }
        ]
      }
    },
    warlock: {
      arcifata: {
        name: { it: 'Patrono Arcifata', en: 'Archfey Patron' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Incantesimi dell\'Arcifata & Passi Fatati', desc: 'Incantesimi incantevoli/illusori e teletrasporto con effetti extra.' },
          { level: 6, name: 'Difesa Nebbiosa', desc: 'Reazione per teletrasportarti e diventare invisibile.' },
          { level: 10, name: 'Fascino Fatato', desc: 'Protezione da Affascinato e capacità di ammaliare.' },
          { level: 14, name: 'Delirio Oscuro', desc: 'Intrappoli una creatura in un\'illusione onirica.' }
        ]
      },
      celestiale: {
        name: { it: 'Patrono Celestiale', en: 'Celestial Patron' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Luce Guaritrice', desc: 'Riserva di dadi per curare creature entro 18 m come Azione Bonus.' },
          { level: 6, name: 'Anima Radiante', desc: 'Resistenza ai danni radianti e danni extra radianti/da fuoco.' },
          { level: 10, name: 'Resilienza Celestiale', desc: 'PF temporanei dopo un Riposo Breve o Lungo.' },
          { level: 14, name: 'Vendetta Bruciante', desc: 'Ti rialzi a 0 PF infliggendo danni radianti.' }
        ]
      },
      immondo: {
        name: { it: 'Patrono Immondo', en: 'Fiend Patron' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Benedizione del Signore dei Demoni / Diavoli', desc: 'PF temporanei pari a CAR + livello da Warlock riducendo una creatura ostile a 0 PF.' },
          { level: 6, name: 'Fortuna degli Inferi', desc: 'Aggiungi 1d10 a una prova di caratteristica o un tiro salvezza.' },
          { level: 10, name: 'Resistenza Immonda', desc: 'Resistenza a un tipo di danno scelto dopo ogni Riposo.' },
          { level: 14, name: 'Scagliare all\'Inferno', desc: 'Spedisci il bersaglio colpito attraverso i piani per danni psichici.' }
        ]
      },
      grand_antico: {
        name: { it: 'Patrono Grand\'Antico', en: 'Great Old One Patron' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Risveglio della Mente', desc: 'Telepatia avanzata e lancio discreto di incantesimi di ammaliamento/illusione.' },
          { level: 6, name: 'Scudo Psichico', desc: 'Resistenza ai danni psichici e protezione contro la lettura del pensiero.' },
          { level: 10, name: 'Difesa Psionica', desc: 'Rifletti o riduci i danni psichici subiti.' },
          { level: 14, name: 'Dominio Mentale', desc: 'Assoggetti una creatura incantata.' }
        ]
      }
    },
    mago: {
      abiuratore: {
        name: { it: 'Abiuratore', en: 'Abjurer' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Guardia Arcana', desc: 'Scudo magico di PF che assorbe i danni subiti prima dei tuoi PF.' },
          { level: 6, name: 'Guardia Proiettata', desc: 'Reazione per assorbire danni subiti da un alleato vicino.' },
          { level: 10, name: 'Abiurazione Migliorata', desc: 'Bonus di Competenza alle prove per Dissolvi Magie o Controincantesimo.' },
          { level: 14, name: 'Resistenza agli Incantesimi', desc: 'Vantaggio ai TS contro incantesimi e resistenza ai danni degli incantesimi.' }
        ]
      },
      divinatore: {
        name: { it: 'Divinatore', en: 'Diviner' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Presagio', desc: 'Dadi di Presagio dopo un Riposo Lungo per sostituire tiri di d20.' },
          { level: 6, name: 'Divinazione Esperta', desc: 'Recuperi slot incantesimo lanciando incantesimi di Divinazione.' },
          { level: 10, name: 'Presagio Superiore', desc: 'Dado di Presagio aggiuntivo.' },
          { level: 14, name: 'Terza Visione', desc: 'Sensi divinatorii speciali come Visione del Vero o Scurovisione.' }
        ]
      },
      invocatore: {
        name: { it: 'Invocatore', en: 'Evoker' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Modellare Incantesimi', desc: 'Proteggi creature dagli effetti d\'area dei tuoi incantesimi di Invocazione.' },
          { level: 6, name: 'Trucchetto Potente', desc: 'I bersagli che superano il TS contro un tuo trucchetto subiscono comunque metà danno.' },
          { level: 10, name: 'Invocazione Potenziata', desc: 'Intelligenza ai danni di un incantesimo di Invocazione.' },
          { level: 14, name: 'Invocazioni Dominanti', desc: 'Danni massimizzati su determinati incantesimi di Invocazione.' }
        ]
      },
      illusionista: {
        name: { it: 'Illusionista', en: 'Illusionist' },
        pageRef: 'Manuale del Giocatore 2024 (PHB)',
        features: [
          { level: 3, name: 'Illusione Migliorata', desc: 'Trucchetti e incantesimi di illusione migliorati.' },
          { level: 6, name: 'Illusione Malleabile', desc: 'Modifichi un incantesimo di illusione già attivo senza rilanciarlo.' },
          { level: 10, name: 'Sé Illusorio', desc: 'Reazione per creare un duplicato illusorio che assorbe un attacco.' },
          { level: 14, name: 'Realtà Illusoria', desc: 'Rendi parzialmente reale un\'illusione modellabile.' }
        ]
      }
    }
  };

  Object.entries(subclassesByClass).forEach(([clsKey, subs]) => {
    const targetKey = Object.keys(comp.classes).find((k) => k.toLowerCase() === clsKey.toLowerCase());
    if (!targetKey) return;
    comp.classes[targetKey].subclasses = {
      ...(comp.classes[targetKey].subclasses || {}),
      ...subs
    };
  });
})();
