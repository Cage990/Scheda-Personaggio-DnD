# 🐉 Scheda Personaggio D&D 5.5e (Edizione 2024)

Web App progressiva (PWA) bilingue (`IT / EN`) installabile su smartphone, tablet e desktop che riproduce il layout classico a 3 pagine della scheda personaggio di **Dungeons & Dragons**, potenziata con calcoli automatici per le **regole 2024 (5.5e)**, plancia dinamica di classe/sottoclasse, compendio integrato con ricerca rapida, gestione multi-personaggio, salvataggio tramite **PDF Smart (`pdf-lib`)** e sincronizzazione in cloud con **Firebase Realtime Database**[span_1](start_span)[span_1](end_span).

🔗 **Demo Live:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)[span_2](start_span)[span_2](end_span)

---

## ✨ Funzionalità Attuali

* **Compendio D&D 5.5e & Ricerca Rapida (con supporto Custom):**
  * **Attacchi & Armi (`+ Arma`):** Barra di ricerca rapida collegata al database del manuale 2024; selezionando un'arma (es. *Stocco*, *Arco Corto*, *Spadone*) vengono calcolati e compilati automaticamente **Bonus di Attacco** (Forza/Destrezza + Competenza), **Danni** e **Maestria nelle Armi** (*Vex, Nick, Topple, Graze, Push, Sap, Slow, Cleave*). Tutte le righe restano modificabili per armi custom o magiche.
  * **Equipaggiamento, Armature & Pozioni (`+ Oggetto`):** Ricerca rapida per armature, scudi, pozioni e attrezzatura; equipaggiando un'armatura o uno scudo, l'app calcola la nuova **Classe Armatura (CA)** in base alla Destrezza e propone di aggiornarla automaticamente. L'inventario rimane testo libero per aggiungere oggetti personalizzati.
  * **Autocompilazione Specie, Background & Incantesimi:** Selezione rapida con autocompilazione di velocità, tratti di Specie, competenze/talenti di Origine dei Background 2024 e grimorio incantesimi per livello (0–5°).
* **Sincronizzazione Cloud con Firebase (`☁️ Cloud`):**
  * Sincronizzazione automatica e manuale dell'intero archivio multi-personaggio con **Firebase Realtime Database**, con unione intelligente tra dispositivi diversi e download in cache locale del compendio regole (`dnd_rules_55e`) per l'uso anche offline.
* **Gestione Multi-Personaggio:**
  * Selettore rapido nella barra superiore per creare (`+ Nuovo`), salvare automaticamente, passare istantaneamente da un personaggio all'altro o eliminare (`🗑️`) più schede sincronizzate tra locale e cloud.
* **PDF Smart Ricaricabile (`⬇️ PDF` / `⬆️ PDF` con `pdf-lib`):**
  * Genera ed esporta un documento `.pdf` impaginato e stampabile con statistiche, abilità, equipaggiamento, storia e incantesimi del personaggio.
  * Incorpora nei metadati del PDF l'intero stato completo della scheda (inclusi competenze, dadi risorsa, note e ritratto): ricaricando quel file nell'app con `⬆️ PDF`, tutti i campi vengono ripopolati automaticamente.
  * Include anche la stampa diretta dal browser (`🖨️`) per il layout pergamenato completo su fogli A4[span_3](start_span)[span_3](end_span).
* **Interfaccia Bilingue Istantanea (`🇮🇹 IT` / `🇬🇧 EN`):**
  * Traduce in tempo reale etichette, caratteristiche, abilità, classi, sottoclassi, riepiloghi e voci del compendio senza alterare i dati salvati del personaggio[span_4](start_span)[span_4](end_span).
* **Calcoli Automatici 5.5e & Supporto 48 Sottoclassi:**[span_5](start_span)[span_5](end_span)
  * Modificatori di caratteristica, Bonus di Competenza, Tiri Salvezza, Dadi Vita e Punti Ferita Massimi aggiornati automaticamente ad ogni level-up[span_6](start_span)[span_6](end_span).
  * Selezione delle **48 sottoclassi ufficiali 2024** con attivazione automatica della magia per sottoclassi ibride (*Mistificatore Arcano* e *Cavaliere Mistico*)[span_7](start_span)[span_7](end_span).
  * Gestione a 3 stati per le 18 Abilità: *Nessuna* (`○`), *Competenza* (`●`), *Maestria / Expertise* (`◉`) e *Percezione Passiva*[span_8](start_span)[span_8](end_span).
* **Pagina 3 Dinamica (Classe / Magia):**[span_9](start_span)[span_9](end_span)
  * Si adatta automaticamente a **Classe e Sottoclasse** mostrando il **Grimorio & Slot Incantesimo** oppure la **Plancia di Classe** con dadi risorsa cliccabili e switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`)[span_10](start_span)[span_10](end_span).

---

## 🗂️ Struttura del Progetto

```text
Scheda-Personaggio-DnD/
├── index.html      # Struttura delle 3 pagine, barre di ricerca rapida, multi-PG e pdf-lib
├── style.css       # Stile pergamenato classico, layout responsive, picker UI e @media print
├── app.js          # Motore regole D&D 5.5e, compendio Firebase, multi-PG ed export/import PDF Smart
├── manifest.json   # Configurazione Progressive Web App (PWA)
├── sw.js           # Service Worker per cache e funzionamento offline
└── README.md       # Documentazione e stato avanzamento lavori
