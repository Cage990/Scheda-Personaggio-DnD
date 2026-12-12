/* ==========================================================================
   APP.JS - Scheda Personaggio D&D 5.5e (Edizione 2024)
   Include:
   - AppLogger (registro completo + esportazione file .txt per debug)
   - Autocompilazione allineata a COMPENDIUM_2024 (italiano)
   - Gestione archivio locale + sincronizzazione Firebase
   - Esportazione / Stampa PDF della scheda compilata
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
      } catch (_) {
        // Ignora eventuale quota piena su localStorage
      }

      const prefix = `[${entry.level}][${entry.category}] ${entry.message}`;
      if (entry.level === "ERROR") {
        console.error(prefix, entry.data || "");
      } else if (entry.level === "WARN") {
        console.warn(prefix, entry.data || "");
      } else {
        console.log(prefix, entry.data || "");
      }
    },

    clear() {
      this.entries = [];
      try {
        localStorage.removeItem(LOG_STORAGE_KEY);
      } catch (_) {}
      this.log("INFO", "SYSTEM", "Registro svuotato dall'utente");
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
     2. COSTANTI, STATO E COMPENDIO
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = "dnd55_character_archive_v1";
  const ACTIVE_KEY = "dnd55_active_char_id_v1";
  const FIREBASE_BASE_URL = "https://dnd-55e-default-rtdb.europe-west1.firebasedatabase.app";

  const ABILITY_KEYS = ["str", "dex", "con", "int", "wis", "cha"];
  const SKILL_DEFS = [
    { key: "acrobatics", label: "Acrobazia", ability: "dex" },
    { key: "animal_handling", label: "Addestrare Animali", ability: "wis" },
    { key: "arcana", label: "Arcano", ability: "int" },
    { key: "athletics", label: "Atletica", ability: "str" },
    { key: "deception", label: "Inganno", ability: "cha" },
    { key: "history", label: "Storia", ability: "int" },
    { key: "insight", label: "Intuizione", ability: "wis" },
    { key: "intimidation", label: "Intimidire", ability: "cha" },
    { key: "investigation", label: "Indagare", ability: "int" },
    { key: "medicine", label: "Medicina", ability: "wis" },
    { key: "nature", label: "Natura", ability: "int" },
    { key: "perception", label: "Percezione", ability: "wis" },
    { key: "performance", label: "Intrattenimento", ability: "cha" },
    { key: "persuasion", label: "Persuasione", ability: "cha" },
    { key: "religion", label: "Religione", ability: "int" },
    { key: "sleight_of_hand", label: "Rapidità di Mano", ability: "dex" },
    { key: "stealth", label: "Furtività", ability: "dex" },
    { key: "survival", label: "Sopravvivenza", ability: "wis" }
  ];

  const SPELL_LEVEL_LABELS = {
    0: "Trucchetti (Liv. 0)",
    1: "Incantesimi di 1° Livello",
    2: "Incantesimi di 2° Livello",
    3: "Incantesimi di 3° Livello",
    4: "Incantesimi di 4° Livello",
    5: "Incantesimi di 5° Livello"
  };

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

  function uid(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function defaultCharacter(name = "Nuovo Avventuriero") {
    return {
      id: uid("char"),
      updatedAt: Date.now(),
      identity: {
        name,
        playerName: "",
        classKey: "guerriero",
        subclassKey: "",
        level: 1,
        speciesKey: "umano",
        backgroundKey: "soldato",
        alignment: "Neutrale Buono",
        xp: 0,
        size: "Media",
        speed: 9,
        darkvision: 0,
        initiativeMisc: 0,
        portraitDataUrl: ""
      },
      abilities: {
        str: { score: 15, saveProf: false },
        dex: { score: 14, saveProf: false },
        con: { score: 14, saveProf: false },
        int: { score: 10, saveProf: false },
        wis: { score: 12, saveProf: false },
        cha: { score: 10, saveProf: false }
      },
      skills: Object.fromEntries(SKILL_DEFS.map((s) => [s.key, 0])), // 0=nessuna, 1=competenza, 2=maestria
      combat: {
        ac: 14,
        acManual: false,
        acBreakdown: "Calcolo automatico",
        hpMax: 12,
        hpCurrent: 12,
        hpTemp: 0,
        hitDiceTotal: 1,
        hitDiceUsed: 0,
        hitDieType: "d10",
        deathSavesSuccess: 0,
        deathSavesFail: 0,
        conditions: "",
        defenses: "Nessuna"
      },
      attacks: [],
      proficiencies: {
        armor: { light: false, medium: false, heavy: false, shields: false },
        weapons: { simple: false, martial: false },
        tools: "",
        languages: "Comune"
      },
      traits: {
        speciesTraits: [],
        classFeatures: [],
        featsList: []
      },
      inventory: {
        coins: { cp: 0, sp: 0, ep: 0, gp: 14, pp: 0 },
        items: [],
        attunementNotes: "",
        backgroundEquipment: ""
      },
      bio: {
        appearance: "",
        backstory: "",
        allies: "",
        notes: ""
      },
      spells: {
        castingAbility: "int",
        spellSaveDC: 10,
        spellAttackBonus: 0,
        slots: {
          1: { max: 0, used: 0 },
          2: { max: 0, used: 0 },
          3: { max: 0, used: 0 },
          4: { max: 0, used: 0 },
          5: { max: 0, used: 0 }
        },
        list: []
      },
      quickUses: []
    };
  }

  let archive = {};
  let activeCharId = null;
  let customEditorContext = null;

  function getActiveChar() {
    if (!activeCharId || !archive[activeCharId]) {
      const ids = Object.keys(archive);
      if (ids.length > 0) {
        activeCharId = ids[0];
      } else {
        const c = defaultCharacter();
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
          AppLogger.log("INFO", "ARCHIVIO", "Archivio caricato da localStorage", {
            charactersCount: Object.keys(archive).length
          });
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
      AppLogger.log("INFO", "ARCHIVIO", "Creato personaggio iniziale predefinito", { id: first.id });
    }
  }

  function saveArchive(syncCloud = false) {
    const ch = getActiveChar();
    ch.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
      localStorage.setItem(ACTIVE_KEY, activeCharId);
    } catch (err) {
      AppLogger.log("ERROR", "ARCHIVIO", "Errore salvataggio localStorage", { error: err.message });
    }

    if (syncCloud) {
      syncToFirebase();
    }
  }

  async function syncToFirebase() {
    setCloudStatus("syncing", "☁️ Sync...");
    AppLogger.log("INFO", "FIREBASE", "Avvio push archivio su Firebase Realtime Database");
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/characters.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(archive)
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      setCloudStatus("ok", "☁️ Sincronizzato");
      AppLogger.log("INFO", "FIREBASE", "Push completato con successo", {
        charactersCount: Object.keys(archive).length
      });
    } catch (err) {
      setCloudStatus("error", "☁️ Errore sync");
      AppLogger.log("ERROR", "FIREBASE", "Errore durante il push su Firebase", { error: err.message });
    }
  }

  async function pullFromFirebase() {
    setCloudStatus("syncing", "☁️ Lettura...");
    AppLogger.log("INFO", "FIREBASE", "Avvio pull archivio da Firebase Realtime Database");
    try {
      const res = await fetch(`${FIREBASE_BASE_URL}/characters.json`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      if (data && typeof data === "object" && Object.keys(data).length > 0) {
        archive = data;
        if (!archive[activeCharId]) {
          activeCharId = Object.keys(archive)[0];
        }
        saveArchive(false);
        renderAll();
        setCloudStatus("ok", "☁️ Aggiornato");
        AppLogger.log("INFO", "FIREBASE", "Pull completato e scheda aggiornata", {
          charactersCount: Object.keys(archive).length,
          activeCharId
        });
      } else {
        setCloudStatus("ok", "☁️ Vuoto");
        AppLogger.log("WARN", "FIREBASE", "Nessun personaggio trovato su Firebase");
      }
    } catch (err) {
      setCloudStatus("error", "☁️ Errore cloud");
      AppLogger.log("ERROR", "FIREBASE", "Errore durante il pull da Firebase", { error: err.message });
    }
  }

  function setCloudStatus(state, label) {
    const el = document.getElementById("cloud-status");
    if (!el) return;
    el.textContent = label;
    el.dataset.state = state;
  }

  /* ------------------------------------------------------------------------
     4. AUTOCOMPILAZIONE DAL COMPENDIO 2024 (ITALIANO)
     ------------------------------------------------------------------------ */
  function applyCompendiumAutofill(options = {}) {
    const {
      applySpecies = true,
      applyClass = true,
      applyBackground = true,
      reason = "manual"
    } = options;

    const comp = getCompendium();
    const ch = getActiveChar();
    const lvl = Math.max(1, Math.min(20, Number(ch.identity.level) || 1));

    AppLogger.log("INFO", "AUTOFILL", "Avvio autocompilazione dal Compendio 2024", {
      reason,
      charId: ch.id,
      level: lvl,
      speciesKey: ch.identity.speciesKey,
      classKey: ch.identity.classKey,
      subclassKey: ch.identity.subclassKey,
      backgroundKey: ch.identity.backgroundKey
    });

    // A. SPECIE
    if (applySpecies) {
      const sp = comp.species && comp.species[ch.identity.speciesKey];
      if (sp) {
        ch.identity.size = sp.size || ch.identity.size;
        ch.identity.speed = Number.isFinite(Number(sp.speed)) ? Number(sp.speed) : ch.identity.speed;
        ch.identity.darkvision = Number.isFinite(Number(sp.darkvision)) ? Number(sp.darkvision) : 0;

        const baseLangs = Array.isArray(sp.languages) ? sp.languages.join(", ") : "Comune";
        ch.proficiencies.languages = baseLangs;

        ch.traits.speciesTraits = toArraySafe(sp.traits).map((t) => ({
          id: uid("sp_trait"),
          name: t.name || "Tratto di Specie",
          desc: t.desc || "",
          pageRef: t.pageRef || sp.pageRef || ""
        }));

        AppLogger.log("INFO", "AUTOFILL", "Specie applicata", {
          species: sp.name,
          speed: ch.identity.speed,
          darkvision: ch.identity.darkvision,
          traitsCount: ch.traits.speciesTraits.length
        });
      } else {
        AppLogger.log("WARN", "AUTOFILL", "Specie non trovata nel compendio", {
          speciesKey: ch.identity.speciesKey
        });
      }
    }

    // B. CLASSE & SOTTOCLASSE
    if (applyClass) {
      const cls = comp.classes && comp.classes[ch.identity.classKey];
      if (cls) {
        ch.combat.hitDieType = cls.hitDie || "d8";
        ch.combat.hitDiceTotal = lvl;
        if (Number(ch.combat.hitDiceUsed) > lvl) {
          ch.combat.hitDiceUsed = lvl;
        }

        // Tiri salvezza competenti
        const saveList = Array.isArray(cls.saves) ? cls.saves : [];
        for (const k of ABILITY_KEYS) {
          if (ch.abilities[k]) {
            ch.abilities[k].saveProf = saveList.includes(k);
          }
        }

        // Competenze armature e armi
        const ap = cls.armorProfs || {};
        ch.proficiencies.armor = {
          light: Boolean(ap.light),
          medium: Boolean(ap.medium),
          heavy: Boolean(ap.heavy),
          shields: Boolean(ap.shields)
        };

        const wp = cls.weaponProfs || {};
        ch.proficiencies.weapons = {
          simple: Boolean(wp.simple),
          martial: Boolean(wp.martial)
        };

        // Strumenti e linguaggi extra della classe
        const toolsArr = [];
        if (Array.isArray(cls.extraTools)) toolsArr.push(...cls.extraTools);

        const langsArr = ch.proficiencies.languages
          ? ch.proficiencies.languages.split(",").map((s) => s.trim()).filter(Boolean)
          : [];
        if (Array.isArray(cls.extraLanguages)) {
          for (const l of cls.extraLanguages) {
            if (!langsArr.includes(l)) langsArr.push(l);
          }
        }
        ch.proficiencies.languages = langsArr.join(", ");

        // Privilegi di classe filtrati per livello esatto
        const classFeats = toArraySafe(cls.features)
          .filter((f) => (Number(f.level) || 1) <= lvl)
          .sort((a, b) => (Number(a.level) || 1) - (Number(b.level) || 1))
          .map((f) => ({
            id: uid("cls_feat"),
            level: Number(f.level) || 1,
            source: cls.name,
            name: f.name || "Privilegio di Classe",
            desc: f.desc || "",
            pageRef: f.pageRef || cls.pageRef || ""
          }));

        // Privilegi della sottoclasse (se selezionata e livello >= livello sottoclasse)
        const subKey = ch.identity.subclassKey;
        const sub = subKey && cls.subclasses ? cls.subclasses[subKey] : null;
        if (sub && lvl >= (Number(sub.level) || 3)) {
          const subFeats = toArraySafe(sub.features)
            .filter((f) => (Number(f.level) || 1) <= lvl)
            .sort((a, b) => (Number(a.level) || 1) - (Number(b.level) || 1))
            .map((f) => ({
              id: uid("sub_feat"),
              level: Number(f.level) || 1,
              source: `${cls.name} (${sub.name})`,
              name: f.name || "Privilegio di Sottoclasse",
              desc: f.desc || "",
              pageRef: f.pageRef || sub.pageRef || ""
            }));
          classFeats.push(...subFeats);
        }

        ch.traits.classFeatures = classFeats;

        if (toolsArr.length > 0 && !ch.proficiencies.tools) {
          ch.proficiencies.tools = toolsArr.join(", ");
        }

        AppLogger.log("INFO", "AUTOFILL", "Classe applicata", {
          className: cls.name,
          subclassName: sub ? sub.name : "nessuna",
          hitDie: ch.combat.hitDieType,
          saves: saveList,
          featuresCount: ch.traits.classFeatures.length
        });
      } else {
        AppLogger.log("WARN", "AUTOFILL", "Classe non trovata nel compendio", {
          classKey: ch.identity.classKey
        });
      }
    }

    // C. BACKGROUND & TALENTO DI ORIGINE
    if (applyBackground) {
      const bg = comp.backgrounds && comp.backgrounds[ch.identity.backgroundKey];
      if (bg) {
        if (Array.isArray(bg.skills)) {
          for (const sk of bg.skills) {
            if (ch.skills[sk] === 0) {
              ch.skills[sk] = 1;
            }
          }
        }

        if (bg.tool) {
          const curTools = ch.proficiencies.tools
            ? ch.proficiencies.tools.split(",").map((s) => s.trim()).filter(Boolean)
            : [];
          if (!curTools.includes(bg.tool)) {
            curTools.push(bg.tool);
          }
          ch.proficiencies.tools = curTools.join(", ");
        }

        if (bg.equipment && !ch.inventory.backgroundEquipment) {
          ch.inventory.backgroundEquipment = bg.equipment;
        }

        if (bg.featKey && comp.feats && comp.feats[bg.featKey]) {
          const featObj = comp.feats[bg.featKey];
          const alreadyHas = ch.traits.featsList.some(
            (item) => item.name.toLowerCase() === String(featObj.name).toLowerCase()
          );
          if (!alreadyHas) {
            ch.traits.featsList.unshift({
              id: uid("feat"),
              name: featObj.name,
              category: featObj.category || "Origine",
              desc: featObj.desc || "",
              pageRef: featObj.pageRef || bg.pageRef || ""
            });
          }
        }

        AppLogger.log("INFO", "AUTOFILL", "Background applicato", {
          backgroundName: bg.name,
          skills: bg.skills,
          tool: bg.tool,
          featKey: bg.featKey
        });
      }
    }

    recomputeDerivedStats(false);
    saveArchive(true);
    renderAll();
  }

  function recomputeDerivedStats(logDetails = true) {
    const ch = getActiveChar();
    const comp = getCompendium();
    const lvl = Math.max(1, Math.min(20, Number(ch.identity.level) || 1));
    const pb = profBonusFromLevel(lvl);

    const dexMod = modFromScore(ch.abilities.dex?.score);
    const conMod = modFromScore(ch.abilities.con?.score);

    // Calcolo CA automatica se non impostata manualmente
    if (!ch.combat.acManual) {
      let ac = 10 + dexMod;
      let breakdown = `Base 10 + DES (${fmtMod(dexMod)})`;

      const clsKey = ch.identity.classKey;
      const equippedArmor = ch.inventory.items.find((it) => it.equipped && it.kind && it.kind !== "shield");
      const equippedShield = ch.inventory.items.find((it) => it.equipped && it.kind === "shield");

      if (equippedArmor) {
        const baseArm = Number(equippedArmor.baseAC) || 10;
        if (equippedArmor.kind === "light") {
          ac = baseArm + dexMod;
          breakdown = `${equippedArmor.name} (${baseArm}) + DES (${fmtMod(dexMod)})`;
        } else if (equippedArmor.kind === "medium") {
          const cap = equippedArmor.dexCap !== undefined && equippedArmor.dexCap !== null ? Number(equippedArmor.dexCap) : 2;
          const appliedDex = Math.min(dexMod, cap);
          ac = baseArm + appliedDex;
          breakdown = `${equippedArmor.name} (${baseArm}) + DES max ${cap} (${fmtMod(appliedDex)})`;
        } else if (equippedArmor.kind === "heavy") {
          ac = baseArm;
          breakdown = `${equippedArmor.name} (${baseArm}, armatura pesante)`;
        }
      } else {
        if (clsKey === "barbaro") {
          ac = 10 + dexMod + conMod;
          breakdown = `Difesa Senza Armatura (10 + DES ${fmtMod(dexMod)} + COS ${fmtMod(conMod)})`;
        } else if (clsKey === "monaco" || clsKey === "stregone") {
          const wisOrCha = clsKey === "monaco"
            ? modFromScore(ch.abilities.wis?.score)
            : modFromScore(ch.abilities.cha?.score);
          if (!equippedShield) {
            ac = 10 + dexMod + wisOrCha;
            breakdown = `Senza Armatura (10 + DES ${fmtMod(dexMod)} + mod. ${fmtMod(wisOrCha)})`;
          }
        }
      }

      // Talento Stile Difesa (+1 CA con armatura)
      const hasDefenseStyle = ch.traits.featsList.some(
        (f) => String(f.name || "").toLowerCase().includes("difesa") && equippedArmor
      );
      if (hasDefenseStyle) {
        ac += 1;
        breakdown += " + Difesa (+1)";
      }

      if (equippedShield) {
        const bonus = Number(equippedShield.acBonus) || 2;
        ac += bonus;
        breakdown += ` + Scudo (+${bonus})`;
      }

      ch.combat.ac = ac;
      ch.combat.acBreakdown = breakdown;
    }

    // CD e Bonus Attacco Incantesimi
    const castKey = ABILITY_KEYS.includes(ch.spells.castingAbility) ? ch.spells.castingAbility : "int";
    const castMod = modFromScore(ch.abilities[castKey]?.score);
    ch.spells.spellSaveDC = 8 + pb + castMod;
    ch.spells.spellAttackBonus = pb + castMod;

    // Aggiorna tiri per colpire delle armi collegate al compendio
    for (const atk of ch.attacks) {
      const wKey = atk.weaponKey;
      const wDef = wKey && comp.equipment?.weapons ? comp.equipment.weapons[wKey] : null;
      const abKey = wDef?.ability || atk.ability || "str";
      const abMod = modFromScore(ch.abilities[abKey]?.score);
      const profAdd = atk.proficient !== false ? pb : 0;
      const misc = Number(atk.bonusMisc) || 0;
      atk.hitBonus = abMod + profAdd + misc;
    }

    if (logDetails) {
      AppLogger.log("INFO", "CALCOLO", "Statistiche derivate ricalcolate", {
        level: lvl,
        profBonus: pb,
        ac: ch.combat.ac,
        acManual: ch.combat.acManual,
        spellSaveDC: ch.spells.spellSaveDC,
        spellAttackBonus: ch.spells.spellAttackBonus
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. RENDERING INTERFACCIA (4 PAGINE + MODALI + LOG)
     ------------------------------------------------------------------------ */
  function renderAll() {
    const ch = getActiveChar();
    const comp = getCompendium();
    const lvl = Math.max(1, Math.min(20, Number(ch.identity.level) || 1));
    const pb = profBonusFromLevel(lvl);

    renderArchiveSelect();
    populateCatalogSelects(comp);

    // Intestazione e Identità
    setVal("char-name", ch.identity.name);
    setVal("player-name", ch.identity.playerName);
    setVal("char-level", lvl);
    setText("prof-bonus-display", `+${pb}`);
    setVal("char-class", ch.identity.classKey);
    populateSubclassSelect(comp, ch.identity.classKey, ch.identity.subclassKey);
    setVal("char-species", ch.identity.speciesKey);
    setVal("char-background", ch.identity.backgroundKey);
    setVal("char-alignment", ch.identity.alignment);
    setVal("char-xp", ch.identity.xp);
    setVal("char-size", ch.identity.size);
    setVal("char-speed", ch.identity.speed);
    setVal("char-darkvision", ch.identity.darkvision);
    setVal("char-init-misc", ch.identity.initiativeMisc);

    // Ritratto
    const imgEl = document.getElementById("char-portrait-img");
    if (imgEl) {
      if (ch.identity.portraitDataUrl) {
        imgEl.src = ch.identity.portraitDataUrl;
        imgEl.style.display = "block";
      } else {
        imgEl.removeAttribute("src");
        imgEl.style.display = "none";
      }
    }

    // Caratteristiche, Tiri Salvezza e Abilità
    renderAbilitiesAndSkills(ch, pb);

    // Combattimento e Riferimento Rapido
    setVal("combat-ac", ch.combat.ac);
    const acManualChk = document.getElementById("combat-ac-manual");
    if (acManualChk) acManualChk.checked = Boolean(ch.combat.acManual);
    setText("combat-ac-breakdown", ch.combat.acBreakdown || "");
    setVal("combat-hp-max", ch.combat.hpMax);
    setVal("combat-hp-current", ch.combat.hpCurrent);
    setVal("combat-hp-temp", ch.combat.hpTemp);
    setVal("combat-hd-type", ch.combat.hitDieType);
    setVal("combat-hd-total", ch.combat.hitDiceTotal);
    setVal("combat-hd-used", ch.combat.hitDiceUsed);
    setVal("combat-conditions", ch.combat.conditions);
    setVal("combat-defenses", ch.combat.defenses);

    const initTotal = modFromScore(ch.abilities.dex?.score) + (Number(ch.identity.initiativeMisc) || 0);
    setText("initiative-display", fmtMod(initTotal));

    const percMod = modFromScore(ch.abilities.wis?.score) + skillBonus(ch.skills.perception, pb);
    const invMod = modFromScore(ch.abilities.int?.score) + skillBonus(ch.skills.investigation, pb);
    setText("passive-perception", 10 + percMod);
    setText("passive-investigation", 10 + invMod);

    renderDeathSaves(ch);
    renderAttacksTable(ch);
    renderQuickUses(ch);

    // Pagina 2: Competenze, Tratti e Talenti
    renderProficiencies(ch);
    renderTraitsLists(ch);

    // Pagina 3: Inventario, Monete e Biografia
    renderInventoryAndCoins(ch);
    renderBio(ch);

    // Pagina 4: Incantesimi
    renderSpells(ch);
  }

  function skillBonus(rank, pb) {
    if (rank === 2) return pb * 2;
    if (rank === 1) return pb;
    return 0;
  }

  function renderArchiveSelect() {
    const sel = document.getElementById("archive-select");
    if (!sel) return;
    sel.innerHTML = "";
    for (const [id, c] of Object.entries(archive)) {
      const opt = document.createElement("option");
      opt.value = id;
      const clsName = getCompendium().classes?.[c.identity?.classKey]?.name || c.identity?.classKey || "";
      const lvl = c.identity?.level || 1;
      opt.textContent = `${c.identity?.name || "Senza nome"} (${clsName} Liv. ${lvl})`;
      if (id === activeCharId) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function populateCatalogSelects(comp) {
    fillSelectFromMap("char-class", comp.classes, "-- Seleziona Classe --");
    fillSelectFromMap("char-species", comp.species, "-- Seleziona Specie --");
    fillSelectFromMap("char-background", comp.backgrounds, "-- Seleziona Background --");
    fillSelectFromMap("catalog-feat-select", comp.feats, "-- Seleziona Talento 2024 --");
    fillSelectFromMap("catalog-weapon-select", comp.equipment?.weapons, "-- Seleziona Arma --");
    fillSelectFromMap("catalog-armor-select", comp.equipment?.armor, "-- Seleziona Armatura / Scudo --");

    const itemSel = document.getElementById("catalog-item-select");
    if (itemSel) {
      const prev = itemSel.value;
      itemSel.innerHTML = `<option value="">-- Seleziona Oggetto --</option>`;
      toArraySafe(comp.equipment?.items).forEach((it, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${it.name} (${it.weight || 0} kg)`;
        itemSel.appendChild(opt);
      });
      if (prev) itemSel.value = prev;
    }

    const spellSel = document.getElementById("catalog-spell-select");
    if (spellSel) {
      const prev = spellSel.value;
      spellSel.innerHTML = `<option value="">-- Seleziona Incantesimo --</option>`;
      toArraySafe(comp.spells).forEach((sp, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${sp.name} (Liv. ${sp.level} - ${sp.school})`;
        spellSel.appendChild(opt);
      });
      if (prev) spellSel.value = prev;
    }
  }

  function populateSubclassSelect(comp, classKey, selectedSubKey) {
    const sel = document.getElementById("char-subclass");
    if (!sel) return;
    sel.innerHTML = `<option value="">-- Nessuna / Liv. 3+ --</option>`;
    const subs = comp.classes?.[classKey]?.subclasses || {};
    for (const [k, v] of Object.entries(subs)) {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `${v.name} (Liv. ${v.level || 3})`;
      if (k === selectedSubKey) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function fillSelectFromMap(elId, mapObj, placeholder) {
    const sel = document.getElementById(elId);
    if (!sel || !mapObj || typeof mapObj !== "object") return;
    const prev = sel.value;
    sel.innerHTML = `<option value="">${placeholder}</option>`;
    for (const [k, v] of Object.entries(mapObj)) {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = v.name || k;
      sel.appendChild(opt);
    }
    if (prev && mapObj[prev]) sel.value = prev;
  }

  function renderAbilitiesAndSkills(ch, pb) {
    const container = document.getElementById("abilities-column");
    if (!container) return;
    container.innerHTML = "";

    for (const k of ABILITY_KEYS) {
      const abData = ch.abilities[k] || { score: 10, saveProf: false };
      const score = Number(abData.score) || 10;
      const mod = modFromScore(score);
      const saveBonus = mod + (abData.saveProf ? pb : 0);
      const label = getCompendium().abilities?.[k]?.name || k.toUpperCase();

      const block = document.createElement("div");
      block.className = "ability-block";
      block.innerHTML = `
        <div class="ability-header">
          <span class="ability-title">${label}</span>
          <span class="ability-mod" id="mod-display-${k}">${fmtMod(mod)}</span>
          <input type="number" class="ability-score-input" data-ability-score="${k}" value="${score}" min="1" max="30" />
        </div>
        <div class="ability-subrow save-row">
          <label>
            <input type="checkbox" data-save-prof="${k}" ${abData.saveProf ? "checked" : ""} />
            Tiro Salvezza (${fmtMod(saveBonus)})
          </label>
        </div>
        <div class="ability-skills" id="skills-group-${k}"></div>
      `;

      const skillsGroup = block.querySelector(`#skills-group-${k}`);
      const relatedSkills = SKILL_DEFS.filter((s) => s.ability === k);
      for (const sk of relatedSkills) {
        const rank = Number(ch.skills[sk.key]) || 0;
        const total = mod + skillBonus(rank, pb);
        const rankLabel = rank === 2 ? "M" : rank === 1 ? "C" : "—";

        const row = document.createElement("div");
        row.className = "skill-row";
        row.innerHTML = `
          <button type="button" class="skill-rank-btn rank-${rank}" data-skill-cycle="${sk.key}" title="Clicca per cambiare: Nessuna / Competenza / Maestria">${rankLabel}</button>
          <span class="skill-name">${sk.label}</span>
          <span class="skill-total">${fmtMod(total)}</span>
        `;
        skillsGroup.appendChild(row);
      }

      container.appendChild(block);
    }
  }

  function renderDeathSaves(ch) {
    const succBox = document.getElementById("death-saves-success");
    const failBox = document.getElementById("death-saves-fail");
    if (succBox) {
      succBox.innerHTML = "";
      for (let i = 1; i <= 3; i++) {
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = i <= (Number(ch.combat.deathSavesSuccess) || 0);
        cb.addEventListener("change", () => {
          const checkedCount = succBox.querySelectorAll("input:checked").length;
          ch.combat.deathSavesSuccess = checkedCount;
          saveArchive(false);
        });
        succBox.appendChild(cb);
      }
    }
    if (failBox) {
      failBox.innerHTML = "";
      for (let i = 1; i <= 3; i++) {
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = i <= (Number(ch.combat.deathSavesFail) || 0);
        cb.addEventListener("change", () => {
          const checkedCount = failBox.querySelectorAll("input:checked").length;
          ch.combat.deathSavesFail = checkedCount;
          saveArchive(false);
        });
        failBox.appendChild(cb);
      }
    }
  }

  function renderAttacksTable(ch) {
    const tbody = document.getElementById("attacks-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    for (const atk of ch.attacks) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(atk.name)}</strong></td>
        <td>${fmtMod(atk.hitBonus)}</td>
        <td>${escapeHtml(atk.damage || "")} ${escapeHtml(atk.dmgType || "")}</td>
        <td>${escapeHtml(atk.notes || "")}</td>
        <td>
          <button type="button" class="btn-mini info" data-info-title="${escapeAttr(atk.name)}" data-info-body="${escapeAttr(`TxC: ${fmtMod(atk.hitBonus)} | Danni: ${atk.damage || ""} ${atk.dmgType || ""} | Note: ${atk.notes || ""}`)}">i</button>
          <button type="button" class="btn-mini danger" data-del-attack="${atk.id}">✕</button>
        </td>
      `;
      tbody.appendChild(tr);
    }
  }

  function renderQuickUses(ch) {
    const box = document.getElementById("quick-uses-list");
    if (!box) return;
    box.innerHTML = "";

    for (const u of ch.quickUses) {
      const max = Math.max(1, Number(u.max) || 1);
      const used = Math.max(0, Math.min(max, Number(u.used) || 0));

      const card = document.createElement("div");
      card.className = "quick-use-item";
      const pipsHtml = Array.from({ length: max }, (_, idx) => {
        const isChecked = idx < used;
        return `<input type="checkbox" class="use-pip" data-use-id="${u.id}" data-pip-index="${idx}" ${isChecked ? "checked" : ""} />`;
      }).join("");

      card.innerHTML = `
        <div class="quick-use-top">
          <strong>${escapeHtml(u.name)}</strong>
          <span class="muted">(${max - used}/${max} disp.)</span>
          <button type="button" class="btn-mini danger" data-del-use="${u.id}">✕</button>
        </div>
        <div class="quick-use-pips">${pipsHtml}</div>
      `;
      box.appendChild(card);
    }
  }

  function renderProficiencies(ch) {
    const p = ch.proficiencies || {};
    const setChk = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.checked = Boolean(v);
    };
    setChk("prof-armor-light", p.armor?.light);
    setChk("prof-armor-medium", p.armor?.medium);
    setChk("prof-armor-heavy", p.armor?.heavy);
    setChk("prof-armor-shields", p.armor?.shields);
    setChk("prof-weapon-simple", p.weapons?.simple);
    setChk("prof-weapon-martial", p.weapons?.martial);
    setVal("prof-tools", p.tools || "");
    setVal("prof-languages", p.languages || "");
  }

  function renderTraitsLists(ch) {
    renderEntryList("species-traits-list", ch.traits.speciesTraits, "speciesTraits", true);
    renderEntryList("class-features-list", ch.traits.classFeatures, "classFeatures", true);
    renderEntryList("feats-list", ch.traits.featsList, "featsList", true);
  }

  function renderEntryList(containerId, items, listKey, showLevelTag) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = "";

    for (const item of toArraySafe(items)) {
      const lvlBadge = showLevelTag && item.level ? `<span class="badge-lvl">Liv. ${item.level}</span>` : "";
      const refText = item.pageRef ? ` — <em>${escapeHtml(item.pageRef)}</em>` : "";
      const div = document.createElement("div");
      div.className = "entry-card";
      div.innerHTML = `
        <div class="entry-head">
          <span>${lvlBadge} <strong>${escapeHtml(item.name)}</strong>${refText}</span>
          <div class="entry-actions">
            <button type="button" class="btn-mini info" data-info-title="${escapeAttr(item.name)}" data-info-ref="${escapeAttr(item.pageRef || "")}" data-info-body="${escapeAttr(item.desc || "")}">i</button>
            <button type="button" class="btn-mini danger" data-del-trait-list="${listKey}" data-del-trait-id="${item.id}">✕</button>
          </div>
        </div>
        <p class="entry-desc">${escapeHtml(item.desc || "")}</p>
      `;
      box.appendChild(div);
    }
  }

  function renderInventoryAndCoins(ch) {
    const c = ch.inventory.coins || { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 };
    setVal("coin-cp", c.cp || 0);
    setVal("coin-sp", c.sp || 0);
    setVal("coin-ep", c.ep || 0);
    setVal("coin-gp", c.gp || 0);
    setVal("coin-pp", c.pp || 0);
    setVal("inv-bg-equipment", ch.inventory.backgroundEquipment || "");
    setVal("inv-attunement", ch.inventory.attunementNotes || "");

    const tbody = document.getElementById("inventory-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    let totalWeight = 0;
    for (const it of ch.inventory.items) {
      const qty = Math.max(0, Number(it.qty) || 1);
      const wt = Math.max(0, Number(it.weight) || 0);
      totalWeight += qty * wt;

      const eqBadge = it.kind ? `<button type="button" class="btn-mini ${it.equipped ? "active" : ""}" data-toggle-equip="${it.id}">${it.equipped ? "Indossato" : "Equipaggia"}</button>` : "";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(it.name)}</strong></td>
        <td><input type="number" class="mini-num" data-item-qty="${it.id}" value="${qty}" min="0" step="1" /></td>
        <td>${wt} kg</td>
        <td>${(qty * wt).toFixed(2)} kg</td>
        <td>${escapeHtml(it.location || "Zaino")}</td>
        <td>
          ${eqBadge}
          <button type="button" class="btn-mini info" data-info-title="${escapeAttr(it.name)}" data-info-ref="${escapeAttr(it.pageRef || "")}" data-info-body="${escapeAttr(it.desc || it.note || "")}">i</button>
          <button type="button" class="btn-mini danger" data-del-item="${it.id}">✕</button>
        </td>
      `;
      tbody.appendChild(tr);
    }

    setText("total-weight-display", `${totalWeight.toFixed(2)} kg`);
  }

  function renderBio(ch) {
    setVal("bio-appearance", ch.bio.appearance || "");
    setVal("bio-backstory", ch.bio.backstory || "");
    setVal("bio-allies", ch.bio.allies || "");
    setVal("bio-notes", ch.bio.notes || "");
  }

  function renderSpells(ch) {
    setVal("spell-casting-ability", ch.spells.castingAbility || "int");
    setText("spell-save-dc", ch.spells.spellSaveDC);
    setText("spell-attack-bonus", fmtMod(ch.spells.spellAttackBonus));

    for (let lv = 1; lv <= 5; lv++) {
      const slot = ch.spells.slots?.[lv] || { max: 0, used: 0 };
      setVal(`spell-slot-max-${lv}`, slot.max || 0);
      setVal(`spell-slot-used-${lv}`, slot.used || 0);
    }

    const tbody = document.getElementById("spells-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    for (const sp of ch.spells.list) {
      const lvLabel = sp.level === 0 ? "Trucchetto" : `Liv. ${sp.level}`;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(sp.name)}</strong></td>
        <td>${lvLabel}</td>
        <td>${escapeHtml(sp.school || "")}</td>
        <td><input type="checkbox" data-spell-prep="${sp.id}" ${sp.prepared ? "checked" : ""} /></td>
        <td>
          <button type="button" class="btn-mini info" data-info-title="${escapeAttr(sp.name)}" data-info-ref="${escapeAttr(sp.pageRef || "")}" data-info-body="${escapeAttr(sp.desc || "")}">i</button>
          <button type="button" class="btn-mini danger" data-del-spell="${sp.id}">✕</button>
        </td>
      `;
      tbody.appendChild(tr);
    }
  }

  /* ------------------------------------------------------------------------
     6. ESPORTAZIONE / STAMPA PDF DELLA SCHEDA COMPILATA
     ------------------------------------------------------------------------ */
  function exportCompiledSheetPDF() {
    const ch = getActiveChar();
    recomputeDerivedStats(false);
    saveArchive(false);

    AppLogger.log("INFO", "PDF/STAMPA", "Avvio preparazione stampa / esportazione PDF scheda compilata", {
      charId: ch.id,
      charName: ch.identity.name,
      classKey: ch.identity.classKey,
      level: ch.identity.level
    });

    // Assicura che tutte le 4 pagine della scheda siano visibili durante la stampa
    document.body.classList.add("printing-sheet");
    setTimeout(() => {
      try {
        window.print();
        AppLogger.log("INFO", "PDF/STAMPA", "Finestra di stampa / salvataggio PDF invocata correttamente");
      } catch (err) {
        AppLogger.log("ERROR", "PDF/STAMPA", "Errore durante l'invocazione di window.print()", {
          error: err.message
        });
      } finally {
        setTimeout(() => {
          document.body.classList.remove("printing-sheet");
        }, 600);
      }
    }, 120);
  }

  window.exportCompiledSheetPDF = exportCompiledSheetPDF;

  /* ------------------------------------------------------------------------
     7. EVENT LISTENERS E BOTTONE REGISTRO LOG
     ------------------------------------------------------------------------ */
  function injectLogButtonIfMissing() {
    if (document.getElementById("btn-download-log")) return;
    const targetBar =
      document.querySelector(".top-actions") ||
      document.querySelector(".toolbar") ||
      document.querySelector("header") ||
      document.body;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-download-log";
    btn.className = "btn-secondary";
    btn.title = "Scarica il file di registro completo per il debug";
    btn.textContent = "📋 Scarica Log";
    btn.addEventListener("click", () => AppLogger.downloadLog());
    targetBar.appendChild(btn);

    AppLogger.log("INFO", "UI", "Pulsante Scarica Log inserito nell'interfaccia");
  }

  function bindEvents() {
    // Archivio personaggi
    onChange("archive-select", (e) => {
      activeCharId = e.target.value;
      saveArchive(false);
      renderAll();
      AppLogger.log("INFO", "ARCHIVIO", "Cambio personaggio attivo", { activeCharId });
    });

    onClick("btn-new-char", () => {
      const c = defaultCharacter(`Personaggio ${Object.keys(archive).length + 1}`);
      archive[c.id] = c;
      activeCharId = c.id;
      applyCompendiumAutofill({ reason: "new_character" });
      AppLogger.log("INFO", "ARCHIVIO", "Nuovo personaggio creato", { id: c.id });
    });

    onClick("btn-delete-char", () => {
      const ids = Object.keys(archive);
      if (ids.length <= 1) {
        AppLogger.log("WARN", "ARCHIVIO", "Impossibile eliminare l'unico personaggio presente");
        return;
      }
      const delId = activeCharId;
      delete archive[delId];
      activeCharId = Object.keys(archive)[0];
      saveArchive(true);
      renderAll();
      AppLogger.log("INFO", "ARCHIVIO", "Personaggio eliminato", { deletedId: delId, activeCharId });
    });

    // Cloud Firebase
    onClick("btn-cloud-push", () => syncToFirebase());
    onClick("btn-cloud-pull", () => pullFromFirebase());

    // Esportazione / Stampa PDF
    onClick("btn-print-pdf", () => exportCompiledSheetPDF());
    onClick("btn-export-pdf", () => exportCompiledSheetPDF());

    // Identità e Compendio
    onInput("char-name", (e) => { getActiveChar().identity.name = e.target.value; saveArchive(false); });
    onInput("player-name", (e) => { getActiveChar().identity.playerName = e.target.value; saveArchive(false); });
    onChange("char-alignment", (e) => { getActiveChar().identity.alignment = e.target.value; saveArchive(false); });
    onInput("char-xp", (e) => { getActiveChar().identity.xp = Number(e.target.value) || 0; saveArchive(false); });
    onInput("char-size", (e) => { getActiveChar().identity.size = e.target.value; saveArchive(false); });
    onInput("char-speed", (e) => { getActiveChar().identity.speed = Number(e.target.value) || 0; saveArchive(false); });
    onInput("char-darkvision", (e) => { getActiveChar().identity.darkvision = Number(e.target.value) || 0; saveArchive(false); });
    onInput("char-init-misc", (e) => {
      getActiveChar().identity.initiativeMisc = Number(e.target.value) || 0;
      recomputeDerivedStats(false);
      saveArchive(false);
      renderAll();
    });

    onChange("char-level", (e) => {
      const lvl = Math.max(1, Math.min(20, Number(e.target.value) || 1));
      getActiveChar().identity.level = lvl;
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "level_change" });
    });

    onChange("char-class", (e) => {
      const ch = getActiveChar();
      ch.identity.classKey = e.target.value;
      ch.identity.subclassKey = "";
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "class_change" });
    });

    onChange("char-subclass", (e) => {
      getActiveChar().identity.subclassKey = e.target.value;
      applyCompendiumAutofill({ applySpecies: false, applyClass: true, applyBackground: false, reason: "subclass_change" });
    });

    onChange("char-species", (e) => {
      getActiveChar().identity.speciesKey = e.target.value;
      applyCompendiumAutofill({ applySpecies: true, applyClass: false, applyBackground: false, reason: "species_change" });
    });

    onChange("char-background", (e) => {
      getActiveChar().identity.backgroundKey = e.target.value;
      applyCompendiumAutofill({ applySpecies: false, applyClass: false, applyBackground: true, reason: "background_change" });
    });

    onClick("btn-autofill-all", () => {
      applyCompendiumAutofill({ applySpecies: true, applyClass: true, applyBackground: true, reason: "full_autofill_btn" });
    });

    // Ritratto personaggio
    onChange("char-portrait-input", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        getActiveChar().identity.portraitDataUrl = String(reader.result || "");
        saveArchive(false);
        renderAll();
        AppLogger.log("INFO", "UI", "Ritratto personaggio caricato", { fileName: file.name, size: file.size });
      };
      reader.readAsDataURL(file);
    });

    // Caratteristiche, TS e Abilità (delegazione)
    document.addEventListener("input", (e) => {
      const abKey = e.target.dataset?.abilityScore;
      if (abKey && getActiveChar().abilities[abKey]) {
        getActiveChar().abilities[abKey].score = Math.max(1, Math.min(30, Number(e.target.value) || 10));
        recomputeDerivedStats(false);
        saveArchive(false);
        renderAll();
      }
    });

    document.addEventListener("change", (e) => {
      const saveKey = e.target.dataset?.saveProf;
      if (saveKey && getActiveChar().abilities[saveKey]) {
        getActiveChar().abilities[saveKey].saveProf = Boolean(e.target.checked);
        saveArchive(false);
        renderAll();
      }

      const spellPrepId = e.target.dataset?.spellPrep;
      if (spellPrepId) {
        const sp = getActiveChar().spells.list.find((x) => x.id === spellPrepId);
        if (sp) {
          sp.prepared = Boolean(e.target.checked);
          saveArchive(false);
        }
      }

      const qtyId = e.target.dataset?.itemQty;
      if (qtyId) {
        const it = getActiveChar().inventory.items.find((x) => x.id === qtyId);
        if (it) {
          it.qty = Math.max(0, Number(e.target.value) || 0);
          saveArchive(false);
          renderInventoryAndCoins(getActiveChar());
        }
      }
    });

    // Delegazione clic (abilità, eliminazioni, info modale, equipaggiamento, pip usi)
    document.addEventListener("click", (e) => {
      const skKey = e.target.dataset?.skillCycle;
      if (skKey) {
        const ch = getActiveChar();
        ch.skills[skKey] = ((Number(ch.skills[skKey]) || 0) + 1) % 3;
        saveArchive(false);
        renderAll();
        return;
      }

      const infoBody = e.target.dataset?.infoBody;
      if (infoBody !== undefined) {
        openInfoModal(
          e.target.dataset.infoTitle || "Dettaglio",
          infoBody,
          e.target.dataset.infoRef || ""
        );
        return;
      }

      const delAtkId = e.target.dataset?.delAttack;
      if (delAtkId) {
        const ch = getActiveChar();
        ch.attacks = ch.attacks.filter((a) => a.id !== delAtkId);
        saveArchive(false);
        renderAttacksTable(ch);
        return;
      }

      const delUseId = e.target.dataset?.delUse;
      if (delUseId) {
        const ch = getActiveChar();
        ch.quickUses = ch.quickUses.filter((u) => u.id !== delUseId);
        saveArchive(false);
        renderQuickUses(ch);
        return;
      }

      const traitListKey = e.target.dataset?.delTraitList;
      const traitId = e.target.dataset?.delTraitId;
      if (traitListKey && traitId) {
        const ch = getActiveChar();
        if (Array.isArray(ch.traits[traitListKey])) {
          ch.traits[traitListKey] = ch.traits[traitListKey].filter((t) => t.id !== traitId);
          saveArchive(false);
          renderTraitsLists(ch);
        }
        return;
      }

      const eqId = e.target.dataset?.toggleEquip;
      if (eqId) {
        const ch = getActiveChar();
        const target = ch.inventory.items.find((x) => x.id === eqId);
        if (target) {
          const nextState = !target.equipped;
          if (target.kind && target.kind !== "shield" && nextState) {
            for (const other of ch.inventory.items) {
              if (other.kind && other.kind !== "shield") other.equipped = false;
            }
          }
          target.equipped = nextState;
          ch.combat.acManual = false;
          recomputeDerivedStats(true);
          saveArchive(false);
          renderAll();
        }
        return;
      }

      const delItemId = e.target.dataset?.delItem;
      if (delItemId) {
        const ch = getActiveChar();
        ch.inventory.items = ch.inventory.items.filter((x) => x.id !== delItemId);
        recomputeDerivedStats(false);
        saveArchive(false);
        renderAll();
        return;
      }

      const delSpellId = e.target.dataset?.delSpell;
      if (delSpellId) {
        const ch = getActiveChar();
        ch.spells.list = ch.spells.list.filter((x) => x.id !== delSpellId);
        saveArchive(false);
        renderSpells(ch);
        return;
      }

      if (e.target.classList?.contains("use-pip")) {
        const useId = e.target.dataset.useId;
        const ch = getActiveChar();
        const u = ch.quickUses.find((x) => x.id === useId);
        if (u) {
          const box = e.target.closest(".quick-use-pips");
          u.used = box ? box.querySelectorAll("input:checked").length : 0;
          saveArchive(false);
          renderQuickUses(ch);
        }
      }
    });

    // Combattimento
    onInput("combat-ac", (e) => {
      const ch = getActiveChar();
      ch.combat.ac = Number(e.target.value) || 10;
      ch.combat.acManual = true;
      const chk = document.getElementById("combat-ac-manual");
      if (chk) chk.checked = true;
      saveArchive(false);
    });

    onChange("combat-ac-manual", (e) => {
      const ch = getActiveChar();
      ch.combat.acManual = Boolean(e.target.checked);
      recomputeDerivedStats(true);
      saveArchive(false);
      renderAll();
    });

    onClick("btn-recalc-ac", () => {
      const ch = getActiveChar();
      ch.combat.acManual = false;
      recomputeDerivedStats(true);
      saveArchive(false);
      renderAll();
    });

    onInput("combat-hp-max", (e) => { getActiveChar().combat.hpMax = Number(e.target.value) || 0; saveArchive(false); });
    onInput("combat-hp-current", (e) => { getActiveChar().combat.hpCurrent = Number(e.target.value) || 0; saveArchive(false); });
    onInput("combat-hp-temp", (e) => { getActiveChar().combat.hpTemp = Number(e.target.value) || 0; saveArchive(false); });
    onInput("combat-hd-type", (e) => { getActiveChar().combat.hitDieType = e.target.value; saveArchive(false); });
    onInput("combat-hd-total", (e) => { getActiveChar().combat.hitDiceTotal = Number(e.target.value) || 1; saveArchive(false); });
    onInput("combat-hd-used", (e) => { getActiveChar().combat.hitDiceUsed = Number(e.target.value) || 0; saveArchive(false); });
    onInput("combat-conditions", (e) => { getActiveChar().combat.conditions = e.target.value; saveArchive(false); });
    onInput("combat-defenses", (e) => { getActiveChar().combat.defenses = e.target.value; saveArchive(false); });

    // Aggiunta Arma dal compendio
    onClick("btn-add-weapon", () => {
      const sel = document.getElementById("catalog-weapon-select");
      const key = sel?.value;
      const w = key ? getCompendium().equipment?.weapons?.[key] : null;
      if (!w) return;

      const ch = getActiveChar();
      const pb = profBonusFromLevel(ch.identity.level);
      const abMod = modFromScore(ch.abilities[w.ability || "str"]?.score);
      const props = Array.isArray(w.properties) ? w.properties.join(", ") : "";
      const refStr = w.pageRef ? ` (${w.pageRef})` : "";

      ch.attacks.push({
        id: uid("atk"),
        weaponKey: key,
        ability: w.ability || "str",
        proficient: true,
        bonusMisc: 0,
        name: w.name,
        hitBonus: abMod + pb,
        damage: `${w.damage} ${fmtMod(abMod)}`,
        dmgType: w.dmgType || "",
        notes: `${props}${refStr}`.trim()
      });
      saveArchive(false);
      renderAttacksTable(ch);
      AppLogger.log("INFO", "COMPENDIO", "Arma aggiunta alle azioni/attacchi", { weaponKey: key, name: w.name });
    });

    // Aggiunta Uso Rapido
    onClick("btn-add-quick-use", () => {
      const nameEl = document.getElementById("quick-use-name");
      const maxEl = document.getElementById("quick-use-max");
      const name = (nameEl?.value || "").trim();
      const max = Math.max(1, Number(maxEl?.value) || 1);
      if (!name) return;

      const ch = getActiveChar();
      ch.quickUses.push({ id: uid("use"), name, max, used: 0 });
      if (nameEl) nameEl.value = "";
      saveArchive(false);
      renderQuickUses(ch);
    });

    // Competenze
    const bindProfChk = (id, pathFn) => {
      onChange(id, (e) => {
        pathFn(getActiveChar().proficiencies, Boolean(e.target.checked));
        saveArchive(false);
      });
    };
    bindProfChk("prof-armor-light", (p, v) => { p.armor.light = v; });
    bindProfChk("prof-armor-medium", (p, v) => { p.armor.medium = v; });
    bindProfChk("prof-armor-heavy", (p, v) => { p.armor.heavy = v; });
    bindProfChk("prof-armor-shields", (p, v) => { p.armor.shields = v; });
    bindProfChk("prof-weapon-simple", (p, v) => { p.weapons.simple = v; });
    bindProfChk("prof-weapon-martial", (p, v) => { p.weapons.martial = v; });
    onInput("prof-tools", (e) => { getActiveChar().proficiencies.tools = e.target.value; saveArchive(false); });
    onInput("prof-languages", (e) => { getActiveChar().proficiencies.languages = e.target.value; saveArchive(false); });

    // Aggiunta Talento dal compendio
    onClick("btn-add-feat", () => {
      const sel = document.getElementById("catalog-feat-select");
      const key = sel?.value;
      const feat = key ? getCompendium().feats?.[key] : null;
      if (!feat) return;

      const ch = getActiveChar();
      ch.traits.featsList.push({
        id: uid("feat"),
        name: feat.name,
        category: feat.category || "Generale",
        desc: feat.desc || "",
        pageRef: feat.pageRef || ""
      });
      recomputeDerivedStats(false);
      saveArchive(false);
      renderAll();
      AppLogger.log("INFO", "COMPENDIO", "Talento aggiunto dal compendio", { featKey: key, name: feat.name });
    });

    // Inventario & Monete
    for (const coin of ["cp", "sp", "ep", "gp", "pp"]) {
      onInput(`coin-${coin}`, (e) => {
        getActiveChar().inventory.coins[coin] = Math.max(0, Number(e.target.value) || 0);
        saveArchive(false);
      });
    }
    onInput("inv-bg-equipment", (e) => { getActiveChar().inventory.backgroundEquipment = e.target.value; saveArchive(false); });
    onInput("inv-attunement", (e) => { getActiveChar().inventory.attunementNotes = e.target.value; saveArchive(false); });

    onClick("btn-add-armor-item", () => {
      const sel = document.getElementById("catalog-armor-select");
      const key = sel?.value;
      const arm = key ? getCompendium().equipment?.armor?.[key] : null;
      if (!arm) return;

      const ch = getActiveChar();
      ch.inventory.items.push({
        id: uid("inv"),
        name: arm.name,
        qty: 1,
        weight: Number(arm.weight) || 0,
        location: "Indossato",
        kind: arm.kind || arm.cat || "armor",
        baseAC: arm.baseAC,
        acBonus: arm.acBonus,
        dexCap: arm.dexCap,
        note: arm.note || "",
        desc: `${arm.note || ""} — CA base: ${arm.baseAC || "+" + (arm.acBonus || 2)}`.trim(),
        pageRef: arm.pageRef || "",
        equipped: false
      });
      saveArchive(false);
      renderInventoryAndCoins(ch);
      AppLogger.log("INFO", "COMPENDIO", "Armatura/Scudo aggiunto all'inventario", { armorKey: key, name: arm.name });
    });

    onClick("btn-add-catalog-item", () => {
      const sel = document.getElementById("catalog-item-select");
      const idx = Number(sel?.value);
      const list = getCompendium().equipment?.items || [];
      const it = Number.isInteger(idx) && list[idx] ? list[idx] : null;
      if (!it) return;

      const ch = getActiveChar();
      ch.inventory.items.push({
        id: uid("inv"),
        name: it.name,
        qty: 1,
        weight: Number(it.weight) || 0,
        location: "Zaino",
        desc: it.desc || "",
        pageRef: it.pageRef || "",
        equipped: false
      });
      saveArchive(false);
      renderInventoryAndCoins(ch);
      AppLogger.log("INFO", "COMPENDIO", "Oggetto aggiunto all'inventario", { name: it.name });
    });

    // Biografia
    onInput("bio-appearance", (e) => { getActiveChar().bio.appearance = e.target.value; saveArchive(false); });
    onInput("bio-backstory", (e) => { getActiveChar().bio.backstory = e.target.value; saveArchive(false); });
    onInput("bio-allies", (e) => { getActiveChar().bio.allies = e.target.value; saveArchive(false); });
    onInput("bio-notes", (e) => { getActiveChar().bio.notes = e.target.value; saveArchive(false); });

    // Incantesimi
    onChange("spell-casting-ability", (e) => {
      getActiveChar().spells.castingAbility = e.target.value;
      recomputeDerivedStats(false);
      saveArchive(false);
      renderSpells(getActiveChar());
    });

    for (let lv = 1; lv <= 5; lv++) {
      onInput(`spell-slot-max-${lv}`, (e) => {
        const ch = getActiveChar();
        ch.spells.slots[lv] = ch.spells.slots[lv] || { max: 0, used: 0 };
        ch.spells.slots[lv].max = Math.max(0, Number(e.target.value) || 0);
        saveArchive(false);
      });
      onInput(`spell-slot-used-${lv}`, (e) => {
        const ch = getActiveChar();
        ch.spells.slots[lv] = ch.spells.slots[lv] || { max: 0, used: 0 };
        ch.spells.slots[lv].used = Math.max(0, Number(e.target.value) || 0);
        saveArchive(false);
      });
    }

    onClick("btn-add-spell", () => {
      const sel = document.getElementById("catalog-spell-select");
      const idx = Number(sel?.value);
      const list = getCompendium().spells || [];
      const sp = Number.isInteger(idx) && list[idx] ? list[idx] : null;
      if (!sp) return;

      const ch = getActiveChar();
      ch.spells.list.push({
        id: uid("spell"),
        name: sp.name,
        level: Number(sp.level) || 0,
        school: sp.school || "",
        desc: sp.desc || "",
        pageRef: sp.pageRef || "",
        prepared: true
      });
      saveArchive(false);
      renderSpells(ch);
      AppLogger.log("INFO", "COMPENDIO", "Incantesimo aggiunto alla scheda", { name: sp.name, level: sp.level });
    });

    // Modale Info
    onClick("btn-close-info-modal", () => closeInfoModal());
  }

  function openInfoModal(title, body, pageRef = "") {
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("info-modal-title");
    const refEl = document.getElementById("info-modal-ref");
    const bodyEl = document.getElementById("info-modal-body");
    if (titleEl) titleEl.textContent = title || "Dettaglio";
    if (refEl) refEl.textContent = pageRef || "";
    if (bodyEl) bodyEl.textContent = body || "";
    if (modal) modal.classList.remove("hidden");
  }

  function closeInfoModal() {
    const modal = document.getElementById("info-modal");
    if (modal) modal.classList.add("hidden");
  }

  function setVal(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    if (document.activeElement === el && el.type === "text") return;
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

  function onInput(id, fn) {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", fn);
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

  /* ------------------------------------------------------------------------
     8. AVVIO INIZIALE
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    AppLogger.log("INFO", "SYSTEM", "DOM caricato, inizializzazione applicazione");
    injectLogButtonIfMissing();
    loadArchiveFromLocal();
    recomputeDerivedStats(true);
    bindEvents();
    renderAll();
    AppLogger.log("INFO", "SYSTEM", "Applicazione pronta all'uso", {
      activeCharId,
      compendiumVersion: getCompendium().meta?.version || "unknown"
    });
  });
})();
