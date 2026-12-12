# 🐉 Scheda Personaggio D&D 5.5e (Edizione 2024 — Layout a 4 Pagine)

Web App progressiva (PWA) bilingue (`IT / EN`) installabile su smartphone, tablet e desktop che combina l'impaginazione tattica a **4 facciate** ispirata alla scheda di Dragons' Lair con le **regole D&D 2024 (5.5e)**, compendio integrato con popup descrittivi (`ⓘ`), plancia dinamica di classe/sottoclasse, gestione multi-personaggio, salvataggio tramite **PDF Smart (`pdf-lib`)** e sincronizzazione in cloud con **Firebase Realtime Database**.

🔗 **Demo Live:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)

---

## ✨ Funzionalità Principali

* **Impaginazione Completa a 4 Pagine:**
  1. **Pagina 1 — Combattimento & Riferimento Rapido:** Caratteristiche con abilità e Tiri Salvezza raggruppati sotto la rispettiva statistica (`○` Nessuna, `●` Competenza, `◉` Maestria), Percezione e Indagare Passivi, CA con pulsante di ricalcolo `🔄`, Armature/Protezioni, Vantaggi/Resistenze/Immunità, PF, Dadi Vita, TS contro Morte, tabella **Armi & Munizioni**, **Sensi e Movimento** e **Riferimento Rapido** con caselle usi cliccabili.
  2. **Pagina 2 — Dati, Tratti & Talenti:** Competenze in armature e armi, Linguaggi, Dati anagrafici e ritratto del personaggio, più 3 sezioni strutturate e modificabili per **Tratti Razziali / Specie**, **Privilegi di Classe & Sottoclasse** e **Talenti (Origin & General Feats 2024)**.
  3. **Pagina 3 — Inventario, Pesi & Ingombro:** Tabella equipaggiamento con quantità, peso unitario, ubicazione (`Z` Zaino, `T` Tasca, `I` Indossato), Contanti (`mp, mo, me, ma, mr`), Gemme, Valori, Cavalcatura e calcolo automatico del **Carico e Ingombro** basato sulla Forza (incluso il peso delle monete: `100 monete = 1 kg`).
  4. **Pagina 4 — Plancia Dinamica di Classe & Grimorio Incantesimi:** Si adatta automaticamente a Classe e Sottoclasse mostrando la **Plancia di Classe** (con dadi risorsa interattivi e manovre 5.5e) oppure il **Grimorio & Slot Incantesimo**, con switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`).
* **Compendio D&D 5.5e, Popup `ⓘ` & Libertà Totale di Modifica:**
  * Selezionando **Classe, Livello, Sottoclasse, Razza/Specie e Background**, le sezioni previste si autocompilano automaticamente dal database Firebase (`dnd_rules_55e`), restando sempre modificabili, sostituibili o eliminabili (`×`).
  * Ogni voce aggiunta (armi, oggetti, tratti razziali, privilegi di classe, talenti, incantesimi) dispone di un pulsante **`ⓘ`** che apre un popup con la descrizione completa dal manuale, anch'essa modificabile e salvabile.
* **Calcolo Dinamico della Classe Armatura (CA):**
  * Spuntando la casella **`I` (Indossato)** su un'armatura o uno scudo nell'inventario (Pagina 3), l'app aggiorna in tempo reale la **CA** (gestendo un'armatura indossata alla volta, gli scudi cumulabili e la *Difesa Senza Armatura* per Barbaro e Monaco).
* **Multi-Personaggio, Firebase Cloud & PDF Smart (`pdf-lib`):**
  * Archivio locale + sincronizzazione automatica con **Firebase Realtime Database** (`☁️ Cloud`) per gestire più personaggi tra dispositivi diversi.
  * Esportazione e re-importazione tramite **PDF Smart** (`⬇️ PDF` / `⬆️ PDF`) con stato completo incorporato nei metadati, oltre alla stampa diretta su 4 fogli A4 (`🖨️`).

---

## 🗂️ Struttura del Progetto

```text
Scheda-Personaggio-DnD/
├── index.html      # Layout completo a 4 pagine, barre di ricerca rapida e modale popup (i)
├── style.css       # Stile pergamenato responsive, griglie 4 pagine, modale e @media print
├── app.js          # Motore regole 5.5e, compendio Firebase, calcoli CA/ingombro e PDF Smart
├── manifest.json   # Configurazione Progressive Web App (PWA)
├── sw.js           # Service Worker per cache offline (v8)
└── README.md       # Documentazione del progetto
