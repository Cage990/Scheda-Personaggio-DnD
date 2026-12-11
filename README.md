# 🐉 Scheda Personaggio D&D 5.5e (Edizione 2024)

Web App progressiva (PWA) bilingue (`IT / EN`) installabile su smartphone, tablet e desktop che riproduce il layout classico a 3 pagine della scheda personaggio di **Dungeons & Dragons**, potenziata con calcoli automatici per le **regole 2024 (5.5e)**, plancia dinamica di classe/sottoclasse, gestione multi-personaggio e salvataggio/ricaricamento tramite **PDF Smart (`pdf-lib`)**[span_0](start_span)[span_0](end_span).

🔗 **Demo Live:** [https://cage990.github.io/Scheda-Personaggio-DnD/](https://cage990.github.io/Scheda-Personaggio-DnD/)[span_1](start_span)[span_1](end_span)

---

## ✨ Funzionalità Attuali

* **Gestione Multi-Personaggio:** Selettore rapido nella barra superiore per creare (`+ Nuovo`), salvare automaticamente, passare istantaneamente da un personaggio all'altro o eliminare (`🗑️`) più schede salvate in locale.
* **PDF Smart Ricaricabile (`⬇️ PDF` / `⬆️ PDF` con `pdf-lib`):**
  * Genera ed esporta un documento `.pdf` impaginato e stampabile con tutte le statistiche, abilità, equipaggiamento, storia e incantesimi del personaggio.
  * Incorpora silenziosamente nei metadati del PDF l'intero stato completo della scheda (inclusi competenze, dadi risorsa, note e ritratto): ricaricando quel file PDF nell'app con `⬆️ PDF`, tutti i campi vengono ripopolati automaticamente per ripartire esattamente dal punto salvato.
  * Mantiene anche il tasto di stampa diretta dal browser (`🖨️`) per il layout pergamenato completo su fogli A4[span_2](start_span)[span_2](end_span).
* **Interfaccia Bilingue Istantanea (`🇮🇹 IT` / `🇬🇧 EN`):** Selettore lingua nella barra superiore che traduce in tempo reale etichette, caratteristiche, abilità, classi, sottoclassi e riepiloghi di classe senza alterare i dati salvati del personaggio[span_3](start_span)[span_3](end_span).
* **Layout Classico Fedelissimo:** Impaginazione ispirata alla scheda ufficiale a 3 pagine, ottimizzata sia per schermi desktop/iPad sia per smartphone (layout adattivo a colonna singola) e stampa pulita su fogli A4[span_4](start_span)[span_4](end_span).
* **Calcoli Automatici 5.5e & Supporto 48 Sottoclassi:**[span_5](start_span)[span_5](end_span)
  * Modificatori di caratteristica e Bonus di Competenza in base al livello[span_6](start_span)[span_6](end_span).
  * Tiri Salvezza, Dadi Vita e Punti Ferita Massimi impostati automaticamente alla scelta della Classe e aggiornati ad ogni level-up[span_7](start_span)[span_7](end_span).
  * Selezione delle **48 sottoclassi ufficiali 2024** con attivazione automatica della magia per sottoclassi ibride (*Mistificatore Arcano* e *Cavaliere Mistico*)[span_8](start_span)[span_8](end_span).
  * Gestione a 3 stati per le 18 Abilità: *Nessuna* (`○`), *Competenza* (`●`), *Maestria / Expertise* (`◉`) e *Percezione Passiva*[span_9](start_span)[span_9](end_span).
  * Calcolo automatico di CD Tiro Salvezza Incantesimi e Bonus di Attacco Incantesimi[span_10](start_span)[span_10](end_span).
* **Pagina 3 Dinamica (Classe / Magia):**[span_11](start_span)[span_11](end_span)
  * Si adatta automaticamente a **Classe e Sottoclasse** mostrando il **Grimorio & Slot Incantesimo** per gli incantatori oppure la **Plancia di Classe** (es. Attacco Furtivo, *Azione Scaltra*, *Colpo Scaltro* e dadi risorsa cliccabili per *Ladro Soulknife / Assassino*; *Recuperare Energie* e *Dadi Superiorità* per il *Guerriero Maestro di Battaglia*; *Ira* per il *Barbaro*; *Punti Concentrazione* per il *Monaco*)[span_12](start_span)[span_12](end_span).
  * Include uno switch manuale (`Auto` / `Plancia Classe` / `Incantesimi`)[span_13](start_span)[span_13](end_span).
* **Offline & Predisposizione Cloud (PWA):**
  * Salvataggio automatico istantaneo in `localStorage` con archivio multi-schede[span_14](start_span)[span_14](end_span).
  * Predisposizione per sincronizzazione con **Firebase Realtime Database** (`☁️ Cloud`)[span_15](start_span)[span_15](end_span).
  * Installabile nella schermata Home su iOS/iPadOS, Android e macOS con supporto offline completo (inclusa la libreria `pdf-lib`) tramite Service Worker[span_16](start_span)[span_16](end_span).

---

## 🗂️ Struttura del Progetto

```text
Scheda-Personaggio-DnD/
├── index.html      # Struttura delle 3 pagine, barra multi-personaggio e integrazione pdf-lib
├── style.css       # Stile pergamenato classico, layout responsive e regole @media print
├── app.js          # Motore regole D&D 5.5e, dizionario IT/EN, archivio multi-PG ed export/import PDF Smart
├── manifest.json   # Configurazione Progressive Web App (PWA)
├── sw.js           # Service Worker per cache e funzionamento offline (v6)
└── README.md       # Documentazione e stato avanzamento lavori
