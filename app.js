(function () {
  "use strict";

  const WORDS = Array.isArray(window.FOURBOX_WORDS) ? window.FOURBOX_WORDS : [];
  const STORAGE_KEY = "fourbox-progress-v1";
  const ADD_CODE = "20020417";
  const main = document.getElementById("app-main");
  const nav = Array.from(document.querySelectorAll(".nav-link"));

  const BOXES = [
    { title:"À découvrir", color:"box-1", tint:"#efedff", ink:"#7668d7", icon:"spark" },
    { title:"En apprentissage", color:"box-2", tint:"#eaf3fb", ink:"#548ac1", icon:"book" },
    { title:"À consolider", color:"box-3", tint:"#fbf0e2", ink:"#c58a45", icon:"layers" },
    { title:"Acquis", color:"box-4", tint:"#e8f4ee", ink:"#408b6e", icon:"check" }
  ];

  let state = loadState();
  let view = "home";
  let activeBox = 1;
  let activeWordId = null;
  let query = "";
  let levelFilter = "ALL";
  let libraryPage = 0;
  let addUnlocked = false;
  let pointerOrigin = null;
  let cardEnterDirection = 0;
  let wordNavigationLocked = false;
  let toastTimer = null;

  function emptyState() {
    return {
      cards:{}, customWords:[], lastStudyDate:"", streak:0,
      studiedDates:[], reviewedDates:[], goal:10
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return emptyState();
      return {
        ...emptyState(),
        ...saved,
        cards:saved.cards || {},
        customWords:Array.isArray(saved.customWords) ? saved.customWords.map(function (word) { const clean = {...word}; delete clean.meaning; return clean; }) : []
      };
    } catch (_) {
      return emptyState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("Impossible de sauvegarder sur cet appareil.");
    }
  }

  function allWords() {
    return WORDS.concat(state.customWords || []);
  }

  function wordById(id) {
    return allWords().find(function (word) { return word.id === id; }) || null;
  }

  function trackedWords() {
    return allWords().filter(function (word) {
      return state.cards[word.id] && Number(state.cards[word.id].box) >= 1;
    });
  }

  function wordsInBox(boxNumber) {
    return trackedWords()
      .filter(function (word) { return Number(state.cards[word.id].box) === boxNumber; })
      .sort(function (a, b) {
        return (state.cards[a.id].addedAt || 0) - (state.cards[b.id].addedAt || 0);
      });
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return {
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
      }[char];
    });
  }

  function icon(name) {
    const paths = {
      spark:'<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
      book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v15M8 7h8M8 11h8"/>',
      layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
      check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16.5 9"/>',
      back:'<path d="m15 18-6-6 6-6"/>',
      next:'<path d="m9 18 6-6-6-6"/>',
      search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
      lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      plus:'<path d="M12 5v14M5 12h14"/>',
      card:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
      volume:'<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || paths.card) + '</svg>';
  }

  function levelClass(level) {
    return level === "C1" || level === "C2" ? " level-" + level.toLowerCase() : "";
  }

  function posName(pos) {
    return ({nom:"Nom",verbe:"Verbe",adj:"Adjectif",adv:"Adverbe"})[pos] || "Mot";
  }

  function setView(nextView) {
    view = nextView;
    if (nextView !== "add") addUnlocked = false;
    render();
  }

  function updateNavigation() {
    nav.forEach(function (button) {
      button.classList.toggle("active", button.dataset.view === view);
    });
  }

  function render() {
    updateNavigation();
    if (view === "home") renderHome();
    else if (view === "box") renderBox();
    else if (view === "library") renderLibrary();
    else if (view === "add") renderAdd();
  }

  function renderHome() {
    const tiles = BOXES.map(function (box, index) {
      const number = index + 1;
      const count = wordsInBox(number).length;
      return '<button class="box-tile ' + box.color + '" data-action="open-box" data-box="' + number + '">' +
        '<div class="box-tile-top"><span class="box-icon">' + icon(box.icon) + '</span><span class="box-index">0' + number + '</span></div>' +
        '<div class="box-tile-bottom"><div><h2>' + box.title + '</h2><span class="box-count">' + count + '</span><span class="box-count-label">' + (count === 1 ? "mot" : "mots") + '</span></div><span class="box-arrow">↗</span></div>' +
      '</button>';
    }).join("");

    main.innerHTML =
      '<div class="home-head"><h1 class="home-title">4BOX</h1><span class="home-total">' + trackedWords().length + ' / 1 000 mots</span></div>' +
      '<section class="home-grid" aria-label="Les quatre cases">' + tiles + '</section>';
  }

  function renderBox() {
    const box = BOXES[activeBox - 1];
    const words = wordsInBox(activeBox);
    if (!words.length) {
      main.innerHTML =
        '<button class="back-button" data-action="home">' + icon("back") + ' 4BOX</button>' +
        '<div class="box-detail-head"><div class="box-detail-title"><span class="box-detail-mark" style="background:' + box.tint + ';color:' + box.ink + '">' + icon(box.icon) + '</span><h1>' + box.title + '</h1></div><span class="word-position">0 mot</span></div>' +
        '<section class="empty-state"><div class="empty-icon">' + icon("card") + '</div><h2>Cette case est vide</h2><p>Choisissez des mots dans la bibliothèque pour commencer.</p><button class="primary-button" data-action="library">Ouvrir la bibliothèque <span>→</span></button></section>';
      return;
    }

    let index = words.findIndex(function (word) { return word.id === activeWordId; });
    if (index < 0) {
      index = 0;
      activeWordId = words[0].id;
    }
    const word = words[index];
    const editorial = getEditorialDefinition(word);
    const displayedDefinition = word.definitionFr || (editorial && editorial.definition) || "Recherche de la définition française…";
    const simpleExplanation = word.explanationFr || (editorial && editorial.explanation) || "";
    const examples = (word.examples || []).slice(0,3).map(function (sentence) {
      return '<div class="example-line"><span class="example-dot"></span><span>' + escapeHTML(sentence) + '</span></div>';
    }).join("");

    main.innerHTML =
      '<button class="back-button" data-action="home">' + icon("back") + ' 4BOX</button>' +
      '<div class="box-detail-head"><div class="box-detail-title"><span class="box-detail-mark" style="background:' + box.tint + ';color:' + box.ink + '">' + icon(box.icon) + '</span><h1>' + box.title + '</h1></div><span class="word-position">' + (index + 1) + ' / ' + words.length + '</span></div>' +
      '<div class="word-card-wrap">' +
        '<article class="word-card' + (cardEnterDirection ? (cardEnterDirection > 0 ? ' card-enter-from-right' : ' card-enter-from-left') : '') + '" id="swipe-card" data-word-id="' + escapeHTML(word.id) + '" aria-label="Carte de vocabulaire, faites glisser vers la gauche pour le mot précédent ou vers la droite pour le mot suivant">' +
          '<div class="word-card-top"><div class="word-tags"><span class="tag' + levelClass(word.level) + '">' + escapeHTML(word.level) + '</span><span class="tag">' + posName(word.pos) + '</span></div><span class="word-number">0' + activeBox + ' BOX</span></div>' +
          '<div class="word-title-row"><h2 class="word-title">' + escapeHTML(word.word) + '</h2><button class="pronounce-button" type="button" data-action="speak-word" data-word="' + escapeHTML(word.word) + '" aria-label="Écouter la prononciation de ' + escapeHTML(word.word) + '" title="Écouter le mot">' + icon("volume") + '</button></div>' +
          '<section class="word-language-block">' +
            '<div class="learning-field"><span class="field-kicker">' + (editorial ? "DÉFINITION CLAIRE" : (word.definitionFr ? "DÉFINITION PERSONNELLE" : "DÉFINITION DU WIKTIONNAIRE")) + '</span><p class="learning-copy" id="word-definition">' + escapeHTML(displayedDefinition) + '</p><a class="definition-source" id="word-definition-source" href="https://fr.wiktionary.org/wiki/' + encodeURIComponent(word.word) + '" target="_blank" rel="noopener noreferrer"' + ((word.definitionFr || (editorial && editorial.definition)) ? ' hidden' : '') + '>Consulter le Wiktionnaire ↗</a></div>' +
            (simpleExplanation ? '<div class="learning-field"><span class="field-kicker">EN MOTS SIMPLES</span><p class="learning-copy">' + escapeHTML(simpleExplanation) + '</p></div>' : '') +
          '</section>' +
          '<div class="examples"><span class="field-kicker">EXEMPLES EN CONTEXTE</span>' + examples + '</div>' +
        '</article>' +
      '</div>' +
      '<div class="move-controls">' +
        '<button class="move-button" data-action="move" data-direction="-1">' + icon("back") + '<span>' + (activeBox === 1 ? "Rester ici" : "Box " + (activeBox - 1)) + '</span></button>' +
        '<button class="move-button primary" data-action="move" data-direction="1"><span>' + (activeBox === 4 ? "Rester ici" : "Box " + (activeBox + 1)) + '</span>' + icon("next") + '</button>' +
      '</div>' +
      '<div class="word-navigation">' +
        '<button class="word-nav-button" data-action="navigate-word" data-direction="-1"' + (words.length < 2 ? ' disabled' : '') + '>' + icon("back") + '<span>Précédent</span></button>' +
        '<span class="swipe-hint">Glissez ← précédent · suivant →</span>' +
        '<button class="word-nav-button" data-action="navigate-word" data-direction="1"' + (words.length < 2 ? ' disabled' : '') + '><span>Suivant</span>' + icon("next") + '</button>' +
      '</div>');

    cardEnterDirection = 0;
    attachSwipe();
    if (!word.definitionFr && !(editorial && editorial.definition)) loadFrenchDefinition(word);
  }

  function getEditorialDefinition(word) {
    const entries = window.FOURBOX_DEFINITIONS_FR || {};
    return entries[String(word.word || "").toLocaleLowerCase("fr")] || null;
  }

  const DEFINITION_CACHE_KEY = "fourbox-french-definitions-v3";

  function frenchPartOfSpeech(word) {
    return {nom:"nom",verbe:"verbe",adj:"adjectif",adv:"adverbe"}[word.pos] || "";
  }

  function extractFrenchDefinitions(html, word) {
    const parsed = new DOMParser().parseFromString(html, "text/html");
    const root = parsed.querySelector(".mw-parser-output") || parsed.body;
    const headings = Array.from(root.querySelectorAll("h2, h3"));
    let inFrench = false;
    let frenchHeadings = [];
    for (const heading of headings) {
      if (heading.tagName === "H2") {
        if (inFrench) break;
        inFrench = /français/i.test(heading.textContent || "");
        continue;
      }
      if (inFrench && heading.tagName === "H3") frenchHeadings.push(heading);
    }

    const wanted = frenchPartOfSpeech(word);
    let selected = frenchHeadings.find(function (heading) {
      const text = (heading.textContent || "").toLocaleLowerCase("fr");
      return wanted === "nom" ? /^nom\b/.test(text) :
        wanted === "verbe" ? /^verbe\b/.test(text) :
        wanted === "adjectif" ? /^adjectif\b/.test(text) :
        wanted === "adverbe" ? /^adverbe\b/.test(text) : false;
    });
    if (!selected) selected = frenchHeadings[0];
    if (!selected) return [];

    const headingBlock = selected.closest(".mw-heading") || selected;
    const definitions = [];
    let node = headingBlock.nextElementSibling;
    while (node) {
      if (node.matches("h2,h3,h4,h5,h6") || (node.classList && node.classList.contains("mw-heading") && node.querySelector("h2,h3,h4,h5,h6"))) break;
      const items = [];
      if (node.matches("ol")) items.push(...Array.from(node.children).filter(function (child) { return child.tagName === "LI"; }));
      else items.push(...Array.from(node.querySelectorAll("ol > li")));
      items.forEach(function (item) {
        const clean = item.cloneNode(true);
        clean.querySelectorAll("ol,ul,dl,sup,.reference,.mw-editsection").forEach(function (element) { element.remove(); });
        const text = (clean.textContent || "").replace(/\s+/g, " ").trim();
        if (text && !definitions.includes(text)) definitions.push(text);
      });
      node = node.nextElementSibling;
    }
    return definitions.slice(0, 2);
  }

  function loadFrenchDefinition(word) {
    const target = document.getElementById("word-definition");
    if (!target) return;
    let cache = {};
    try { cache = JSON.parse(localStorage.getItem(DEFINITION_CACHE_KEY) || "{}"); } catch (_) {}
    const cached = cache[word.id];
    if (cached) {
      target.textContent = typeof cached === "string" ? cached : cached.text;
      const source = document.getElementById("word-definition-source");
      if (source) source.hidden = false;
      return;
    }

    const url = "https://fr.wiktionary.org/w/api.php?action=parse&page=" +
      encodeURIComponent(word.word) + "&prop=text&format=json&formatversion=2&origin=*";
    fetch(url, {headers:{"Accept":"application/json"}})
      .then(function (response) {
        if (!response.ok) throw new Error("Dictionnaire indisponible");
        return response.json();
      })
      .then(function (data) {
        if (!data.parse || !data.parse.text) throw new Error("Entrée introuvable");
        const html = typeof data.parse.text === "string" ? data.parse.text : data.parse.text["*"];
        const definitions = extractFrenchDefinitions(html || "", word);
        const result = definitions.join(" ; ");
        const currentCard = document.getElementById("swipe-card");
        const current = document.getElementById("word-definition");
        if (current && currentCard && currentCard.dataset.wordId === word.id) {
          current.textContent = result || "Aucune définition française fiable trouvée pour ce mot.";
          const source = document.getElementById("word-definition-source");
          if (source) source.hidden = !result;
        }
        if (result) {
          cache[word.id] = {text:result, source:"Wiktionnaire"};
          try { localStorage.setItem(DEFINITION_CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
        }
      })
      .catch(function () {
        const currentCard = document.getElementById("swipe-card");
        const current = document.getElementById("word-definition");
        if (current && currentCard && currentCard.dataset.wordId === word.id) {
          current.textContent = "Définition momentanément indisponible. Consultez le Wiktionnaire.";
          const source = document.getElementById("word-definition-source");
          if (source) source.hidden = false;
        }
      });
  }

  function speakFrenchWord(word) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      showToast("La lecture audio n’est pas disponible sur cet appareil.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "fr-FR";
    utterance.rate = 0.88;
    const voices = window.speechSynthesis.getVoices();
    const frenchVoice = voices.find(function (voice) { return /^fr(-|_)/i.test(voice.lang); });
    if (frenchVoice) utterance.voice = frenchVoice;
    window.speechSynthesis.speak(utterance);
  }

  function moveActiveWord(direction) {
    const words = wordsInBox(activeBox);
    if (!words.length) return;
    const word = words.find(function (item) { return item.id === activeWordId; }) || words[0];
    const targetBox = Math.max(1, Math.min(4, activeBox + direction));

    if (targetBox === activeBox) {
      const card = document.getElementById("swipe-card");
      if (card) {
        card.classList.remove("boundary-nudge");
        void card.offsetWidth;
        card.classList.add("boundary-nudge");
      }
      return;
    }

    const oldIndex = words.findIndex(function (item) { return item.id === word.id; });
    state.cards[word.id].box = targetBox;
    state.cards[word.id].dueAt = Date.now() + (targetBox === 1 ? 0 : targetBox === 2 ? 86400000 : targetBox === 3 ? 3 * 86400000 : 7 * 86400000);
    saveState();

    const remaining = wordsInBox(activeBox);
    if (remaining.length) {
      activeWordId = remaining[Math.min(oldIndex, remaining.length - 1)].id;
    } else {
      activeWordId = null;
    }
    showToast("Mot déplacé vers la box " + targetBox);
    renderBox();
  }

  function navigateActiveWord(direction) {
    const words = wordsInBox(activeBox);
    if (words.length < 2 || wordNavigationLocked) return;
    const currentIndex = words.findIndex(function (word) { return word.id === activeWordId; });
    const safeIndex = currentIndex < 0 ? 0 : currentIndex;
    const nextIndex = (safeIndex + direction + words.length) % words.length;
    if (nextIndex === safeIndex) return;

    wordNavigationLocked = true;
    const card = document.getElementById("swipe-card");
    if (!card) {
      activeWordId = words[nextIndex].id;
      cardEnterDirection = direction;
      renderBox();
      wordNavigationLocked = false;
      return;
    }

    card.classList.add(direction > 0 ? "card-leave-left" : "card-leave-right");
    let completed = false;
    function finishNavigation() {
      if (completed) return;
      completed = true;
      activeWordId = words[nextIndex].id;
      cardEnterDirection = direction;
      renderBox();
      wordNavigationLocked = false;
    }
    card.addEventListener("animationend", function (event) {
      if (event.target === card) finishNavigation();
    }, {once:true});
    window.setTimeout(finishNavigation, 260);
  }

  function attachSwipe() {
    const card = document.getElementById("swipe-card");
    if (!card) return;
    card.addEventListener("pointerdown", function (event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.target.closest("button, a")) return;
      pointerOrigin = {x:event.clientX,y:event.clientY};
    });
    card.addEventListener("pointerup", function (event) {
      if (!pointerOrigin) return;
      const dx = event.clientX - pointerOrigin.x;
      const dy = event.clientY - pointerOrigin.y;
      pointerOrigin = null;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      navigateActiveWord(dx > 0 ? 1 : -1);
    });
    card.addEventListener("pointercancel", function () { pointerOrigin = null; });
  }

  function renderLibrary() {
    const filtered = WORDS.filter(function (word) {
      const text = (word.word + " " + (word.topic || "")).toLocaleLowerCase("fr");
      return (!query || text.includes(query.toLocaleLowerCase("fr"))) &&
        (levelFilter === "ALL" || word.level === levelFilter);
    }).sort(function (a, b) {
      // Available words stay at the top; already-added words move to the bottom.
      return Number(!!state.cards[a.id]) - Number(!!state.cards[b.id]);
    });
    const perPage = 24;
    const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
    if (libraryPage >= pageCount) libraryPage = pageCount - 1;
    const pageWords = filtered.slice(libraryPage * perPage, (libraryPage + 1) * perPage);

    const list = pageWords.map(function (word) {
      const added = !!state.cards[word.id];
      return '<article class="library-word"><div class="library-word-main"><span class="tag' + levelClass(word.level) + '">' + escapeHTML(word.level) + '</span><h3>' + escapeHTML(word.word) + '</h3><p>' + escapeHTML(word.topic || posName(word.pos)) + '</p></div>' +
        '<button class="add-to-box' + (added ? " added" : "") + '" data-action="add-library-word" data-id="' + escapeHTML(word.id) + '" aria-label="' + (added ? "Déjà ajouté" : "Ajouter " + escapeHTML(word.word)) + '" title="' + (added ? "Déjà ajouté" : "Ajouter à la box 1") + '"' + (added ? " disabled" : "") + '>' + (added ? "✓" : "+") + '</button></article>';
    }).join("");

    main.innerHTML =
      '<div class="page-head"><h1>Bibliothèque</h1><span class="subtle-count">' + filtered.length + ' mots</span></div>' +
      '<div class="library-tools"><label class="search-box">' + icon("search") + '<input id="library-search" type="search" autocomplete="off" placeholder="Rechercher un mot…" value="' + escapeHTML(query) + '" aria-label="Rechercher un mot"></label>' +
      '<div class="level-filters" aria-label="Filtrer par niveau">' +
        ["ALL","B2","C1","C2"].map(function (level) { return '<button class="level-filter' + (levelFilter === level ? " active" : "") + '" data-action="filter-level" data-level="' + level + '">' + (level === "ALL" ? "Tous" : level) + '</button>'; }).join("") +
      '</div></div>' +
      '<section class="library-list">' + (list || '<div class="empty-state"><h2>Aucun mot trouvé</h2><p>Essayez une autre recherche.</p></div>') + '</section>' +
      '<div class="library-footer"><span>' + (filtered.length ? ("Page " + (libraryPage + 1) + " / " + pageCount) : " ") + '</span><div class="page-buttons"><button class="page-button" data-action="page" data-step="-1"' + (libraryPage === 0 ? " disabled" : "") + '>Précédent</button><button class="page-button" data-action="page" data-step="1"' + (libraryPage >= pageCount - 1 ? " disabled" : "") + '>Suivant</button></div></div>';
  }

  function renderAdd() {
    if (!addUnlocked) {
      main.innerHTML =
        '<div class="gate-wrap"><section class="gate-card"><div class="gate-icon">' + icon("lock") + '</div><h1>Ajouter un mot</h1><p>Cette section est réservée. Entrez votre code pour continuer.</p>' +
        '<form id="code-form"><label class="field-label" for="access-code">Code d’accès</label><input class="text-field" id="access-code" name="code" type="password" inputmode="numeric" autocomplete="off" placeholder="••••••••" maxlength="8" required><div id="gate-error" class="gate-error" role="status"></div><button class="primary-button" type="submit">Continuer <span>→</span></button></form></section></div>';
      return;
    }

    main.innerHTML =
      '<div class="page-head"><h1>Nouvelle carte</h1><span class="subtle-count">Mot personnel</span></div>' +
      '<section class="add-card"><form id="add-word-form">' +
      '<label class="field-label" for="new-word">Mot français</label><input class="text-field" id="new-word" name="word" maxlength="60" placeholder="Ex. : perspicace" required>' +
      '<label class="field-label" for="new-level">Niveau</label><select class="select-field" id="new-level" name="level"><option>B2</option><option selected>C1</option><option>C2</option></select>' +
      '<label class="field-label" for="new-definition-fr">Définition en français</label><textarea class="text-field text-area-field" id="new-definition-fr" name="definitionFr" maxlength="320" placeholder="Définition précise et claire en français" required></textarea>' +
      '<label class="field-label" for="new-explanation-fr">Explication en mots simples (facultatif)</label><textarea class="text-field text-area-field" id="new-explanation-fr" name="explanationFr" maxlength="420" placeholder="Explique ce mot avec des mots simples"></textarea>' +
      '<label class="field-label" for="new-pos">Catégorie grammaticale</label><select class="select-field" id="new-pos" name="pos"><option value="nom">Nom</option><option value="verbe">Verbe</option><option value="adj">Adjectif</option><option value="adv">Adverbe</option></select>' +
      '<h2 class="form-section-title">Trois phrases utiles</h2>' +
      '<label class="field-label" for="new-example-1">Phrase 1</label><input class="text-field" id="new-example-1" name="example1" placeholder="Une phrase naturelle en français" required>' +
      '<label class="field-label" for="new-example-2">Phrase 2</label><input class="text-field" id="new-example-2" name="example2" placeholder="Une deuxième phrase" required>' +
      '<label class="field-label" for="new-example-3">Phrase 3</label><input class="text-field" id="new-example-3" name="example3" placeholder="Une troisième phrase" required>' +
      '<p class="small-note">Votre mot sera ajouté directement à la première box.</p><button class="primary-button" type="submit">Créer la carte <span>→</span></button></form></section>';
  }

  function addWordToBoxOne(word) {
    if (state.cards[word.id]) {
      showToast("Ce mot est déjà dans vos box.");
      return;
    }
    state.cards[word.id] = {
      box:1,
      dueAt:Date.now(),
      addedAt:Date.now(),
      reviews:0,
      correct:0
    };
    saveState();
    render();
    showToast("Mot ajouté à la box 1");
  }

  function handleCodeSubmit(event) {
    event.preventDefault();
    const input = document.getElementById("access-code");
    const error = document.getElementById("gate-error");
    if (input.value === ADD_CODE) {
      addUnlocked = true;
      renderAdd();
      document.getElementById("new-word").focus();
    } else {
      error.textContent = "Code incorrect. Réessayez.";
      input.value = "";
      input.focus();
    }
  }

  function handleAddWord(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const word = String(formData.get("word") || "").trim();
    const duplicate = allWords().some(function (item) {
      return item.word.toLocaleLowerCase("fr") === word.toLocaleLowerCase("fr");
    });
    if (duplicate) {
      showToast("Ce mot existe déjà dans votre collection.");
      return;
    }

    const id = "custom-" + Date.now();
    const custom = {
      id:id,
      word:word,
      definitionFr:String(formData.get("definitionFr") || "").trim(),
      explanationFr:String(formData.get("explanationFr") || "").trim(),
      level:String(formData.get("level") || "C1"),
      pos:String(formData.get("pos") || "nom"),
      topic:"Mes mots",
      examples:[
        String(formData.get("example1") || "").trim(),
        String(formData.get("example2") || "").trim(),
        String(formData.get("example3") || "").trim()
      ],
      source:"Carte personnelle"
    };
    state.customWords.push(custom);
    state.cards[id] = {box:1,dueAt:Date.now(),addedAt:Date.now(),reviews:0,correct:0};
    saveState();
    addUnlocked = false;
    activeBox = 1;
    activeWordId = id;
    view = "box";
    render();
    showToast("Votre carte est dans la box 1");
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = '<div class="toast">' + escapeHTML(message) + '</div>';
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { region.innerHTML = ""; }, 2200);
  }

  main.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.action;

    if (action === "speak-word") {
      speakFrenchWord(button.dataset.word || "");
    } else if (action === "home") {
      setView("home");
    } else if (action === "library") {
      setView("library");
    } else if (action === "open-box") {
      activeBox = Number(button.dataset.box);
      activeWordId = wordsInBox(activeBox)[0]?.id || null;
      view = "box";
      render();
    } else if (action === "move") {
      moveActiveWord(Number(button.dataset.direction));
    } else if (action === "navigate-word") {
      navigateActiveWord(Number(button.dataset.direction));
    } else if (action === "add-library-word") {
      const word = wordById(button.dataset.id);
      if (word) addWordToBoxOne(word);
    } else if (action === "filter-level") {
      levelFilter = button.dataset.level;
      libraryPage = 0;
      renderLibrary();
    } else if (action === "page") {
      libraryPage = Math.max(0, libraryPage + Number(button.dataset.step));
      renderLibrary();
    }
  });

  main.addEventListener("input", function (event) {
    if (event.target.id === "library-search") {
      query = event.target.value;
      libraryPage = 0;
      const cursor = event.target.selectionStart;
      renderLibrary();
      const input = document.getElementById("library-search");
      input.focus();
      input.setSelectionRange(cursor, cursor);
    }
  });

  main.addEventListener("submit", function (event) {
    if (event.target.id === "code-form") handleCodeSubmit(event);
    if (event.target.id === "add-word-form") handleAddWord(event);
  });

  nav.forEach(function (button) {
    button.addEventListener("click", function () {
      setView(button.dataset.view);
    });
  });

  document.querySelector(".brand").addEventListener("click", function (event) {
    event.preventDefault();
    setView("home");
  });

  if (WORDS.length !== 1000) {
    console.warn("4BOX expected 1,000 seed vocabulary cards; found " + WORDS.length);
  }
  render();

  // Register the app shell cache for installable/offline use on HTTPS hosting.
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./service-worker.js", { scope:"./" })
        .catch(function (error) {
          console.warn("4BOX service worker registration failed:", error);
        });
    });
  }

})();