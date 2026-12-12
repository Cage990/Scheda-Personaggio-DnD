/* ==========================================================================
   APP.JS - Scheda Personaggio D&D 5.5e (Edizione 2024)
   Allineato a index.html + COMPENDIUM_2024 + Firebase Realtime Database
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. REGISTRO DI DEBUG (AppLogger)
     ------------------------------------------------------------------------ */
  const MAX_LOG_ENTRIES = 1500;
  const LOG_STORAGE_KEY = "dnd55_debug_log_v1";

  const AppLogger = {
    entries: [],
    sessionId: "sess_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7),
    startedAt: new Date().toISOString(),

    init() {
      try {
        const raw = localStorage.getItem(LOG_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.entries = parsed.slice(-MAX_LOG_ENTRIES);
          }
        }
      } catch (_) {
        this.entries = [];
      }

      this.log("INFO", "SYSTEM", "Sessione registro avviata", {
        sessionId: this.sessionId,
        userAgent: navigator.userAgent,
        url: window.location.href
      });

      window.addEventListener("error", (ev) => {
        this.log("ERROR", "GLOBAL_ERROR", ev.message || "Errore JavaScript non gestito", {
          filename: ev.filename || "",
          lineno: ev.lineno || 0,
          colno: ev.colno || 0
        });
      });

      window.addEventListener("unhandledrejection", (ev) => {
        const reason = ev.reason && (ev.reason.stack || ev.reason.message || String(ev.reason));
        this.log("ERROR", "PROMISE_REJECTION", "Promise rifiutata non gestita", { reason });
      });
    },

    log(level, category, message, data = null) {
      const entry = {
        ts: new Date().toISOString(),
        level: String(level || "INFO").toUpperCase(),
        category: String(category || "GENERAL").toUpperCase(),
        message: String(message || ""),
        data: data !== null && data !== undefined ? safeSerialize(data) : null
      };

      this.entries.push(entry);
      if (this.entries.length > MAX_LOG_ENTRIES) {
        this.entries = this.entries.slice(-MAX_LOG_ENTRIES);
      }

      try {
        localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(this.entries));
      } catch (_) {}

      const prefix = `[${entry.level}][${entry.category}] ${entry.message}`;
      if (entry.level === "ERROR") {
        console.error(prefix, entry.data || "");
      } else if (entry.level === "WARN") {
        console.warn(prefix, entry.data || "");
      } else {
        console.log(prefix, entry.data || "");
      }
    },

    formatText() {
      const lines = [
        "========================================================================",
        "REGISTRO DI DEBUG - SCHEDA PERSONAGGIO D&D 5.5e (EDIZIONE 2024)",
        "========================================================================",
        `Sessione ID : ${this.sessionId}`,
        `Avvio        : ${this.startedAt}`,
        `Esportato il : ${new Date().toISOString()}`,
        `Voci totali  : ${this.entries.length}`,
        `Compendio    : ${window.COMPENDIUM_2024 ? (window.COMPENDIUM_2024.meta?.version || "presente") : "MANCANTE"}`,
        "========================================================================",
        ""
      ];

      for (const e of this.entries) {
        lines.push(`${e.ts} | ${e.level.padEnd(5)} | ${e.category.padEnd(14)} | ${e.message}`);
        if (e.data !== null && e.data !== undefined) {
          lines.push(`   Dettagli: ${typeof e.data === "string" ? e.data : JSON.stringify(e.data)}`);
        }
      }

      return lines.join("\n");
    },

    downloadLog() {
      try {
        this.log("INFO", "UI", "Esportazione file di registro richiesta dall'utente", {
          entriesCount: this.entries.length
        });
        const content = this.formatText();
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const a = document.createElement("a");
        a.href = url;
        a.download = `dnd55_debug_log_${stamp}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      } catch (err) {
        console.error("Errore durante il download del registro:", err);
      }
    }
  };

  window.AppLogger = AppLogger;
  AppLogger.init();

  function safeSerialize(val, depth = 0) {
    if (depth > 4) return "[MaxDepth]";
    if (val === null || typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
      return val;
    }
    if (Array.isArray(val)) {
      return val.slice(0, 50).map((item) => safeSerialize(item, depth + 1));
    }
    if (typeof val === "object") {
      const out = {};
      const keys = Object.keys(val).slice(0, 40);
      for (const k of keys) {
        try {
          out[k] = safeSerialize(val[k], depth + 1);
        } catch (_) {
          out[k] = "[Unserializable]";
        }
      }
      return out;
    }
    return String(val);
  }

  /* ------------------------------------------------------------------------
     2. COSTANTI, COMPENDIO E MODELLO DATI PERSONAGGIO
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = "dnd55_character_archive_v2";
  const ACTIVE_KEY = "dnd55_active_char_id_v2";
  const FIREBASE_BASE_URL = "https://scheda-dnd-5-5e-default-rtdb.europe-west1.firebasedatabase.app";

  const STATS = ["str", "dex", "con", "int", "wis", "cha"];
  const SKILLS = [
    { key: "acrobatics", stat: "dex" },
    { key: "animal_handling", stat: "wis" },
    { key: "arcana", stat: "int" },
    { key: "athletics", stat: "str" },
    { key: "deception", stat: "cha" },
    { key: "history", stat: "int" },
    { key: "insight", stat: "wis" },
    { key: "intimidation", stat: "cha" },
    { key: "investigation", stat: "int" },
    { key: "medicine", stat: "wis" },
    { key: "nature", stat: "int" },
    { key: "perception", stat: "wis" },
    { key: "performance", stat: "cha" },
    { key: "persuasion", stat: "cha" },
    { key: "religion", stat: "int" },
    { key: "sleight_of_hand", stat: "dex" },
    { key: "stealth", stat: "dex" },
    { key: "survival", stat: "wis" }
  ];

  const XP_TABLE = {
    1: 300, 2: 900, 3: 2700, 4: 6500, 5: 14000,
    6: 23000, 7: 34000, 8: 48000, 9: 64000, 10: 85000,
    11: 100000, 12: 120000, 13: 140000, 14: 165000, 15: 195000,
    16: 225000, 17: 265000, 18: 305000, 19: 355000, 20: "MAX"
  };

  const COMBAT_KEYWORDS = [
    "attacco", "furtivo", "astuta", "astuti", "schivata", "lame", "psichich",
    "colpo", "colpi", "impetuosa", "extra", "furia", "difesa", "parata",
    "reazione", "azione bonus", "danni", "iniziativa", "scudo", "armatura",
    "selvaggio", "robusto", "allerta", "incantatore", "concentrazione", "ritirata",
    "danno", "gittata", "d20"
  ];

  function isCombatRelevant(entry) {
    const text = `${entry?.name || ""} ${entry?.desc || ""} ${entry?.subtitle || ""}`.toLowerCase();
    return COMBAT_KEYWORDS.some((kw) => text.includes(kw));
  }

  function buildCompactNotes(item) {
    if (item?.compactNote && String(item.compactNote).trim()) {
      return String(item.compactNote).trim();
    }
    const raw = String(item?.desc || "");
    if (!raw.trim()) return "";

    const notes = [];
    const diceMatches = raw.match(/\b\d+d\d+(?:\s*[+\-]\s*\d+)?\b/gi);
    if (diceMatches && diceMatches.length > 0) {
      notes.push("Dadi: " + [...new Set(diceMatches.map((d) => d.trim()))].slice(0, 3).join(", "));
    }

    const rangeMatch = raw.match(/gittata\s+\d+(?:\/\d+)?\s*m/i);
    if (rangeMatch) {
      notes.push(rangeMatch[0].replace(/^gittata\s+/i, "Gittata "));
    }

    const actionTags = [];
    if (/azione bonus/i.test(raw)) actionTags.push("Azione Bonus");
    if (/reazione/i.test(raw)) actionTags.push("Reazione");
    if (/una volta per turno/i.test(raw)) actionTags.push("1/turno");
    if (/riposo lungo/i.test(raw)) actionTags.push("Riposo Lungo");
    if (/riposo breve/i.test(raw)) actionTags.push("Riposo Breve");
    if (actionTags.length > 0) notes.push(actionTags.join(" • "));

    const effectHints = [];
    if (/vantaggio/i.test(raw)) effectHints.push("Vantaggio");
    if (/dimezzare/i.test(raw)) effectHints.push("Dimezza danni");
    if (/avvelenato|sbilanciato|ritirata/i.test(raw)) effectHints.push("Effetti Colpi Astuti");
    if (/barriera/i.test(raw)) effectHints.push("Barriera PF");
    if (/raddoppi il bonus di competenza/i.test(raw)) effectHints.push("2x Competenza");
    if (effectHints.length > 0) notes.push(effectHints.join(", "));

    if (notes.length > 0) {
      return notes.join(" | ");
    }

    const firstSentence = raw.split(".")[0].trim();
    return firstSentence.length > 88 ? firstSentence.slice(0, 85).trim() + "…" : firstSentence;
  }

  function getCompendium() {
    if (window.COMPENDIUM_2024 && typeof window.COMPENDIUM_2024 === "object") {
      return window.COMPENDIUM_2024;
    }
    return {
      meta: { edition: "5.5e (2024)", language: "it", version: "fallback" },
      species: {},
      classes: {},
      backgrounds: {},
      feats: {},
      equipment: { weapons: {}, armor: {}, items: [] },
      spells: []
    };
  }

  function toArraySafe(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    if (typeof val === "object") return Object.values(val);
    return [];
  }

  function modFromScore(score) {
    const n = Number(score);
    if (!Number.isFinite(n)) return 0;
    return Math.floor((n - 10) / 2);
  }

  function fmtMod(n) {
    const num = Number(n) || 0;
    return num >= 0 ? `+${num}` : `${num}`;
  }

  function profBonusFromLevel(lvl) {
    const l = Math.max(1, Math.min(20, Number(lvl) || 1));
    return Math.ceil(l / 4) + 1;
  }

  function parseHitDieSides(hitDieStr) {
    const match = String(hitDieStr || "d8").match(/d(\d+)/i);
    const sides = match ? Number(match[1]) : 8;
    return Number.isFinite(sides) && sides > 0 ? sides : 8;
  }

  function uid(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function emptyMods() {
    return { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0, ac: 0, init: 0, hp: 0, speed: 0 };
  }

  function defaultCharacter(name = "Nuovo Avventuriero") {
    return {
      id: uid("char"),
      updatedAt: Date.now(),
      p4Mode: "auto",
      acManual: false,
      hpManual: false,
      fields: {
        charName: name,
        charClass: "guerriero",
        charLevel: 1,
        charSubclass: "",
        background: "soldato",
        species: "umano",
        alignment: "Neutrale Buono",
        playerName: "",
        xp: 0,
        inspiration: false,
        score_str: 15,
        score_dex: 14,
        score_con: 14,
        score_int: 10,
        score_wis: 12,
        score_cha: 10,
        ac: 14,
        initiative: "+2",
        armorProtections: "",
        resistances: "",
        hpMax: 12,
        hpCurrent: 12,
        hpTemp: 0,
        hitDiceTotal: "1d10",
        hitDiceCurrent: "1",
        death_s1: false, death_s2: false, death_s3: false,
        death_f1: false, death_f2: false, death_f3: false,
        attacksNotes: "",
        vision: "Normale",
        specialMovement: "",
        speed: "9 m",
        speedHour: "4,5 km",
        speedDay: "36 km",
        prof_armor_light: false,
        prof_armor_medium: false,
        prof_armor_heavy: false,
        prof_armor_shield: false,
        prof_wp_simple: false,
        prof_wp_martial: false,
        otherProficiencies: "",
        languages: "Comune",
        age: "",
        height: "",
        weight: "",
        eyes: "",
        skin: "",
        hair: "",
        size: "Media",
        gender: "",
        faith: "",
        personalityTraits: "",
        ideals: "",
        bonds: "",
        flaws: "",
        appearance: "",
        portraitDataUrl: "",
        backstory: "",
        coin_pp: 0,
        coin_gp: 14,
        coin_ep: 0,
        coin_sp: 0,
        coin_cp: 0,
        magicItemsAttuned: "",
        treasure: "",
        spellcastingClass: "",
        spellAbility: "int",
        sorceryPoints: "0 / 0"
      },
      profs: {
        prof_save_str: 0, prof_save_dex: 0, prof_save_con: 0,
        prof_save_int: 0, prof_save_wis: 0, prof_save_cha: 0,
        skill_acrobatics: 0, skill_animal_handling: 0, skill_arcana: 0,
        skill_athletics: 0, skill_deception: 0, skill_history: 0,
        skill_insight: 0, skill_intimidation: 0, skill_investigation: 0,
        skill_medicine: 0, skill_nature: 0, skill_perception: 0,
        skill_performance: 0, skill_persuasion: 0, skill_religion: 0,
        skill_sleight_of_hand: 0, skill_stealth: 0, skill_survival: 0
      },
      weapons: [],
      quickRef: [],
      racialTraits: [],
      classFeatures: [],
      feats: [],
      inventory: [],
      spells: []
    };
  }

  let archive = {};
  let activeCharId = null;
  let customEditorState = null;
  let infoModalState = null;

  function getActiveChar() {
    if (!activeCharId || !archive[activeCharId]) {
      const keys = Object.keys(archive);
      if (keys.length > 0) {
        activeCharId = keys[0];
      } else {
        const c = defaultCharacter("Eroe di Pompei");
        archive[c.id] = c;
        activeCharId = c.id;
      }
    }
    return archive[activeCharId];
  }

  /* ------------------------------------------------------------------------
     3. ARCHIVIO LOCALE & FIREBASE
     ------------------------------------------------------------------------ */
  function loadArchiveFromLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
          archive = parsed;
        }
      }
      const savedActive = localStorage.getItem(ACTIVE_KEY);
      if (savedActive && archive[savedActive]) {
        activeCharId = savedActive;
      }
    } catch (err) {
      AppLogger.log("ERROR", "ARCHIVIO", "Errore lettura localStorage", { error: err.message });
    }

    if (Object.keys(archive).length === 0) {
      const first = defaultCharacter("Eroe di Pompei");
      archive[first.id] = first;
      activeCharId = first.id;
      saveArchive(false);
      AppLogger.log("INFO", "ARCHIVIO", "Creato personaggio iniziale", { id: first.id });
    } else {
      AppLogger.log("INFO", "ARCHIVIO", "Archivio caricato da localStorage", {
        charactersCount: Object.keys(archive).length,
        activeCharId
      });
    }
  }

  function saveArchive(syncCloud = false) {
    const ch = getActiveChar();
    ch.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
      localStorage.setItem(ACTIVE_KEY, activeCharId);
    } catch (err) {
      AppLogger.log("ERROR", "ARCHIVIO", "Errore scrittura localStorage", { error: err.message });
    }

    if (syncCloud) {
      syncToFirebase();
    }
  }

  async function syncToFirebase() {
    setSyncStatus("☁️ Sincronizzazione...", "syncing");
    AppLogger.log("INFO", "FIREBASE", "Push archivio personaggi su Firebase", {
      url: `${FIREBASE_BASE_URL}/characters.json`
    });
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/characters.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(archive)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      setSyncStatus("☁️ Sincronizzato su Cloud", "ok");
      AppLogger.log("INFO", "FIREBASE", "Push completato con successo");
    } catch (err) {
      setSyncStatus("☁️ Errore sync Cloud", "error");
      AppLogger.log("ERROR", "FIREBASE", "Errore push su Firebase", { error: err.message });
    }
  }

  async function pullFromFirebase() {
    setSyncStatus("☁️ Lettura Cloud...", "syncing");
    AppLogger.log("INFO", "FIREBASE", "Pull archivio personaggi da Firebase");
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/characters.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      const data = await res.json();
      if (data && typeof data === "object" && Object.keys(data).length > 0) {
        archive = data;
        if (!archive[activeCharId]) activeCharId = Object.keys(archive)[0];
        saveArchive(false);
        recomputeAll(false);
        renderAll();
        setSyncStatus("☁️ Aggiornato da Cloud", "ok");
        AppLogger.log("INFO", "FIREBASE", "Pull completato con successo", {
          charactersCount: Object.keys(archive).length
        });
      } else {
        setSyncStatus("☁️ Cloud vuoto", "ok");
        AppLogger.log("WARN", "FIREBASE", "Nessun personaggio presente su Firebase");
      }
    } catch (err) {
      setSyncStatus("☁️ Errore lettura Cloud", "error");
      AppLogger.log("ERROR", "FIREBASE", "Errore pull da Firebase", { error: err.message });
    }
  }

  function setSyncStatus(text, state = "ok") {
    const el = document.getElementById("sync-status");
    if (!el) return;
    el.textContent = text;
    el.dataset.state = state;
  }

  /* ------------------------------------------------------------------------
     4. AUTOCOMPILAZIONE DAL COMPENDIO 2024, LIVELLO DA PE & RIFERIMENTO RAPIDO
     ------------------------------------------------------------------------ */
  function rebuildCombatQuickRef(ch) {
    const customOnly = toArraySafe(ch.quickRef).filter((x) => x.isCustom);
    const candidates = [
      ...toArraySafe(ch.classFeatures),
      ...toArraySafe(ch.feats),
      ...toArraySafe(ch.racialTraits)
    ];

    const seen = new Set(customOnly.map((x) => String(x.name || "").toLowerCase()));
    const combatAuto = [];

    for (const item of candidates) {
      const key = String(item.name || "").toLowerCase();
      if (!key || seen.has(key)) continue;
      if (isCombatRelevant(item)) {
        seen.add(key);
        combatAuto.push({
          id: uid("qr"),
          name: item.name,
          subtitle: item.subtitle || "Combattimento",
          desc: item.desc || "",
          compactNote: buildCompactNotes(item),
          pageRef: item.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
      }
    }

    ch.quickRef = [...combatAuto, ...customOnly];
  }

  function syncLevelFromXP(ch) {
    const f = ch.fields;
    const xp = Math.max(0, Number(f.xp) || 0);
    if (xp <= 0) return false;

    const prevLvl = Math.max(1, Math.min(20, Number(f.charLevel) || 1));
    let targetLvl = prevLvl;

    while (targetLvl < 20) {
      const threshold = Number(XP_TABLE[targetLvl]);
      if (!Number.isFinite(threshold) || xp < threshold) break;
      targetLvl += 1;
    }

    while (targetLvl > 1) {
      const prevThreshold = Number(XP_TABLE[targetLvl - 1]);
      if (!Number.isFinite(prevThreshold) || xp >= prevThreshold) break;
      targetLvl -= 1;
    }

    if (targetLvl !== prevLvl) {
      f.charLevel = targetLvl;
      const lvlInput = document.getElementById("input-level");
      if (lvlInput && document.activeElement !== lvlInput) {
        lvlInput.value = String(targetLvl);
      }
      AppLogger.log("INFO", "AUTOFILL", "Livello aggiornato automaticamente da Punti Esperienza", {
        xp,
        fromLevel: prevLvl,
        toLevel: targetLvl
      });
      applyCompendiumAutofill({
        applySpecies: false,
        applyClass: true,
        applyBackground: false,
        reason: "xp_level_change"
      });
      return true;
    }

    return false;
  }

  function applyCompendiumAutofill(opts = {}) {
    const {
      applySpecies = true,
      applyClass = true,
      applyBackground = true,
      reason = "manual"
    } = opts;

    const comp = getCompendium();
    const ch = getActiveChar();
    const f = ch.fields;
    const lvl = Math.max(1, Math.min(20, Number(f.charLevel) || 1));

    AppLogger.log("INFO", "AUTOFILL", "Avvio autocompilazione COMPENDIUM_2024", {
      reason,
      level: lvl,
      species: f.species,
      class: f.charClass,
      subclass: f.charSubclass,
      background: f.background
    });

    if (applySpecies) {
      const sp = comp.species?.[f.species];
      if (sp) {
        f.size = sp.size || f.size || "Media";
        const spdNum = Number(sp.speed) || 9;
        f.speed = `${spdNum} m`;
        f.vision = Number(sp.darkvision) > 0 ? `Scurovisione ${sp.darkvision} m` : "Normale";
        if (Array.isArray(sp.languages) && sp.languages.length > 0) {
          f.languages = sp.languages.join(", ");
        }
        ch.racialTraits = toArraySafe(sp.traits).map((t) => ({
          id: uid("sp"),
          name: t.name || "Tratto di Specie",
          subtitle: `${sp.name} • Liv. ${t.level || 1}`,
          desc: t.desc || "",
          compactNote: buildCompactNotes(t),
          pageRef: t.pageRef || sp.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        }));
        ch.hpManual = false;
      }
    }

    if (applyClass) {
      const cls = comp.classes?.[f.charClass];
      if (cls) {
        f.hitDiceTotal = `${lvl}${cls.hitDie || "d8"}`;
        if (!f.hitDiceCurrent || Number(f.hitDiceCurrent) > lvl) {
          f.hitDiceCurrent = String(lvl);
        }

        const saveList = Array.isArray(cls.saves) ? cls.saves : [];
        for (const s of STATS) {
          ch.profs[`prof_save_${s}`] = saveList.includes(s) ? 1 : 0;
        }

        const ap = cls.armorProfs || {};
        f.prof_armor_light = Boolean(ap.light);
        f.prof_armor_medium = Boolean(ap.medium);
        f.prof_armor_heavy = Boolean(ap.heavy);
        f.prof_armor_shield = Boolean(ap.shields);

        const wp = cls.weaponProfs || {};
        f.prof_wp_simple = Boolean(wp.simple);
        f.prof_wp_martial = Boolean(wp.martial);

        const features = toArraySafe(cls.features)
          .filter((feat) => (Number(feat.level) || 1) <= lvl)
          .sort((a, b) => (Number(a.level) || 1) - (Number(b.level) || 1))
          .map((feat) => ({
            id: uid("cf"),
            name: feat.name || "Privilegio di Classe",
            subtitle: `${cls.name} • Liv. ${feat.level || 1}`,
            desc: feat.desc || "",
            compactNote: buildCompactNotes(feat),
            pageRef: feat.pageRef || cls.pageRef || "Manuale del Giocatore 2024",
            isCustom: false,
            mods: emptyMods()
          }));

        const sub = f.charSubclass && cls.subclasses ? cls.subclasses[f.charSubclass] : null;
        if (sub && lvl >= (Number(sub.level) || 3)) {
          const subFeats = toArraySafe(sub.features)
            .filter((feat) => (Number(feat.level) || 1) <= lvl)
            .sort((a, b) => (Number(a.level) || 1) - (Number(b.level) || 1))
            .map((feat) => ({
              id: uid("sf"),
              name: feat.name || "Privilegio di Sottoclasse",
              subtitle: `${cls.name} (${sub.name}) • Liv. ${feat.level || 3}`,
              desc: feat.desc || "",
              compactNote: buildCompactNotes(feat),
              pageRef: feat.pageRef || sub.pageRef || "Manuale del Giocatore 2024",
              isCustom: false,
              mods: emptyMods()
            }));
          features.push(...subFeats);
        }

        ch.classFeatures = features;
        ch.hpManual = false;
      }
    }

    if (applyBackground) {
      const bg = comp.backgrounds?.[f.background];
      if (bg) {
        if (Array.isArray(bg.skills)) {
          for (const skKey of bg.skills) {
            const prop = `skill_${skKey}`;
            if (ch.profs[prop] === 0) {
              ch.profs[prop] = 1;
            }
          }
        }

        if (bg.tool) {
          const list = f.otherProficiencies
            ? f.otherProficiencies.split(",").map((s) => s.trim()).filter(Boolean)
            : [];
          if (!list.includes(bg.tool)) list.push(bg.tool);
          f.otherProficiencies = list.join(", ");
        }

        if (bg.featKey && comp.feats?.[bg.featKey]) {
          const featObj = comp.feats[bg.featKey];
          const exists = ch.feats.some((x) => x.name.toLowerCase() === String(featObj.name).toLowerCase());
          if (!exists) {
            ch.feats.unshift({
              id: uid("feat"),
              name: featObj.name,
              subtitle: `Talento di Origine (${bg.name})`,
              desc: featObj.desc || "",
              compactNote: buildCompactNotes(featObj),
              pageRef: featObj.pageRef || bg.pageRef || "Manuale del Giocatore 2024",
              isCustom: false,
              mods: emptyMods()
            });
          }
        }
      }
    }

    rebuildCombatQuickRef(ch);
    recomputeAll(true);
    saveArchive(false);
    renderAll();
  }

  function collectActiveMods(ch) {
    const total = emptyMods();
    const groups = [
      ...toArraySafe(ch.racialTraits),
      ...toArraySafe(ch.classFeatures),
      ...toArraySafe(ch.feats),
      ...toArraySafe(ch.quickRef),
      ...toArraySafe(ch.inventory).filter((it) => it.equipped)
    ];

    for (const entry of groups) {
      if (!entry || !entry.mods) continue;
      for (const k of Object.keys(total)) {
        total[k] += Number(entry.mods[k]) || 0;
      }
    }
    return total;
  }

  function computeMaxHP(ch, comp, lvl, conMod, activeMods) {
    const f = ch.fields;
    const cls = comp.classes?.[f.charClass];
    const hitDieSides = parseHitDieSides(cls?.hitDie || f.hitDiceTotal || "d8");
    const avgGainPerLevel = Math.floor(hitDieSides / 2) + 1;

    const lvl1Hp = Math.max(1, hitDieSides + conMod);
    const higherLevelsHp = lvl > 1 ? (lvl - 1) * Math.max(1, avgGainPerLevel + conMod) : 0;

    let totalHp = lvl1Hp + higherLevelsHp;

    const hasTough = toArraySafe(ch.feats).some((ft) =>
      String(ft.name || "").toLowerCase().includes("robusto")
    );
    if (hasTough) totalHp += 2 * lvl;

    const hasDwarvenToughness = toArraySafe(ch.racialTraits).some((tr) =>
      String(tr.name || "").toLowerCase().includes("robustezza nanica")
    );
    if (hasDwarvenToughness) totalHp += 1 * lvl;

    totalHp += Number(activeMods.hp) || 0;

    return Math.max(1, totalHp);
  }

  function recomputeAll(logResult = false) {
    const ch = getActiveChar();
    const f = ch.fields;
    const comp = getCompendium();
    const lvl = Math.max(1, Math.min(20, Number(f.charLevel) || 1));
    const pb = profBonusFromLevel(lvl);
    const activeMods = collectActiveMods(ch);

    if (typeof ch.hpManual !== "boolean") ch.hpManual = false;
    if (typeof ch.acManual !== "boolean") ch.acManual = false;

    setText("prof-bonus", `+${pb}`);

    const nextXpEl = document.getElementById("input-next-xp");
    if (nextXpEl) {
      nextXpEl.value = XP_TABLE[lvl] !== undefined ? String(XP_TABLE[lvl]) : "300";
    }

    for (const s of STATS) {
      const base = Math.max(1, Math.min(30, Number(f[`score_${s}`]) || 10));
      const eff = Math.max(1, Math.min(30, base + (activeMods[s] || 0)));
      const mod = modFromScore(eff);

      setText(`mod-${s}`, fmtMod(mod));

      const saveRank = Number(ch.profs[`prof_save_${s}`]) || 0;
      const saveBonus = mod + (saveRank === 2 ? pb * 2 : saveRank === 1 ? pb : 0);
      setText(`val-save-${s}`, fmtMod(saveBonus));
      setProfDot(`prof_save_${s}`, saveRank);
    }

    for (const sk of SKILLS) {
      const skField = `skill_${sk.key}`;
      const rank = Number(ch.profs[skField]) || 0;
      const baseStat = Number(f[`score_${sk.stat}`]) || 10;
      const effStat = baseStat + (activeMods[sk.stat] || 0);
      const mod = modFromScore(effStat);
      const bonus = mod + (rank === 2 ? pb * 2 : rank === 1 ? pb : 0);

      setText(`val-skill-${sk.key}`, fmtMod(bonus));
      setProfDot(skField, rank);
    }

    const conMod = modFromScore((Number(f.score_con) || 10) + (activeMods.con || 0));
    if (!ch.hpManual) {
      const prevMax = Number(f.hpMax) || 0;
      const newMax = computeMaxHP(ch, comp, lvl, conMod, activeMods);
      f.hpMax = newMax;

      if (Number(f.hpCurrent) === prevMax || Number(f.hpCurrent) <= 0 || Number(f.hpCurrent) > newMax || !Number.isFinite(Number(f.hpCurrent))) {
        f.hpCurrent = newMax;
      }

      const hpMaxEl = document.getElementById("input-hp-max");
      if (hpMaxEl && document.activeElement !== hpMaxEl) {
        hpMaxEl.value = String(f.hpMax);
      }
      const hpCurEl = document.getElementById("input-hp-current");
      if (hpCurEl && document.activeElement !== hpCurEl) {
        hpCurEl.value = String(f.hpCurrent);
      }
    }

    const percRank = Number(ch.profs.skill_perception) || 0;
    const percMod = modFromScore((Number(f.score_wis) || 10) + (activeMods.wis || 0)) + (percRank === 2 ? pb * 2 : percRank === 1 ? pb : 0);
    setText("passive-perception", 10 + percMod);

    const invRank = Number(ch.profs.skill_investigation) || 0;
    const invMod = modFromScore((Number(f.score_int) || 10) + (activeMods.int || 0)) + (invRank === 2 ? pb * 2 : invRank === 1 ? pb : 0);
    setText("passive-investigation", 10 + invMod);

    const baseSpeedNum = parseFloat(String(f.speed || "9").replace(",", ".")) || 9;
    const effSpeed = Math.max(0, baseSpeedNum + (activeMods.speed || 0));
    const speedStr = `${effSpeed.toString().replace(".", ",")} m`;
    const speedEl = document.getElementById("input-speed");
    if (speedEl && document.activeElement !== speedEl) {
      speedEl.value = speedStr;
    }
    const hourEl = document.getElementById("input-speed-hour");
    if (hourEl && document.activeElement !== hourEl) {
      hourEl.value = `${(effSpeed * 0.5).toFixed(1).replace(".", ",")} km`;
    }
    const dayEl = document.getElementById("input-speed-day");
    if (dayEl && document.activeElement !== dayEl) {
      dayEl.value = `${(effSpeed * 4).toFixed(0)} km`;
    }

    const dexMod = modFromScore((Number(f.score_dex) || 10) + (activeMods.dex || 0));
    const initVal = dexMod + (activeMods.init || 0);
    f.initiative = fmtMod(initVal);
    const initEl = document.getElementById("input-initiative");
    if (initEl && document.activeElement !== initEl) {
      initEl.value = f.initiative;
    }

    if (!ch.acManual) {
      const equippedItems = toArraySafe(ch.inventory).filter((it) => it.equipped);
      const armor = equippedItems.find((it) => it.kind && it.kind !== "shield" && it.kind !== "gear");
      const shield = equippedItems.find((it) => it.kind === "shield");

      let calcAc = 10 + dexMod;
      const protNotes = [];

      if (armor) {
        const baseAc = Number(armor.baseAC) || 10;
        if (armor.kind === "light") calcAc = baseAc + dexMod;
        else if (armor.kind === "medium") calcAc = baseAc + Math.min(dexMod, armor.dexCap !== undefined ? Number(armor.dexCap) : 2);
        else if (armor.kind === "heavy") calcAc = baseAc;
        protNotes.push(`${armor.name} (CA ${baseAc})`);
      } else if (f.charClass === "barbaro") {
        calcAc = 10 + dexMod + conMod;
        protNotes.push("Difesa Senza Armatura (Barbaro)");
      } else if (f.charClass === "monaco" && !shield) {
        const wisMod = modFromScore((Number(f.score_wis) || 10) + (activeMods.wis || 0));
        calcAc = 10 + dexMod + wisMod;
        protNotes.push("Difesa Senza Armatura (Monaco)");
      }

      if (shield) {
        const bonus = Number(shield.acBonus) || 2;
        calcAc += bonus;
        protNotes.push(`${shield.name} (+${bonus})`);
      }

      calcAc += activeMods.ac || 0;
      f.ac = calcAc;

      const acInput = document.getElementById("input-ac");
      if (acInput && document.activeElement !== acInput) {
        acInput.value = String(calcAc);
      }

      const protArea = document.getElementById("textarea-armor-protections");
      if (protArea && document.activeElement !== protArea && protNotes.length > 0) {
        f.armorProtections = protNotes.join(" • ");
        protArea.value = f.armorProtections;
      }
    }

    for (const wp of toArraySafe(ch.weapons)) {
      const wDef = wp.weaponKey ? comp.equipment?.weapons?.[wp.weaponKey] : null;
      let statKey = wp.stat || wDef?.ability || "str";
      if (statKey === "finesse") {
        const sMod = modFromScore((Number(f.score_str) || 10) + (activeMods.str || 0));
        const dMod = modFromScore((Number(f.score_dex) || 10) + (activeMods.dex || 0));
        statKey = dMod > sMod ? "dex" : "str";
      }
      const stMod = modFromScore((Number(f[`score_${statKey}`]) || 10) + (activeMods[statKey] || 0));
      const magic = Number(wp.magicBonus) || 0;
      const isProf = wp.proficient !== false;
      wp.bonus = fmtMod(stMod + (isProf ? pb : 0) + magic);
    }

    let coinsCount = 0;
    for (const cKey of ["coin_pp", "coin_gp", "coin_ep", "coin_sp", "coin_cp"]) {
      coinsCount += Math.max(0, Number(f[cKey]) || 0);
    }
    const coinsWeight = coinsCount / 100;

    let allWeight = coinsWeight;
    let carriedWeight = coinsWeight;

    for (const wp of toArraySafe(ch.weapons)) {
      const wWeight = Math.max(0, Number(wp.weight) || 0);
      allWeight += wWeight;
      carriedWeight += wWeight;
    }

    for (const it of toArraySafe(ch.inventory)) {
      const qty = Math.max(0, Number(it.qty) || 1);
      const unitW = Math.max(0, Number(it.weight) || 0);
      const lineW = qty * unitW;
      allWeight += lineW;
      if (it.inBag !== false || it.inPocket || it.equipped) {
        carriedWeight += lineW;
      }
    }

    setText("coins-weight-val", coinsWeight.toFixed(2));
    setText("weight-total-all", allWeight.toFixed(1));
    setText("weight-total-carried", carriedWeight.toFixed(1));

    const effStr = Math.max(1, (Number(f.score_str) || 10) + (activeMods.str || 0));
    const lightEnc = effStr * 2.5;
    const heavyEnc = effStr * 5;
    const maxCap = effStr * 7.5;
    const pushCap = effStr * 15;

    setText("enc-light", `${lightEnc.toFixed(1).replace(".0", "")} kg`);
    setText("enc-heavy", `${heavyEnc.toFixed(0)} kg`);
    setText("enc-max", `${maxCap.toFixed(1).replace(".0", "")} kg`);
    setText("enc-push", `${pushCap.toFixed(0)} kg`);

    const banner = document.getElementById("encumbrance-status-banner");
    if (banner) {
      if (carriedWeight > maxCap) {
        banner.textContent = "Sovraccarico (Superata Capacità di Carico)";
        banner.className = "encumbrance-over";
      } else if (carriedWeight > heavyEnc) {
        banner.textContent = "Ingombro Pesante (Velocità -6 m, Svantaggio prove fisiche)";
        banner.className = "encumbrance-heavy";
      } else if (carriedWeight > lightEnc) {
        banner.textContent = "Ingombro Leggero (Velocità -3 m)";
        banner.className = "encumbrance-light";
      } else {
        banner.textContent = "Carico Normale";
        banner.className = "encumbrance-ok";
      }
    }

    const spellAb = STATS.includes(f.spellAbility) ? f.spellAbility : "int";
    const spellMod = modFromScore((Number(f[`score_${spellAb}`]) || 10) + (activeMods[spellAb] || 0));
    setText("spell-save-dc", String(8 + pb + spellMod));
    setText("spell-atk-bonus", fmtMod(pb + spellMod));

    if (logResult) {
      AppLogger.log("INFO", "CALCOLO", "Ricalcolo completato", {
        level: lvl,
        profBonus: pb,
        hpMax: f.hpMax,
        hpManual: ch.hpManual,
        ac: f.ac,
        carriedWeight: carriedWeight.toFixed(1)
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. RENDERING INTERFACCIA & MENÙ A TENDINA (<select>)
     ------------------------------------------------------------------------ */
  function ensureDropdownSelects(comp) {
    const pickers = [
      { inputId: "search-weapon", selectId: "picker-select-weapon", addBtnId: "btn-add-weapon", items: Object.values(comp.equipment?.weapons || {}).map((w) => w.name) },
      { inputId: "search-quickref", selectId: "picker-select-quickref", addBtnId: "btn-add-quickref", items: collectAllAbilityNames(comp) },
      { inputId: "search-racial-trait", selectId: "picker-select-racial-trait", addBtnId: "btn-add-racial-trait", items: Object.values(comp.species || {}).map((s) => s.name) },
      { inputId: "search-class-feature", selectId: "picker-select-class-feature", addBtnId: "btn-add-class-feature", items: collectClassFeatureNames(comp) },
      { inputId: "search-feat", selectId: "picker-select-feat", addBtnId: "btn-add-feat", items: Object.values(comp.feats || {}).map((ft) => ft.name) },
      { inputId: "search-item", selectId: "picker-select-item", addBtnId: "btn-add-item", items: [
        ...Object.values(comp.equipment?.armor || {}).map((a) => a.name),
        ...toArraySafe(comp.equipment?.items).map((i) => i.name)
      ] }
    ];

    for (const cfg of pickers) {
      const inp = document.getElementById(cfg.inputId);
      if (!inp || !inp.parentElement) continue;
      let sel = document.getElementById(cfg.selectId);
      if (!sel) {
        sel = document.createElement("select");
        sel.id = cfg.selectId;
        sel.className = "picker-dropdown-select";
        sel.style.maxWidth = "190px";
        sel.addEventListener("change", () => {
          if (sel.value) {
            inp.value = sel.value;
            document.getElementById(cfg.addBtnId)?.click();
            sel.value = "";
          }
        });
        inp.insertAdjacentElement("afterend", sel);
      }

      const unique = [...new Set(cfg.items.filter(Boolean))];
      sel.innerHTML = `<option value="">▾ Scegli...</option>` + unique.map((n) => `<option value="${escapeAttr(n)}">${escapeHtml(n)}</option>`).join("");
    }
  }

  function collectClassFeatureNames(comp) {
    const names = [];
    for (const cls of Object.values(comp.classes || {})) {
      for (const ft of toArraySafe(cls.features)) {
        if (ft.name) names.push(ft.name);
      }
      for (const sub of Object.values(cls.subclasses || {})) {
        for (const ft of toArraySafe(sub.features)) {
          if (ft.name) names.push(ft.name);
        }
      }
    }
    return names;
  }

  function collectAllAbilityNames(comp) {
    return [
      ...Object.values(comp.feats || {}).map((x) => x.name),
      ...collectClassFeatureNames(comp),
      ...Object.values(comp.species || {}).flatMap((s) => toArraySafe(s.traits).map((t) => t.name))
    ];
  }

  function renderAll() {
    const ch = getActiveChar();
    const comp = getCompendium();
    const f = ch.fields;

    if (!Array.isArray(ch.quickRef) || ch.quickRef.length === 0) {
      rebuildCombatQuickRef(ch);
    }

    renderCharacterSelect();
    populateDatalists(comp);
    ensureDropdownSelects(comp);
    populateIdentitySelects(comp, f);
    syncAllDataFields(f);
    renderWeaponsList(ch);
    renderQuickRefList(ch);
    renderEntryCollection("racial-traits-container", ch.racialTraits, "racialTraits");
    renderEntryCollection("class-features-container", ch.classFeatures, "classFeatures");
    renderEntryCollection("feats-container", ch.feats, "feats");
    renderInventoryList(ch);
    renderSpellsList(ch);
    renderPage4Mode(ch, comp);

    const portraitImg = document.getElementById("portrait-preview");
    if (portraitImg) {
      if (f.portraitDataUrl) {
        portraitImg.src = f.portraitDataUrl;
        portraitImg.hidden = false;
      } else {
        portraitImg.removeAttribute("src");
        portraitImg.hidden = true;
      }
    }
  }

  function renderCharacterSelect() {
    const sel = document.getElementById("select-character");
    if (!sel) return;
    sel.innerHTML = "";
    const comp = getCompendium();
    for (const [id, c] of Object.entries(archive)) {
      const opt = document.createElement("option");
      opt.value = id;
      const clsName = comp.classes?.[c.fields?.charClass]?.name || c.fields?.charClass || "";
      const lvl = c.fields?.charLevel || 1;
      opt.textContent = `${c.fields?.charName || "Senza nome"} (${clsName} Lv.${lvl})`;
      if (id === activeCharId) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function populateIdentitySelects(comp, f) {
    fillSelect("select-class", comp.classes, "— Scegli Classe —");
    fillSelect("select-species", comp.species, "— Scegli Razza / Specie —");
    fillSelect("select-background", comp.backgrounds, "— Scegli Background —");

    const subSel = document.getElementById("select-subclass");
    if (subSel) {
      subSel.innerHTML = `<option value="">— Sottoclasse (Liv. 3+) —</option>`;
      const subs = comp.classes?.[f.charClass]?.subclasses || {};
      for (const [k, v] of Object.entries(subs)) {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = v.name || k;
        subSel.appendChild(opt);
      }
      subSel.value = f.charSubclass || "";
    }

    const clsSel = document.getElementById("select-class");
    if (clsSel) clsSel.value = f.charClass || "";
    const spSel = document.getElementById("select-species");
    if (spSel) spSel.value = f.species || "";
    const bgSel = document.getElementById("select-background");
    if (bgSel) bgSel.value = f.background || "";
    const alSel = document.getElementById("select-alignment");
    if (alSel && f.alignment) alSel.value = f.alignment;
  }

  function fillSelect(id, mapObj, placeholder) {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = `<option value="">${placeholder}</option>`;
    if (!mapObj || typeof mapObj !== "object") return;
    for (const [k, v] of Object.entries(mapObj)) {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = v.name || k;
      sel.appendChild(opt);
    }
  }

  function populateDatalists(comp) {
    fillDatalist("list-weapons", Object.values(comp.equipment?.weapons || {}).map((w) => w.name));
    fillDatalist("list-species", Object.values(comp.species || {}).map((s) => s.name));
    fillDatalist("list-feats", Object.values(comp.feats || {}).map((ft) => ft.name));
    fillDatalist("list-class-features", collectClassFeatureNames(comp));
    fillDatalist("list-all-abilities", collectAllAbilityNames(comp));

    const itemNames = [
      ...Object.values(comp.equipment?.armor || {}).map((a) => a.name),
      ...toArraySafe(comp.equipment?.items).map((i) => i.name)
    ];
    fillDatalist("list-items", itemNames);
  }

  function fillDatalist(id, arr) {
    const dl = document.getElementById(id);
    if (!dl) return;
    const unique = [...new Set(arr.filter(Boolean))];
    dl.innerHTML = unique.map((name) => `<option value="${escapeAttr(name)}"></option>`).join("");
  }

  function syncAllDataFields(f) {
    document.querySelectorAll("[data-field]").forEach((el) => {
      const key = el.dataset.field;
      if (!key || !(key in f)) return;
      if (document.activeElement === el) return;
      if (el.type === "checkbox") {
        el.checked = Boolean(f[key]);
      } else {
        el.value = f[key] !== undefined && f[key] !== null ? String(f[key]) : "";
      }
    });
  }

  function setProfDot(profField, rank) {
    const r = Number(rank) || 0;
    document.querySelectorAll(`.prof-dot[data-prof-field="${profField}"]`).forEach((btn) => {
      btn.dataset.state = String(r);
    });
  }

  function renderWeaponsList(ch) {
    const box = document.getElementById("weapons-rows-container");
    if (!box) return;
    box.innerHTML = "";

    for (const wp of toArraySafe(ch.weapons)) {
      const row = document.createElement("div");
      row.className = "structured-row weapon-row";
      row.innerHTML = `
        <span><strong>${escapeHtml(wp.name)}</strong></span>
        <span>${escapeHtml(wp.bonus || "+0")}</span>
        <span>${escapeHtml(wp.damage || "")}</span>
        <span>${escapeHtml(wp.range || "1,5 m")}</span>
        <span>${Number(wp.weight) || 0} kg</span>
        <span class="row-actions">
          <button type="button" class="mini-btn" data-info-item="weapons" data-item-id="${wp.id}">ℹ️</button>
          <button type="button" class="mini-btn danger" data-del-item="weapons" data-item-id="${wp.id}">✕</button>
        </span>
      `;
      box.appendChild(row);
    }
  }

  function renderCompactCardItem(item, colName) {
    const note = buildCompactNotes(item);
    return `
      <div class="structured-row compact-note-row">
        <div class="row-main">
          <strong>${escapeHtml(item.name)}</strong>
          ${item.subtitle ? `<small class="row-sub">(${escapeHtml(item.subtitle)})</small>` : ""}
          ${note ? `<div class="row-handnote">✎ ${escapeHtml(note)}</div>` : ""}
        </div>
        <span class="row-actions">
          <button type="button" class="mini-btn" data-info-item="${colName}" data-item-id="${item.id}">ℹ️</button>
          <button type="button" class="mini-btn danger" data-del-item="${colName}" data-item-id="${item.id}">✕</button>
        </span>
      </div>
    `;
  }

  function renderQuickRefList(ch) {
    const box = document.getElementById("quickref-list-container");
    if (!box) return;
    box.innerHTML = toArraySafe(ch.quickRef)
      .map((item) => renderCompactCardItem(item, "quickRef"))
      .join("");
  }

  function renderEntryCollection(containerId, list, colName) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = toArraySafe(list)
      .map((item) => renderCompactCardItem(item, colName))
      .join("");
  }

  function renderInventoryList(ch) {
    const box = document.getElementById("inventory-rows-container");
    if (!box) return;
    box.innerHTML = "";

    for (const it of toArraySafe(ch.inventory)) {
      const qty = Math.max(0, Number(it.qty) || 1);
      const w = Math.max(0, Number(it.weight) || 0);
      const row = document.createElement("div");
      row.className = "structured-row inv-row";
      row.innerHTML = `
        <span><strong>${escapeHtml(it.name)}</strong></span>
        <span><input type="number" class="inv-qty-input" data-inv-qty="${it.id}" value="${qty}" min="0" style="width:48px;"></span>
        <span>${(qty * w).toFixed(1)} kg</span>
        <span><input type="checkbox" data-inv-flag="inBag" data-item-id="${it.id}" ${it.inBag !== false ? "checked" : ""}></span>
        <span><input type="checkbox" data-inv-flag="inPocket" data-item-id="${it.id}" ${it.inPocket ? "checked" : ""}></span>
        <span><input type="checkbox" data-inv-flag="equipped" data-item-id="${it.id}" ${it.equipped ? "checked" : ""}></span>
        <span class="row-actions">
          <button type="button" class="mini-btn" data-info-item="inventory" data-item-id="${it.id}">ℹ️</button>
          <button type="button" class="mini-btn danger" data-del-item="inventory" data-item-id="${it.id}">✕</button>
        </span>
      `;
      box.appendChild(row);
    }
  }

  function renderSpellsList(ch) {
    const grid = document.getElementById("spells-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const byLevel = {};
    for (let lv = 0; lv <= 5; lv++) byLevel[lv] = [];
    for (const sp of toArraySafe(ch.spells)) {
      const lv = Math.max(0, Math.min(5, Number(sp.level) || 0));
      byLevel[lv].push(sp);
    }

    for (let lv = 0; lv <= 5; lv++) {
      const card = document.createElement("div");
      card.className = "box-panel spell-level-card";
      const title = lv === 0 ? "Trucchetti (Livello 0)" : `Incantesimi di ${lv}° Livello`;
      const itemsHtml = byLevel[lv]
        .map(
          (sp) => `
          <div class="spell-item-row">
            <label><input type="checkbox" data-spell-prep="${sp.id}" ${sp.prepared ? "checked" : ""}> <strong>${escapeHtml(sp.name)}</strong></label>
            <span class="row-actions">
              <button type="button" class="mini-btn" data-info-item="spells" data-item-id="${sp.id}">ℹ️</button>
              <button type="button" class="mini-btn danger" data-del-item="spells" data-item-id="${sp.id}">✕</button>
            </span>
          </div>`
        )
        .join("");

      card.innerHTML = `
        <div class="spell-level-header">
          <strong>${title}</strong>
          <button type="button" class="mini-btn" data-add-spell-level="${lv}">+ Incantesimo</button>
        </div>
        <div class="spell-level-items">${itemsHtml || `<small class="muted">Nessun incantesimo salvato</small>`}</div>
        <div class="box-footer-title">${title.toUpperCase()}</div>
      `;
      grid.appendChild(card);
    }
  }

  function renderPage4Mode(ch, comp) {
    const mode = ch.p4Mode || "auto";
    document.querySelectorAll(".mini-mode-btn[data-p3-mode]").forEach((btn) => {
      const btnMode = btn.getAttribute("data-p3-mode") || btn.dataset.p3Mode || "";
      btn.classList.toggle("active", btnMode === mode);
    });

    const cls = comp.classes?.[ch.fields.charClass];
    const isCaster = Boolean(cls?.spellcasting);
    const showMartial = mode === "martial" || (mode === "auto" && !isCaster);

    const martialView = document.getElementById("p3-martial-view");
    const spellsView = document.getElementById("p3-spells-view");
    if (martialView) martialView.hidden = !showMartial;
    if (spellsView) spellsView.hidden = showMartial;

    const tab4 = document.getElementById("tab-page-4");
    if (tab4 && !tab4.dataset.i18nLocked) {
      tab4.textContent = showMartial ? "4. Plancia Classe" : "4. Incantesimi";
    }

    const p4Footer = document.getElementById("page-4-footer");
    if (p4Footer) {
      p4Footer.textContent = showMartial
        ? "Scheda Personaggio D&D 5.5e (Edizione 2024) • Pagina 4 di 4 — Plancia di Classe"
        : "Scheda Personaggio D&D 5.5e (Edizione 2024) • Pagina 4 di 4 — Plancia di Classe & Grimorio Incantesimi";
    }

    const subDisp = document.getElementById("p3-subclass-display");
    if (subDisp) {
      const subName = ch.fields.charSubclass && cls?.subclasses?.[ch.fields.charSubclass]?.name;
      subDisp.value = `${cls?.name || ch.fields.charClass || ""}${subName ? ` — ${subName}` : ""} (Liv. ${ch.fields.charLevel || 1})`;
    }

    const kpiBar = document.getElementById("martial-kpi-bar");
    if (kpiBar) {
      kpiBar.innerHTML = `
        <div class="spell-stat-box"><div class="spell-calc-num">${escapeHtml(String(ch.fields.ac || 10))}</div><label>CLASSE ARMATURA</label></div>
        <div class="spell-stat-box"><div class="spell-calc-num">${escapeHtml(String(ch.fields.hitDiceTotal || "1d10"))}</div><label>DADI VITA</label></div>
        <div class="spell-stat-box"><div class="spell-calc-num">+${profBonusFromLevel(ch.fields.charLevel)}</div><label>COMPETENZA</label></div>
      `;
    }

    const panelsGrid = document.getElementById("martial-panels-grid");
    if (panelsGrid) {
      panelsGrid.innerHTML = toArraySafe(ch.classFeatures)
        .map((cf) => {
          const note = buildCompactNotes(cf);
          return `
            <div class="box-panel">
              <strong>${escapeHtml(cf.name)}</strong>
              ${note ? `<div class="row-handnote">✎ ${escapeHtml(note)}</div>` : ""}
              <div class="box-footer-title">${escapeHtml(cf.subtitle || "PRIVILEGIO")}</div>
            </div>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     6. RICERCA NEL COMPENDIO, MODALE INFO & EDITOR CUSTOM
     ------------------------------------------------------------------------ */
  function findInCompendium(category, query) {
    const comp = getCompendium();
    const q = String(query || "").trim().toLowerCase();
    if (!q) return null;

    if (category === "weapon") {
      return Object.entries(comp.equipment?.weapons || {}).find(
        ([k, v]) => k.toLowerCase() === q || String(v.name || "").toLowerCase().includes(q)
      )?.[1] || null;
    }
    if (category === "feat") {
      return Object.entries(comp.feats || {}).find(
        ([k, v]) => k.toLowerCase() === q || String(v.name || "").toLowerCase().includes(q)
      )?.[1] || null;
    }
    if (category === "species") {
      return Object.values(comp.species || {}).find((s) => String(s.name || "").toLowerCase().includes(q)) || null;
    }
    if (category === "feature") {
      for (const cls of Object.values(comp.classes || {})) {
        for (const ft of toArraySafe(cls.features)) {
          if (String(ft.name || "").toLowerCase().includes(q)) {
            return { ...ft, sourceName: cls.name, pageRef: ft.pageRef || cls.pageRef };
          }
        }
        for (const sub of Object.values(cls.subclasses || {})) {
          for (const ft of toArraySafe(sub.features)) {
            if (String(ft.name || "").toLowerCase().includes(q)) {
              return { ...ft, sourceName: `${cls.name} (${sub.name})`, pageRef: ft.pageRef || sub.pageRef };
            }
          }
        }
      }
      return null;
    }
    if (category === "item") {
      const arm = Object.values(comp.equipment?.armor || {}).find((a) => String(a.name || "").toLowerCase().includes(q));
      if (arm) return { ...arm, _isArmor: true };
      const it = toArraySafe(comp.equipment?.items).find((i) => String(i.name || "").toLowerCase().includes(q));
      return it || null;
    }
    return null;
  }

  function openInfoModalByItem(colName, itemId) {
    const ch = getActiveChar();
    const list = toArraySafe(ch[colName]);
    const item = list.find((x) => x.id === itemId);
    if (!item) return;

    infoModalState = { colName, itemId };
    setText("modal-info-badge", item.isCustom ? "ELEMENTO PERSONALIZZATO" : "MANUALE DEL GIOCATORE 2024");
    setText("modal-info-title", item.name || "Dettaglio");
    setText("modal-info-page-ref", item.pageRef || item.subtitle || "D&D 5.5e (Edizione 2024)");
    setText("modal-info-meta", item.subtitle || "");
    setText("modal-info-desc-readonly", item.desc || "Nessuna descrizione disponibile.");

    const editBtn = document.getElementById("btn-edit-custom-from-info");
    if (editBtn) editBtn.hidden = !item.isCustom;

    const modal = document.getElementById("manual-info-modal");
    if (modal) modal.hidden = false;
  }

  function closeInfoModal() {
    infoModalState = null;
    const modal = document.getElementById("manual-info-modal");
    if (modal) modal.hidden = true;
  }

  function openCustomEditor(targetCollection, defaults = {}) {
    customEditorState = { targetCollection, editId: defaults.id || null };
    setText("custom-editor-heading", defaults.id ? "Modifica Elemento Custom" : "Nuovo Elemento Personalizzato");

    setVal("ce-name", defaults.name || "");
    setVal("ce-subtitle", defaults.subtitle || "Custom");
    setVal("ce-desc", defaults.desc || "");

    const wpSec = document.getElementById("ce-weapon-section");
    const itSec = document.getElementById("ce-item-section");
    const spSec = document.getElementById("ce-species-section");
    if (wpSec) wpSec.hidden = targetCollection !== "weapons";
    if (itSec) itSec.hidden = targetCollection !== "inventory";
    if (spSec) spSec.hidden = targetCollection !== "racialTraits";

    const mods = defaults.mods || emptyMods();
    for (const k of Object.keys(mods)) {
      setVal(`ce-mod-${k}`, mods[k] || 0);
    }

    const modal = document.getElementById("custom-editor-modal");
    if (modal) modal.hidden = false;
  }

  function closeCustomEditor() {
    customEditorState = null;
    const modal = document.getElementById("custom-editor-modal");
    if (modal) modal.hidden = true;
  }

  function saveCustomEditor() {
    if (!customEditorState) return;
    const name = (document.getElementById("ce-name")?.value || "").trim();
    if (!name) {
      alert("Inserisci un nome per l'elemento personalizzato.");
      return;
    }

    const ch = getActiveChar();
    const { targetCollection, editId } = customEditorState;
    const subtitle = (document.getElementById("ce-subtitle")?.value || "").trim() || "Custom";
    const desc = (document.getElementById("ce-desc")?.value || "").trim();

    const mods = {};
    for (const k of Object.keys(emptyMods())) {
      mods[k] = Number(document.getElementById(`ce-mod-${k}`)?.value) || 0;
    }

    if (targetCollection === "weapons") {
      const stat = document.getElementById("ce-wp-stat")?.value || "str";
      const damage = (document.getElementById("ce-wp-damage")?.value || "1d8").trim();
      const range = (document.getElementById("ce-wp-range")?.value || "1,5 m").trim();
      const magicBonus = Number(document.getElementById("ce-wp-magic")?.value) || 0;
      const entry = {
        id: editId || uid("wp"),
        name,
        bonus: "+0",
        damage,
        range,
        weight: 1.5,
        stat,
        magicBonus,
        proficient: true,
        desc,
        subtitle,
        isCustom: true,
        mods
      };
      if (editId) ch.weapons = ch.weapons.map((x) => (x.id === editId ? entry : x));
      else ch.weapons.push(entry);
    } else if (targetCollection === "inventory") {
      const kind = document.getElementById("ce-item-kind")?.value || "gear";
      const acVal = Number(document.getElementById("ce-item-ac")?.value) || 0;
      const weight = Math.max(0, Number(document.getElementById("ce-item-weight")?.value) || 0);
      const qty = Math.max(1, Number(document.getElementById("ce-item-qty")?.value) || 1);
      const entry = {
        id: editId || uid("inv"),
        name,
        qty,
        weight,
        kind,
        baseAC: kind !== "shield" && kind !== "gear" ? acVal : undefined,
        acBonus: kind === "shield" ? acVal : undefined,
        dexCap: kind === "medium" ? 2 : undefined,
        inBag: true,
        inPocket: false,
        equipped: false,
        desc,
        subtitle,
        isCustom: true,
        mods
      };
      if (editId) ch.inventory = ch.inventory.map((x) => (x.id === editId ? entry : x));
      else ch.inventory.push(entry);
    } else {
      const arr = ch[targetCollection] || (ch[targetCollection] = []);
      const entry = {
        id: editId || uid("c"),
        name,
        subtitle,
        desc,
        compactNote: buildCompactNotes({ name, subtitle, desc }),
        pageRef: "Elemento Custom",
        isCustom: true,
        mods
      };
      if (editId) ch[targetCollection] = arr.map((x) => (x.id === editId ? entry : x));
      else arr.push(entry);
    }

    if (["classFeatures", "feats", "racialTraits"].includes(targetCollection)) {
      rebuildCombatQuickRef(ch);
    }

    closeCustomEditor();
    recomputeAll(true);
    saveArchive(false);
    renderAll();
    AppLogger.log("INFO", "COMPENDIO", "Elemento custom salvato", { targetCollection, name });
  }

  /* ------------------------------------------------------------------------
     7. ESPORTAZIONE / STAMPA PDF PULITA SU 4 PAGINE
     ------------------------------------------------------------------------ */
  function injectPrintFixStyle() {
    if (document.getElementById("dnd55-print-fix-style")) return;
    const style = document.createElement("style");
    style.id = "dnd55-print-fix-style";
    style.textContent = `
      .row-handnote {
        font-size: 11px;
        font-style: italic;
        color: #44403c;
        margin-top: 2px;
        line-height: 1.25;
      }
      .picker-dropdown-select {
        padding: 4px 6px;
        border: 1px solid #a8a29e;
        border-radius: 4px;
        background: #fff;
        font-size: 12px;
      }
      @media print {
        @page { size: A4 portrait; margin: 7mm; }
        body { zoom: 0.84; overflow: visible !important; }
        .no-print, .toolbar, .tabs-bar, #btn-download-log, #btn-recalc-hp, .picker-dropdown-select { display: none !important; }
        .sheet-page {
          display: block !important;
          break-after: page;
          page-break-after: always;
          max-width: 100% !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        .sheet-page:last-of-type {
          break-after: auto;
          page-break-after: auto;
        }
        #martial-panels-grid {
          display: grid !important;
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 6px !important;
        }
        #martial-panels-grid .box-panel {
          padding: 6px 8px !important;
          break-inside: avoid;
        }
        .row-handnote {
          font-size: 9px !important;
          line-height: 1.2 !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function exportCompiledSheetPDF() {
    const ch = getActiveChar();
    injectPrintFixStyle();
    recomputeAll(false);
    renderAll();
    saveArchive(false);

    AppLogger.log("INFO", "PDF/STAMPA", "Avvio stampa / esportazione PDF scheda compilata", {
      charId: ch.id,
      charName: ch.fields.charName
    });

    const pages = document.querySelectorAll(".sheet-page");
    const prevStates = [];
    pages.forEach((p) => {
      prevStates.push({ el: p, wasActive: p.classList.contains("active-page") });
      p.classList.add("active-page");
    });

    setTimeout(() => {
      try {
        window.print();
      } finally {
        setTimeout(() => {
          prevStates.forEach((st) => st.el.classList.toggle("active-page", st.wasActive));
        }, 400);
      }
    }, 120);
  }

  window.exportCompiledSheetPDF = exportCompiledSheetPDF;

  /* ------------------------------------------------------------------------
     8. EVENTI & INIZIALIZZAZIONE
     ------------------------------------------------------------------------ */
  function injectLogButton() {
    if (document.getElementById("btn-download-log")) return;
    const bar = document.querySelector(".toolbar-actions") || document.querySelector("header");
    if (!bar) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-download-log";
    btn.className = "action-btn";
    btn.title = "Scarica file di log per debug";
    btn.textContent = "📋 Log";
    btn.addEventListener("click", () => AppLogger.downloadLog());
    bar.appendChild(btn);
  }

  function injectRecalcHpButton() {
    if (document.getElementById("btn-recalc-hp")) return;
    const hpMaxEl = document.getElementById("input-hp-max");
    if (!hpMaxEl || !hpMaxEl.parentElement) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-recalc-hp";
    btn.className = "recalc-mini-btn no-print";
    btn.title = "Ricalcola Punti Ferita Massimi automatici (Livello + Dado Vita + COS)";
    btn.textContent = "🔄";
    btn.addEventListener("click", () => {
      getActiveChar().hpManual = false;
      recomputeAll(true);
      saveArchive(false);
    });
    hpMaxEl.parentElement.appendChild(btn);
  }

  function bindEvents() {
    document.querySelectorAll(".tab-btn[data-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        document.querySelectorAll(".tab-btn[data-target]").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".sheet-page").forEach((sec) => {
          if (target === "all") sec.classList.add("active-page");
          else sec.classList.toggle("active-page", sec.id === target);
        });
        AppLogger.log("INFO", "UI", "Cambio pagina scheda", { target });
      });
    });

    document.querySelectorAll(".mini-mode-btn[data-p3-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        getActiveChar().p4Mode = btn.getAttribute("data-p3-mode") || btn.dataset.p3Mode || "auto";
        saveArchive(false);
        renderPage4Mode(getActiveChar(), getCompendium());
      });
    });

    onChange("select-character", (e) => {
      activeCharId = e.target.value;
      saveArchive(false);
      recomputeAll(true);
      renderAll();
    });

    onClick("btn-new-char", () => {
      const c = defaultCharacter(`Personaggio ${Object.keys(archive).length + 1}`);
      archive[c.id] = c;
      activeCharId = c.id;
      applyCompendiumAutofill({ reason: "new_character" });
    });

    onClick("btn-delete-char", () => {
      const ids = Object.keys(archive);
      if (ids.length <= 1) return;
      delete archive[activeCharId];
      activeCharId = Object.keys(archive)[0];
      saveArchive(false);
      recomputeAll(true);
      renderAll();
    });

    onClick("btn-firebase-sync", (e) => {
      if (e.shiftKey) pullFromFirebase();
      else syncToFirebase();
    });

    onClick("btn-export-pdf", () => exportCompiledSheetPDF());
    onClick("btn-print", () => exportCompiledSheetPDF());

    onChange("input-portrait", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        getActiveChar().fields.portraitDataUrl = String(reader.result || "");
        saveArchive(false);
        renderAll();
      };
      reader.readAsDataURL(file);
    });

    onChange("select-class", (e) => {
      const f = getActiveChar().fields;
      f.charClass = e.target.value;
      f.charSubclass = "";
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "class_change" });
    });

    onChange("input-level", (e) => {
      getActiveChar().fields.charLevel = Math.max(1, Math.min(20, Number(e.target.value) || 1));
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "level_change" });
    });

    onChange("select-subclass", (e) => {
      getActiveChar().fields.charSubclass = e.target.value;
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "subclass_change" });
    });

    onChange("select-species", (e) => {
      getActiveChar().fields.species = e.target.value;
      applyCompendiumAutofill({ applySpecies: true, applyClass: false, applyBackground: false, reason: "species_change" });
    });

    onChange("select-background", (e) => {
      getActiveChar().fields.background = e.target.value;
      applyCompendiumAutofill({ applySpecies: false, applyClass: false, applyBackground: true, reason: "background_change" });
    });

    onClick("btn-recalc-ac", () => {
      getActiveChar().acManual = false;
      recomputeAll(true);
      saveArchive(false);
    });

    onClick("btn-recalc-weapons", () => {
      recomputeAll(true);
      saveArchive(false);
      renderWeaponsList(getActiveChar());
    });

    onClick("btn-add-weapon", () => {
      const q = (document.getElementById("search-weapon")?.value || "").trim();
      if (!q) { openCustomEditor("weapons"); return; }
      const found = findInCompendium("weapon", q);
      const ch = getActiveChar();
      const pb = profBonusFromLevel(ch.fields.charLevel);
      if (found) {
        const abMod = modFromScore(ch.fields[`score_${found.ability || "str"}`] || 10);
        ch.weapons.push({
          id: uid("wp"),
          weaponKey: q.toLowerCase(),
          name: found.name,
          bonus: fmtMod(abMod + pb),
          damage: `${found.damage || "1d8"} ${found.dmgType || ""}`.trim(),
          range: found.range || "1,5 m",
          weight: Number(found.weight) || 1,
          stat: found.ability || "str",
          magicBonus: 0,
          proficient: true,
          desc: (found.properties || []).join(", "),
          pageRef: found.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
        document.getElementById("search-weapon").value = "";
        recomputeAll(false);
        saveArchive(false);
        renderWeaponsList(ch);
      } else {
        openCustomEditor("weapons", { name: q });
      }
    });

    onClick("btn-add-quickref", () => {
      const q = (document.getElementById("search-quickref")?.value || "").trim();
      if (!q) { openCustomEditor("quickRef"); return; }
      const found = findInCompendium("feat", q) || findInCompendium("feature", q);
      const ch = getActiveChar();
      if (found) {
        ch.quickRef.push({
          id: uid("qr"),
          name: found.name,
          subtitle: found.sourceName || found.category || "Compendio 2024",
          desc: found.desc || "",
          compactNote: buildCompactNotes(found),
          pageRef: found.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
        document.getElementById("search-quickref").value = "";
        saveArchive(false);
        renderQuickRefList(ch);
      } else {
        openCustomEditor("quickRef", { name: q });
      }
    });

    onClick("btn-add-racial-trait", () => {
      const q = (document.getElementById("search-racial-trait")?.value || "").trim();
      if (!q) { openCustomEditor("racialTraits"); return; }
      const found = findInCompendium("species", q);
      const ch = getActiveChar();
      if (found) {
        for (const t of toArraySafe(found.traits)) {
          ch.racialTraits.push({
            id: uid("sp"),
            name: t.name,
            subtitle: found.name,
            desc: t.desc || "",
            compactNote: buildCompactNotes(t),
            pageRef: t.pageRef || found.pageRef || "Manuale del Giocatore 2024",
            isCustom: false,
            mods: emptyMods()
          });
        }
        document.getElementById("search-racial-trait").value = "";
        rebuildCombatQuickRef(ch);
        recomputeAll(false);
        saveArchive(false);
        renderAll();
      } else {
        openCustomEditor("racialTraits", { name: q });
      }
    });

    onClick("btn-add-class-feature", () => {
      const q = (document.getElementById("search-class-feature")?.value || "").trim();
      if (!q) { openCustomEditor("classFeatures"); return; }
      const found = findInCompendium("feature", q);
      const ch = getActiveChar();
      if (found) {
        ch.classFeatures.push({
          id: uid("cf"),
          name: found.name,
          subtitle: `${found.sourceName || "Classe"} • Liv. ${found.level || 1}`,
          desc: found.desc || "",
          compactNote: buildCompactNotes(found),
          pageRef: found.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
        document.getElementById("search-class-feature").value = "";
        rebuildCombatQuickRef(ch);
        saveArchive(false);
        renderAll();
      } else {
        openCustomEditor("classFeatures", { name: q });
      }
    });

    onClick("btn-add-feat", () => {
      const q = (document.getElementById("search-feat")?.value || "").trim();
      if (!q) { openCustomEditor("feats"); return; }
      const found = findInCompendium("feat", q);
      const ch = getActiveChar();
      if (found) {
        ch.feats.push({
          id: uid("ft"),
          name: found.name,
          subtitle: found.category || "Talento 2024",
          desc: found.desc || "",
          compactNote: buildCompactNotes(found),
          pageRef: found.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
        document.getElementById("search-feat").value = "";
        rebuildCombatQuickRef(ch);
        recomputeAll(false);
        saveArchive(false);
        renderAll();
      } else {
        openCustomEditor("feats", { name: q });
      }
    });

    onClick("btn-add-item", () => {
      const q = (document.getElementById("search-item")?.value || "").trim();
      if (!q) { openCustomEditor("inventory"); return; }
      const found = findInCompendium("item", q);
      const ch = getActiveChar();
      if (found) {
        ch.inventory.push({
          id: uid("inv"),
          name: found.name,
          qty: 1,
          weight: Number(found.weight) || 0,
          kind: found._isArmor ? (found.kind || found.cat || "armor") : "gear",
          baseAC: found.baseAC,
          acBonus: found.acBonus,
          dexCap: found.dexCap,
          inBag: true,
          inPocket: false,
          equipped: false,
          desc: found.desc || found.note || "",
          pageRef: found.pageRef || "Manuale del Giocatore 2024",
          isCustom: false,
          mods: emptyMods()
        });
        document.getElementById("search-item").value = "";
        recomputeAll(false);
        saveArchive(false);
        renderInventoryList(ch);
      } else {
        openCustomEditor("inventory", { name: q });
      }
    });

    onClick("btn-close-info-modal", () => closeInfoModal());
    onClick("btn-ok-info-modal", () => closeInfoModal());
    onClick("btn-close-custom-editor", () => closeCustomEditor());
    onClick("btn-cancel-custom-editor", () => closeCustomEditor());
    onClick("btn-save-custom-editor", () => saveCustomEditor());

    onClick("btn-edit-custom-from-info", () => {
      if (!infoModalState) return;
      const ch = getActiveChar();
      const item = toArraySafe(ch[infoModalState.colName]).find((x) => x.id === infoModalState.itemId);
      const col = infoModalState.colName;
      closeInfoModal();
      if (item) openCustomEditor(col, item);
    });

    document.addEventListener("input", (e) => {
      const el = e.target;
      const ch = getActiveChar();

      if (el.dataset?.field) {
        const key = el.dataset.field;
        if (key === "xp") {
          ch.fields.xp = Math.max(0, Number(el.value) || 0);
          const leveled = syncLevelFromXP(ch);
          if (!leveled) {
            recomputeAll(false);
            saveArchive(false);
          }
          return;
        }

        if (el.type === "checkbox") {
          ch.fields[key] = Boolean(el.checked);
        } else if (el.type === "number") {
          ch.fields[key] = Number(el.value);
          if (key === "ac") ch.acManual = true;
          if (key === "hpMax") ch.hpManual = true;
        } else {
          ch.fields[key] = el.value;
        }
        recomputeAll(false);
        saveArchive(false);
      } else if (el.dataset?.invQty) {
        const item = ch.inventory.find((x) => x.id === el.dataset.invQty);
        if (item) {
          item.qty = Math.max(0, Number(el.value) || 0);
          recomputeAll(false);
          saveArchive(false);
        }
      }
    });

    document.addEventListener("change", (e) => {
      const el = e.target;
      const ch = getActiveChar();

      if (el.dataset?.field === "xp") {
        ch.fields.xp = Math.max(0, Number(el.value) || 0);
        const leveled = syncLevelFromXP(ch);
        if (!leveled) {
          recomputeAll(false);
          saveArchive(false);
        }
        return;
      }

      if (el.dataset?.spellPrep) {
        const sp = ch.spells.find((x) => x.id === el.dataset.spellPrep);
        if (sp) {
          sp.prepared = Boolean(el.checked);
          saveArchive(false);
        }
      } else if (el.dataset?.invFlag && el.dataset?.itemId) {
        const flag = el.dataset.invFlag;
        const item = ch.inventory.find((x) => x.id === el.dataset.itemId);
        if (item) {
          item[flag] = Boolean(el.checked);
          if (flag === "equipped") {
            ch.acManual = false;
            if (item.equipped && item.kind && item.kind !== "shield" && item.kind !== "gear") {
              for (const other of ch.inventory) {
                if (other.id !== item.id && other.kind && other.kind !== "shield" && other.kind !== "gear") {
                  other.equipped = false;
                }
              }
            }
          }
          recomputeAll(false);
          saveArchive(false);
          renderInventoryList(ch);
        }
      }
    });

    document.addEventListener("click", (e) => {
      const el = e.target;
      const ch = getActiveChar();

      if (el.classList?.contains("prof-dot") && el.dataset.profField) {
        const field = el.dataset.profField;
        const nextRank = ((Number(ch.profs[field]) || 0) + 1) % 3;
        ch.profs[field] = nextRank;
        recomputeAll(false);
        saveArchive(false);
        return;
      }

      const infoBtn = el.closest("[data-info-item]");
      if (infoBtn) {
        openInfoModalByItem(infoBtn.dataset.infoItem, infoBtn.dataset.itemId);
        return;
      }

      const delBtn = el.closest("[data-del-item]");
      if (delBtn) {
        const col = delBtn.dataset.delItem;
        const id = delBtn.dataset.itemId;
        if (Array.isArray(ch[col])) {
          ch[col] = ch[col].filter((x) => x.id !== id);
          if (["classFeatures", "feats", "racialTraits"].includes(col)) {
            rebuildCombatQuickRef(ch);
          }
          recomputeAll(false);
          saveArchive(false);
          renderAll();
        }
        return;
      }

      const addSpBtn = el.closest("[data-add-spell-level]");
      if (addSpBtn) {
        const lv = Number(addSpBtn.dataset.addSpellLevel) || 0;
        const compSpells = toArraySafe(getCompendium().spells);
        const picked = compSpells.find((s) => (Number(s.level) || 0) === lv);
        const name = prompt(
          `Nome incantesimo (Livello ${lv}):`,
          picked ? picked.name : ""
        );
        if (!name || !name.trim()) return;
        const match = compSpells.find((s) => String(s.name || "").toLowerCase() === name.trim().toLowerCase());
        ch.spells.push({
          id: uid("sp"),
          name: name.trim(),
          level: lv,
          school: match?.school || "",
          desc: match?.desc || "",
          pageRef: match?.pageRef || "Manuale del Giocatore 2024",
          prepared: true
        });
        saveArchive(false);
        renderSpellsList(ch);
      }
    });
  }

  function setVal(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = val !== undefined && val !== null ? String(val) : "";
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val !== undefined && val !== null ? String(val) : "";
  }

  function onClick(id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
  }

  function onChange(id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", fn);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    AppLogger.log("INFO", "SYSTEM", "DOM caricato, avvio scheda");
    injectPrintFixStyle();
    injectLogButton();
    injectRecalcHpButton();
    loadArchiveFromLocal();
    bindEvents();
    recomputeAll(true);
    renderAll();
    AppLogger.log("INFO", "SYSTEM", "Scheda pronta all'uso", {
      activeCharId,
      compendiumVersion: getCompendium().meta?.version || "unknown"
    });
  });
})();
