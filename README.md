# 🐉 Scheda Personaggio D&D 5.5e (Edizione 2024)

Web App progressiva (PWA) installabile su smartphone, tablet e desktop che riproduce il layout classico a 3 pagine della scheda personaggio di **Dungeons & Dragons**, potenziata con calcoli automatici per le **regole 2024 (5.5e)**, plancia dinamica di classe e sincronizzazione con **Firebase Realtime Database**.

🔗 **Demo Live:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)

---

## ✨ Funzionalità Attuali

* **Layout Classico Fedelissimo:** Impaginazione ispirata alla scheda ufficiale a 3 pagine, ottimizzata sia per schermi desktop/iPad sia per smartphone (layout adattivo a colonna singola) e stampa pulita su fogli A4 (`🖨️ PDF`).
* **Calcoli Automatici 5.5e:**
  * Modificatori di caratteristica e Bonus di Competenza in base al livello.
  * Tiri Salvezza e Dadi Vita impostati automaticamente alla scelta della Classe.
  * Calcolo automatico dei Punti Ferita Massimi al cambio di livello o Costituzione.
  * Gestione a 3 stati per le 18 Abilità: *Nessuna* (`○`), *Competenza* (`●`), *Maestria / Expertise* (`◉`) e *Percezione Passiva*.
  * Calcolo automatico di CD Tiro Salvezza Incantesimi e Bonus di Attacco Incantesimi.
* **Pagina 3 Dinamica (Classe / Magia):**
  * Si adatta automaticamente alla classe selezionata mostrando il **Grimorio & Slot Incantesimo** per gli incantatori oppure la **Plancia di Classe** (es. Attacco Furtivo, *Azione Scaltra*, *Colpo Scaltro* e dadi risorsa cliccabili per il Ladro; *Recuperare Energie* per il Guerriero; *Ira* per il Barbaro; *Punti Concentrazione* per il Monaco).
  * Include uno switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`) utile per sottoclassi ibride come *Mistificatore Arcano* o *Cavaliere Mistico*.
* **Gestione Dati & Offline (PWA):**
  * Salvataggio automatico istantaneo in `localStorage`.
  * Esportazione e importazione completa del personaggio in formato `.json` (incluso ritratto).
  * Installabile nella schermata Home su iOS/iPadOS e Android con supporto offline tramite Service Worker.

---

## 🗂️ Struttura del Progetto

```text
Scheda-Personaggio-DnD/
├── index.html      # Struttura delle 3 pagine della scheda e controlli UI
├── style.css       # Stile pergamenato classico, layout responsive e regole @media print
├── app.js          # Motore regole D&D 5.5e, plancia dinamica, salvataggio e connettore Firebase
├── manifest.json   # Configurazione Progressive Web App (PWA)
├── sw.js           # Service Worker per cache e funzionamento offline
└── README.md       # Documentazione e stato avanzamento lavori
