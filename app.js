(function () {
  "use strict";
  const WORDS = Array.isArray(window.FOURBOX_WORDS) ? window.FOURBOX_WORDS : [];
  const STORAGE_KEY = "fourbox-progress-v1";
  const main = document.getElementById("app-main");
  const BOXES = [
    { title: "À découvrir", short: "Nouveaux mots", desc: "Les mots que vous venez d’ajouter.", interval: "Aujourd’hui", color: "box-1" },
    { title: "En apprentissage", short: "En cours", desc: "Vous commencez à les reconnaître.", interval: "1 jour", color: "box-2" },
    { title: "À consolider", short: "Presque acquis", desc: "Vous les connaissez déjà mieux.", interval: "3 jours", color: "box-3" },
    { title: "Acquis", short: "Bien mémorisés", desc: "Ils reviennent à intervalles plus longs.", interval: "7 puis 30 jours", color: "box-4" }
  ];
  const DAY = 86400000;
  let view = "overview";
  let query = "";
  let levelFilter = "ALL";
  let libraryMode = "all";
  let page = 0;
  let reviewQueue = [];
  let reviewIndex = 0;
  let revealed = false;
  let selectedBox = null;
  let pointerStart = null;

  function blankState() {
    return { cards: {}, customWords: [], lastStudyDate: "", streak: 0, studiedDates: [], goal: 10 };
  }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return blankState();
      return { ...blankState(), ...saved, cards: saved.cards || {}, customWords: saved.customWords || [] };
    } catch (_) { return blankState(); }
  }
  let state = loadState();
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { toast("La sauvegarde locale est pleine. Exportez vos données avant de continuer."); }
  }
  function allWords() { return WORDS.concat(state.customWords || []); }
  function wordById(id) { return allWords().find(function (w) { return w.id === id; }); }
  function cardState(id) { return state.cards[id] || null; }
  function trackedWords() {
    return allWords().filter(function (w) { return !!state.cards[w.id]; });
  }
  function countInBox(n) { return trackedWords().filter(function (w) { return state.cards[w.id].box === n; }).length; }
  function dueWords(box) {
    const now = Date.now();
    return trackedWords().filter(function (w) {
      const s = state.cards[w.id];
      return (!box || s.box === box) && s.dueAt <= now;
    }).sort(function (a, b) { return state.cards[a.id].dueAt - state.cards[b.id].dueAt; });
  }
  function studiedToday() {
    const today = new Date().toISOString().slice(0, 10);
    return state.studiedDates.filter(function (d) { return d === today; }).length;
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  }
  function levelClass(level) { return level === "C1" || level === "C2" ? " " + level : ""; }
  function levelBadge(level) { return '<span class="level-badge' + levelClass(level) + '">' + esc(level) + '</span>'; }
  function posLabel(pos) { return ({ nom:"Nom", verbe:"Verbe", adj:"Adjectif", adv:"Adverbe" })[pos] || "Mot"; }
  function dateLabel(ms) {
    const days = Math.ceil((ms - Date.now()) / DAY);
    if (days <= 0) return "À revoir maintenant";
    if (days === 1) return "Demain";
    return "Dans " + days + " jours";
  }
  function toast(message) {
    const old = document.querySelector(".toast");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    document.body.appendChild(el);
    window.setTimeout(function () { el.remove(); }, 2800);
  }
  function addToBox(word) {
    if (state.cards[word.id]) { toast("Ce mot est déjà dans vos cases."); return; }
    state.cards[word.id] = { box: 1, dueAt: Date.now(), addedAt: Date.now(), reviews: 0, correct: 0 };
    save(); render();
    toast("« " + word.word + " » ajouté à la case 1.");
  }
  function boxWords(box) {
    return trackedWords().filter(function (w) { return state.cards[w.id].box === box; });
  }
  function navMarkup() { return ""; }

  function render() {
    document.querySelectorAll(".nav-link").forEach(function (b) {
      b.classList.toggle("active", b.dataset.view === view || (view === "review" && b.dataset.view === "boxes"));
    });
    if (view === "overview") renderOverview();
    else if (view === "library") renderLibrary();
    else if (view === "boxes") renderBoxes();
    else if (view === "review") renderReview();
  }

  function renderOverview() {
    const totalTracked = trackedWords().length;
    const due = dueWords().length;
    const mastered = countInBox(4);
    const todayCount = studiedToday();
    const boxMarkup = BOXES.map(function (b, i) {
      const n = i + 1;
      const words = boxWords(n);
      const dueCount = dueWords(n).length;
      const pills = words.slice(0, 3).map(function (w) { return '<span class="word-pill">' + esc(w.word) + '</span>'; }).join("");
      return '<article class="box-card ' + b.color + '">' +
        '<div class="box-head"><span class="box-number">CASE ' + String(n).padStart(2, "0") + '</span><span class="box-count">' + words.length + '</span></div>' +
        '<h3>' + b.title + '</h3><p class="box-desc">' + b.desc + '</p>' +
        '<div class="box-preview">' + (pills || '<span class="word-pill">Encore vide</span>') + (words.length > 3 ? '<span class="word-pill">+' + (words.length - 3) + '</span>' : '') + '</div>' +
        '<div class="box-actions"><span class="box-due">' + dueCount + ' à réviser</span><button class="button button-small button-quiet" data-box-review="' + n + '">Réviser →</button></div></article>';
    }).join("");
    const newWords = WORDS.filter(function (w) { return !state.cards[w.id]; }).slice(0, 4);
    const suggestions = newWords.map(function (w) {
      return '<div class="today-row"><div><div class="today-word">' + esc(w.word) + '</div><div class="today-meta">' + esc(w.meaning) + '</div></div>' + levelBadge(w.level) + '<button class="button button-small button-outline" data-add-id="' + esc(w.id) + '">Ajouter</button></div>';
    }).join("");
    main.innerHTML =
      '<section class="hero"><div><span class="eyebrow">VOTRE ESPACE DE VOCABULAIRE</span><h1>Les bons mots.<br><span style="color:var(--purple)">Au bon moment.</span></h1><p>Une méthode simple pour transformer 1 000 mots français en vocabulaire durable.</p></div>' +
      '<div class="hero-side"><div class="goal-chip"><b>' + totalTracked + ' / 1 000</b><span>mots dans votre parcours</span></div><button class="button button-primary" data-view="library">Explorer les mots <span>→</span></button></div></section>' +
      '<section class="stats-grid">' +
      '<div class="stat-card"><div><div class="stat-label">Mots dans le parcours</div><div class="stat-value">' + totalTracked + '</div></div><div class="stat-icon">▤</div></div>' +
      '<div class="stat-card"><div><div class="stat-label">À réviser maintenant</div><div class="stat-value">' + due + '</div></div><div class="stat-icon">↻</div></div>' +
      '<div class="stat-card"><div><div class="stat-label">Mots maîtrisés</div><div class="stat-value">' + mastered + '</div></div><div class="stat-icon">✓</div></div>' +
      '<div class="stat-card"><div><div class="stat-label">Révisions aujourd’hui</div><div class="stat-value">' + todayCount + '</div></div><div class="stat-icon">✦</div></div></section>' +
      '<div class="section-heading"><div><h2>Votre méthode en quatre cases</h2><p>Faites avancer les mots à mesure que vous les retenez.</p></div><button class="button button-outline button-small" data-view="boxes">Voir les quatre cases →</button></div>' +
      '<section class="box-grid">' + boxMarkup + '</section>' +
      '<section class="split-layout"><div class="panel"><h3 class="panel-title">Votre prochaine session</h3><p class="panel-subtitle">' + (due ? due + ' mot(s) vous attendent. Une courte session suffit pour garder le rythme.' : 'Aucun mot en attente. Ajoutez quelques mots à votre parcours pour commencer.') + '</p>' +
      (due ? '<button class="button button-primary" id="start-review">Commencer la révision <span>→</span></button>' : '<button class="button button-primary" data-view="library">Choisir mes premiers mots <span>→</span></button>') +
      '<div style="margin-top:17px;font-size:10px;color:#9aa2af">Objectif quotidien indicatif : ' + state.goal + ' cartes.</div></div>' +
      '<div class="panel"><h3 class="panel-title">À découvrir</h3><p class="panel-subtitle">Quelques mots de votre bibliothèque pour démarrer.</p>' +
      (suggestions || '<div class="empty-state"><h3>Vous avez tout ajouté</h3><p>Bravo ! Votre bibliothèque personnelle est prête.</p></div>') +
      '</div></section>';
    bindCommon();
    document.getElementById("start-review")?.addEventListener("click", function () { startReview(); });
    main.querySelectorAll("[data-box-review]").forEach(function (b) { b.addEventListener("click", function () { startReview(Number(b.dataset.boxReview)); }); });
    main.querySelectorAll("[data-add-id]").forEach(function (b) { b.addEventListener("click", function () { const w = wordById(b.dataset.addId); if (w) addToBox(w); }); });
  }

  function renderLibrary() {
    const base = allWords().filter(function (w) {
      const matchesQuery = !query || (w.word + " " + w.meaning + " " + (w.topic || "")).toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr"));
      const matchesLevel = levelFilter === "ALL" || w.level === levelFilter;
      const matchesMode = libraryMode === "all" || !!state.cards[w.id];
      return matchesQuery && matchesLevel && matchesMode;
    });
    const pages = Math.max(1, Math.ceil(base.length / 12));
    if (page >= pages) page = pages - 1;
    const items = base.slice(page * 12, page * 12 + 12);
    const cards = items.map(function (w) {
      const stateForWord = cardState(w.id);
      const examples = (w.examples || []).slice(0, 3).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join("");
      return '<article class="vocab-card"><div class="vocab-card-top">' + levelBadge(w.level) + '<span class="pos-label">' + posLabel(w.pos) + (w.topic ? ' · ' + esc(w.topic) : '') + '</span></div>' +
        '<h3>' + esc(w.word) + '</h3><div class="vocab-meaning">' + esc(w.meaning || "Sens à compléter") + '</div>' +
        '<ul class="card-examples">' + examples + '</ul><div class="vocab-card-bottom">' +
        '<a class="dictionary-link" target="_blank" rel="noopener" href="https://fr.wiktionary.org/wiki/' + encodeURIComponent(w.word) + '">Dictionnaire ↗</a>' +
        (stateForWord ? '<span class="word-pill">Case ' + stateForWord.box + '</span>' : '<button class="button button-small button-quiet" data-add-id="' + esc(w.id) + '">+ Ajouter</button>') +
        '</div></article>';
    }).join("");
    main.innerHTML =
      '<section class="hero"><div><span class="eyebrow">LA BIBLIOTHÈQUE</span><h1>1 000 mots à<br><span style="color:var(--purple)">faire vôtres.</span></h1><p>Choisissez les mots utiles pour vous. Chaque carte contient un sens et trois phrases en contexte.</p></div><div class="hero-side"><div class="goal-chip"><b>' + WORDS.length + '</b><span>mots de départ</span></div><button class="button button-primary" id="open-add">+ Créer une carte</button></div></section>' +
      '<div class="library-toolbar"><div class="search-wrap"><input id="word-search" value="' + esc(query) + '" placeholder="Rechercher un mot, un sens ou un thème…" aria-label="Rechercher un mot"></div>' +
      '<div class="level-tabs">' + ["ALL","B2","C1","C2"].map(function (l) { return '<button class="level-tab ' + (levelFilter === l ? "active" : "") + '" data-level="' + l + '">' + (l === "ALL" ? "Tous" : l) + '</button>'; }).join("") + '</div>' +
      '<select id="library-mode" class="button button-outline" aria-label="Filtrer les mots"><option value="all"' + (libraryMode === "all" ? " selected" : "") + '>Tous les mots</option><option value="mine"' + (libraryMode === "mine" ? " selected" : "") + '>Mon parcours</option></select></div>' +
      '<div class="section-heading"><div><h2>' + base.length + ' mots trouvés</h2><p>Ajoutez un mot à la case 1 pour commencer à le réviser.</p></div><span class="pos-label">Page ' + (page + 1) + ' / ' + pages + '</span></div>' +
      (cards ? '<section class="library-grid">' + cards + '</section>' : '<div class="empty-state"><h3>Aucun mot trouvé</h3><p>Essayez un autre mot ou changez de filtre.</p></div>') +
      '<div class="pagination"><button class="button button-small button-outline" id="prev-page"' + (page === 0 ? ' disabled' : '') + '>← Précédent</button><span>' + (page + 1) + ' / ' + pages + '</span><button class="button button-small button-outline" id="next-page"' + (page >= pages - 1 ? ' disabled' : '') + '>Suivant →</button></div>';
    bindCommon();
    document.getElementById("open-add").addEventListener("click", openAddModal);
    document.getElementById("word-search").addEventListener("input", function (e) { query = e.target.value; page = 0; const pos = e.target.selectionStart; renderLibrary(); const input = document.getElementById("word-search"); input.focus(); input.setSelectionRange(pos, pos); });
    main.querySelectorAll("[data-level]").forEach(function (b) { b.addEventListener("click", function () { levelFilter = b.dataset.level; page = 0; renderLibrary(); }); });
    document.getElementById("library-mode").addEventListener("change", function (e) { libraryMode = e.target.value; page = 0; renderLibrary(); });
    document.getElementById("prev-page").addEventListener("click", function () { page = Math.max(0, page - 1); renderLibrary(); });
    document.getElementById("next-page").addEventListener("click", function () { page = Math.min(pages - 1, page + 1); renderLibrary(); });
    main.querySelectorAll("[data-add-id]").forEach(function (b) { b.addEventListener("click", function () { const w = wordById(b.dataset.addId); if (w) addToBox(w); }); });
  }

  function renderBoxes() {
    const cols = BOXES.map(function (b, i) {
      const n = i + 1, words = boxWords(n);
      const cards = words.slice(0, 9).map(function (w) {
        const s = state.cards[w.id];
        return '<div class="mini-word"><strong>' + esc(w.word) + '</strong><span>' + esc(w.meaning) + ' · ' + (s.dueAt <= Date.now() ? 'À réviser' : dateLabel(s.dueAt)) + '</span></div>';
      }).join("");
      return '<section class="box-column ' + b.color + '"><div class="column-head"><span class="column-title">' + String(n).padStart(2, "0") + ' · ' + b.title + '</span><span class="column-count">' + words.length + '</span></div>' +
        (cards || '<div class="empty-box">Cette case est vide.<br>Ajoutez des mots depuis la bibliothèque.</div>') +
        (words.length > 9 ? '<p class="pos-label">+' + (words.length - 9) + ' autres mots</p>' : '') +
        '<button class="button button-small button-quiet" style="width:100%;margin-top:7px" data-review-box="' + n + '">Réviser cette case →</button></section>';
    }).join("");
    main.innerHTML =
      '<section class="hero"><div><span class="eyebrow">VOTRE SYSTÈME DE MÉMORISATION</span><h1>Quatre cases.<br><span style="color:var(--purple)">Un mot à la fois.</span></h1><p>Les mots avancent quand vous vous en souvenez. Un oubli les ramène à la première case.</p></div><div class="hero-side"><button class="button button-primary" data-view="library">+ Ajouter des mots</button></div></section>' +
      '<div class="boxes-board">' + cols + '</div><p class="small-note" style="margin-top:18px">Les cartes sont enregistrées sur cet appareil. Touchez « Réviser » pour faire avancer ou recommencer un mot. Vous pouvez aussi utiliser le glissement sur mobile.</p>';
    bindCommon();
    main.querySelectorAll("[data-review-box]").forEach(function (b) { b.addEventListener("click", function () { startReview(Number(b.dataset.reviewBox)); }); });
  }

  function startReview(box) {
    selectedBox = box || null;
    reviewQueue = dueWords(selectedBox);
    reviewIndex = 0;
    revealed = false;
    view = "review";
    render();
  }
  function renderReview() {
    if (reviewIndex >= reviewQueue.length) {
      main.innerHTML = '<div class="review-shell"><div class="review-complete"><div class="complete-icon">✓</div><h2>Session terminée.</h2><p>' + (reviewQueue.length ? 'Vous avez révisé ' + reviewQueue.length + ' mot(s). Votre mémoire vous remercie.' : 'Aucun mot ne vous attend dans cette case pour le moment.') + '</p><button class="button button-primary" data-view="overview">Retour au tableau de bord</button> <button class="button button-outline" data-view="library">Choisir de nouveaux mots</button></div></div>';
      bindCommon(); return;
    }
    const w = reviewQueue[reviewIndex], s = cardState(w.id);
    const examples = (w.examples || []).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join("");
    main.innerHTML = '<div class="review-shell"><div class="review-top"><button class="text-button" id="exit-review">← Quitter la révision</button><span class="review-progress">Carte ' + (reviewIndex + 1) + ' sur ' + reviewQueue.length + '</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round((reviewIndex / Math.max(1, reviewQueue.length)) * 100) + '%"></div></div>' +
      '<article class="review-card" id="swipe-card"><span class="eyebrow">CASE ' + String(s.box).padStart(2, "0") + ' · ' + esc(w.level) + '</span><div class="review-word">' + esc(w.word) + '</div><div class="pos-label">' + posLabel(w.pos) + '</div>' +
      (revealed ? '<div class="review-meaning">' + esc(w.meaning) + '</div><ul class="review-examples">' + examples + '</ul>' : '<button class="button button-quiet reveal-button" id="reveal-answer">Révéler le sens <span>↓</span></button><p class="review-hint">Essayez de vous rappeler le sens avant de révéler la réponse.</p>') +
      '</article>' +
      (revealed ? '<div class="review-actions"><button class="button button-outline" id="didnt-remember">← À revoir</button><button class="button button-primary" id="remembered">Je m’en souviens ✓</button></div><p class="review-hint">Sur mobile : glissez à gauche pour recommencer, à droite pour avancer.</p>' : '') +
      '</div>';
    document.getElementById("exit-review").addEventListener("click", function () { view = selectedBox ? "boxes" : "overview"; render(); });
    document.getElementById("reveal-answer")?.addEventListener("click", function () { revealed = true; renderReview(); });
    document.getElementById("remembered")?.addEventListener("click", function () { recordResult(true); });
    document.getElementById("didnt-remember")?.addEventListener("click", function () { recordResult(false); });
    const card = document.getElementById("swipe-card");
    card.addEventListener("pointerdown", function (e) { pointerStart = e.clientX; });
    card.addEventListener("pointerup", function (e) {
      if (!revealed || pointerStart === null) return;
      const dx = e.clientX - pointerStart;
      if (dx > 85) recordResult(true);
      if (dx < -85) recordResult(false);
      pointerStart = null;
    });
  }
  function recordResult(remembered) {
    const w = reviewQueue[reviewIndex], s = state.cards[w.id];
    if (!s) return;
    const today = new Date().toISOString().slice(0, 10);
    s.reviews = (s.reviews || 0) + 1;
    if (remembered) {
      s.correct = (s.correct || 0) + 1;
      s.box = Math.min(4, s.box + 1);
      const delay = s.box === 2 ? 1 : s.box === 3 ? 3 : s.box === 4 ? 7 : 30;
      s.dueAt = Date.now() + delay * DAY;
    } else {
      s.box = 1;
      s.dueAt = Date.now() + 10 * 60 * 1000;
    }
    s.lastReviewedAt = Date.now();
    state.studiedDates = (state.studiedDates || []).filter(function (d) { return d !== today; });
    state.studiedDates.push(today);
    if (state.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - DAY).toISOString().slice(0, 10);
      state.streak = state.lastStudyDate === yesterday ? (state.streak || 0) + 1 : 1;
      state.lastStudyDate = today;
    }
    save();
    reviewIndex++;
    revealed = false;
    renderReview();
  }

  function openAddModal() {
    document.getElementById("modal-backdrop").classList.remove("hidden");
    document.getElementById("custom-word").focus();
  }
  function closeAddModal() { document.getElementById("modal-backdrop").classList.add("hidden"); }
  function saveCustomWord(event) {
    event.preventDefault();
    const word = document.getElementById("custom-word").value.trim();
    const meaning = document.getElementById("custom-meaning").value.trim();
    if (!word || !meaning) return;
    const id = "custom-" + Date.now();
    const examples = [1,2,3].map(function (n) { return document.getElementById("custom-example-" + n).value.trim(); });
    const custom = { id:id, word:word, meaning:meaning, level:document.getElementById("custom-level").value, pos:document.getElementById("custom-pos").value, topic:"Mes mots", examples:examples, source:"Carte personnelle" };
    state.customWords.push(custom);
    state.cards[id] = { box:1, dueAt:Date.now(), addedAt:Date.now(), reviews:0, correct:0 };
    save(); closeAddModal(); document.getElementById("word-form").reset(); view = "boxes"; render();
    toast("Votre carte a été créée et ajoutée à la case 1.");
  }

  function bindCommon() {
    main.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { view = b.dataset.view; render(); }); });
    main.querySelectorAll("[data-add-id]").forEach(function (b) { b.addEventListener("click", function () { const w = wordById(b.dataset.addId); if (w) addToBox(w); }); });
  }
  document.querySelectorAll(".nav-link").forEach(function (b) { b.addEventListener("click", function () { view = b.dataset.view; render(); }); });
  document.getElementById("add-word-shortcut").addEventListener("click", openAddModal);
  document.getElementById("close-modal").addEventListener("click", closeAddModal);
  document.getElementById("modal-backdrop").addEventListener("click", function (e) { if (e.target.id === "modal-backdrop") closeAddModal(); });
  document.getElementById("word-form").addEventListener("submit", saveCustomWord);
  document.getElementById("open-method").addEventListener("click", function () { document.getElementById("info-backdrop").classList.remove("hidden"); });
  document.getElementById("close-info").addEventListener("click", function () { document.getElementById("info-backdrop").classList.add("hidden"); });
  document.getElementById("info-backdrop").addEventListener("click", function (e) { if (e.target.id === "info-backdrop") e.currentTarget.classList.add("hidden"); });
  if (!WORDS.length) {
    main.innerHTML = '<div class="empty-state"><h3>La bibliothèque est en préparation</h3><p>Le fichier de vocabulaire n’a pas encore été chargé.</p></div>';
  } else {
    render();
    if (WORDS.length !== 1000) console.warn("4BOX expected 1000 seed words; found " + WORDS.length);
  }
})();