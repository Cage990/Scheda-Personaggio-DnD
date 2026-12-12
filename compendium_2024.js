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
