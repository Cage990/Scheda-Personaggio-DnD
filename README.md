# Scheda Personaggio D&D 5.5e (Edizione 2024)

🔗 **Apri la Web App:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)

Web App progressiva (PWA) installabile e offline-first per creare, gestire, sincronizzare in cloud e stampare la scheda personaggio di **Dungeons & Dragons 5.5e (Manuale del Giocatore 2024)** su **4 pagine A4**, con autocompilazione completa dal compendio integrale 2024 e sincronizzazione **Firebase Realtime Database**.

---

## Caratteristiche Principali

* **Impaginazione Completa a 4 Pagine:**
  1. **Pagina 1 — Combattimento & Riferimento Rapido:** Caratteristiche con abilità e Tiri Salvezza raggruppati sotto la rispettiva statistica (`○` Nessuna, `●` Competenza, `◉` Maestria), Percezione e Indagare Passivi, CA con pulsante di ricalcolo `🔄`, Armature/Protezioni, Vantaggi/Resistenze/Immunità, PF, Dadi Vita, TS contro Morte, tabella **Armi & Munizioni**, **Sensi e Movimento** (aggiornati automaticamente dalla Specie) e **Riferimento Rapido** con caselle usi cliccabili.
  2. **Pagina 2 — Competenze, Tratti & Talenti:** Competenze in armature e armi, Linguaggi, Dati anagrafici e ritratto del personaggio, più 3 sezioni compatte per **Tratti Razziali & Specie (2024)** (scomposti voce per voce), **Privilegi di Classe & Sottoclasse** e **Talenti (Origine, Generali, Stili di Combattimento)**.
  3. **Pagina 3 — Inventario, Pesi & Ingombro:** Tabella equipaggiamento con quantità, peso unitario, ubicazione (`Z` Zaino, `T` Tasca, `I` Indossato), Contanti (`MP`, `MO`, `ME`, `MA`, `MR`), Oggetti Magici & Sintonizzazione, Tesoro e calcolo automatico del **Carico e Ingombro** basato sulla Forza (incluso il peso delle monete: `100 monete = 1 kg`).
  4. **Pagina 4 — Plancia Dinamica di Classe & Grimorio Incantesimi:** Si adatta automaticamente a Classe e Sottoclasse mostrando la **Plancia di Classe** (con dadi risorsa interattivi e manovre 5.5e) oppure il **Grimorio & Slot Incantesimo**, con switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`).

* **Compendio Integrale D&D 2024 (`compendium_2024.js`) & Autocompilazione Completa:**
  * Selezionando **Classe, Livello, Sottoclasse, Razza/Specie e Background**, l'app autocompila:
    * **Competenze** in armature, armi e strumenti;
    * **Linguaggi** iniziali e speciali di classe/specie (es. *Gergo Ladresco*, *Druidico*);
    * **Visione, Taglia e Velocità** su Pagina 1 e Pagina 2;
    * **Tratti Razziali scomposti singolarmente** (tutte le 10 Specie PHB 2024);
    * **Privilegi di Classe e Sottoclasse** e **Talenti di Origine** (tutti i 16 Background PHB 2024).
  * Ogni voce ufficiale dispone di un pulsante **`ⓘ`** che apre un popup **in sola lettura** con il testo integrale del *Manuale del Giocatore 2024 (PHB)* e il riferimento di pagina, mentre le voci personalizzate rimangono liberamente modificabili e salvabili.

* **Calcolo Dinamico della Classe Armatura (CA):**
  * Spuntando la casella **`I` (Indossato)** su un'armatura o uno scudo nell'inventario (Pagina 3), l'app aggiorna in tempo reale la **CA** (gestendo un'armatura indossata alla volta, gli scudi cumulabili e la *Difesa Senza Armatura* per Barbaro e Monaco).

* **Multi-Personaggio, Firebase Cloud & PDF Smart (`pdf-lib`):**
  * Archivio locale + sincronizzazione automatica con **Firebase Realtime Database** (`☁️ Cloud`) per creare, alternare ed eliminare definitivamente più personaggi su qualsiasi dispositivo.
  * Esportazione e re-importazione tramite **PDF Smart (`⬇️ PDF` / `⬆️ PDF`)** e stampa impaginata su 4 fogli A4 (`🖨️`).

* **PWA Installabile su Desktop e Mobile:**
  * Supporto completo per installazione come app standalone su macOS (Safari *Aggiungi al Dock*), iOS/iPadOS (*Aggiungi alla schermata Home*), Android e browser desktop con icona dedicata (`icon.png`) e cache offline tramite Service Worker.

---

## Struttura del Repository

* `index.html` — Struttura HTML5 delle 4 pagine A4, popup modale regole e metadati PWA/Apple Touch Icon.
* `style.css` — Tema pergamena classica D&D 5.5e, layout compatto multi-colonna e regole `@media print` A4.
* `compendium_2024.js` — Compendio completo del *Manuale del Giocatore 2024 (PHB)* con testi integrali e riferimenti di pagina per Specie, Classi e Background.
* `app.js` — Motore di calcolo regole 5.5e, autocompilazione, gestione multi-personaggio, PDF Smart e sync Firebase.
* `sw.js`, `manifest.json` & `icon.png` — Service Worker, manifest PWA e icona ufficiale dell'applicazione.
