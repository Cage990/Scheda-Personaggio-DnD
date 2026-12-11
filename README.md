# 🐉 Scheda Personaggio D&D 5.5e (Edizione 2024)

Web App progressiva (PWA) bilingue (`IT / EN`) installabile su smartphone, tablet e desktop che riproduce il layout classico a 3 pagine della scheda personaggio di **Dungeons & Dragons**, potenziata con calcoli automatici per le **regole 2024 (5.5e)**, plancia dinamica di classe/sottoclasse e sincronizzazione con **Firebase Realtime Database**.

🔗 **Demo Live:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)

---

## ✨ Funzionalità Attuali

* **Interfaccia Bilingue Istantanea (`🇮🇹 IT` / `🇬🇧 EN`):** Selettore lingua nella barra superiore che traduce in tempo reale etichette, caratteristiche, abilità, classi, sottoclassi e riepiloghi di classe senza alterare i dati salvati del personaggio.
* **Layout Classico Fedelissimo:** Impaginazione ispirata alla scheda ufficiale a 3 pagine, ottimizzata sia per schermi desktop/iPad sia per smartphone (layout adattivo a colonna singola) e stampa pulita su fogli A4 (`🖨️ PDF`).
* **Calcoli Automatici 5.5e & Supporto 48 Sottoclassi:**
  * Modificatori di caratteristica e Bonus di Competenza in base al livello.
  * Tiri Salvezza, Dadi Vita e Punti Ferita Massimi impostati automaticamente alla scelta della Classe e aggiornati ad ogni level-up.
  * Selezione delle **48 sottoclassi ufficiali 2024** con attivazione automatica della magia per sottoclassi ibride (*Mistificatore Arcano* e *Cavaliere Mistico*).
  * Gestione a 3 stati per le 18 Abilità: *Nessuna* (`○`), *Competenza* (`●`), *Maestria / Expertise* (`◉`) e *Percezione Passiva*.
  * Calcolo automatico di CD Tiro Salvezza Incantesimi e Bonus di Attacco Incantesimi.
* **Pagina 3 Dinamica (Classe / Magia):**
  * Si adatta automaticamente a **Classe e Sottoclasse** mostrando il **Grimorio & Slot Incantesimo** per gli incantatori oppure la **Plancia di Classe** (es. Attacco Furtivo, *Azione Scaltra*, *Colpo Scaltro* e dadi risorsa cliccabili per *Ladro Soulknife / Assassino*; *Recuperare Energie* e *Dadi Superiorità* per il *Guerriero Maestro di Battaglia*; *Ira* per il *Barbaro*; *Punti Concentrazione* per il *Monaco*).
  * Include uno switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`).
* **Gestione Dati & Offline (PWA):**
  * Salvataggio automatico istantaneo in `localStorage`.
  * Esportazione e importazione completa del personaggio in formato `.json` (incluso ritratto).
  * Installabile nella schermata Home su iOS/iPadOS, Android e macOS con supporto offline tramite Service Worker.

---

## 🗂️ Struttura del Progetto

```text
Scheda-Personaggio-DnD/
├── index.html      # Struttura delle 3 pagine della scheda e controlli UI
├── style.css       # Stile pergamenato classico, layout responsive e regole @media print
├── app.js          # Motore regole D&D 5.5e, dizionario IT/EN, plancia dinamica e connettore Firebase
├── manifest.json   # Configurazione Progressive Web App (PWA)
├── sw.js           # Service Worker per cache e funzionamento offline
└── README.md       # Documentazione e stato avanzamento lavori
