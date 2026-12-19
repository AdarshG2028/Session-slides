(() => {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Content
   * ------------------------------------------------------------------ */

  const ACCENT = "#c93426";

  const SLIDE_GROUPS = [
    {
      type: "cover",
      id: "cover",
      accent: ACCENT,
      section: "College Session",
      nav: "Questions for an AI Researcher",
    },
    {
      type: "agenda",
      id: "agenda",
      accent: ACCENT,
      section: "The Route",
      nav: "A conversation in four parts",
    },
    {
      type: "section",
      id: "research",
      accent: ACCENT,
      section: "01 · Research as an Undergraduate",
      nav: "Research as an Undergraduate",
      number: "01",
      title: "Research as an",
      italic: "Undergraduate",
      desc: "How do you start, choose a lane, and build judgment that lasts beyond the first paper?",
      meta: "Questions 01 — 06",
    },
    {
      type: "questions",
      id: "research-1",
      accent: ACCENT,
      section: "01 · Research as an Undergraduate",
      nav: "Breaking in & building a foundation",
      heading: "Breaking in & building a foundation",
      questions: [
        {
          n: 1,
          tag: "Getting started",
          text: "How can undergraduate students get started with AI research? Is a Master's or PhD required to pursue research?",
        },
        {
          n: 2,
          tag: "The first 12 months",
          text: "If you were an undergraduate interested in AI starting from scratch today, how would you approach the next 12 months What niche in AI would you pick?",
        },
      ],
    },
    {
      type: "questions",
      id: "research-2",
      accent: ACCENT,
      section: "01 · Research as an Undergraduate",
      nav: "Choosing a lane & choosing depth",
      heading: "Choosing a lane & choosing depth",
      questions: [
        {
          n: 3,
          tag: "Choosing a lane",
          text: "How should students decide between pursuing AI research, applied ML, and AI infrastructure engineering?",
        },
        {
          n: 4,
          tag: "Researcher and developer",
          text: "Is the difference between a researcher and developer really diminishing ?",
        },
      ],
    },
    {
      type: "questions",
      id: "research-3",
      accent: ACCENT,
      section: "01 · Research as an Undergraduate",
      nav: "Reading, reproducing, verifying",
      heading: "Reading, reproducing, verifying",
      questions: [
        {
          n: 5,
          tag: "Read, then rebuild",
          text: "How should students approach reading and implementing research papers ? ",
        },
        {
          n: 6,
          tag: "Agents & verification",
          text: "As AI agents take on complex tasks, how much should developers understand the core logic or is just verifying their work enough? Is the answer different for AI researchers?",
        },
      ],
    },
    {
      type: "section",
      id: "open-source",
      accent: ACCENT,
      section: "02 · Open Source in the AI Era",
      nav: "Open Source in the AI Era",
      number: "02",
      title: "Open Source in",
      italic: "the AI Era",
      desc: "AI is changing who can contribute — and what maintainers carry. What keeps open source healthy and sustainable?",
      meta: "Questions 07 — 10",
    },
    {
      type: "questions",
      id: "open-source-1",
      accent: ACCENT,
      section: "02 · Open Source in the AI Era",
      nav: "AI PRs & sustainable projects",
      heading: "AI PRs & sustainable projects",
      questions: [
        {
          n: 7,
          tag: "AI-authored PRs",
          text: "How do you see AI PRs being raised to open-source projects? Do you appreciate contributors using AI to raise PRs, and is it hard for maintainers to review?",
        },
        {
          n: 8,
          tag: "Sustainable open source",
          text: "Looking at projects like Cal.com and CockroachDB, how do you see open-source projects sustaining themselves financially and technically in the future?",
        },
      ],
    },
    {
      type: "questions",
      id: "open-source-2",
      accent: ACCENT,
      section: "02 · Open Source in the AI Era",
      nav: "Established vs. from scratch",
      heading: "Established vs. from scratch",
      questions: [
        {
          n: 9,
          tag: "Building vs. contributing",
          text: "Does contributing to established open-source projects offer a better learning experience than independently building projects from scratch?",
        },
      ],
    },
    {
      type: "questions",
      id: "open-source-3",
      accent: ACCENT,
      section: "02 · Open Source in the AI Era",
      nav: "Open-source opportunities",
      heading: "Open-source opportunities",
      questions: [
        {
          n: 10,
          tag: "Beyond GSoC & LFX",
          text: "What other opportunities exist in open source apart from GSoC and LFX?",
        },
      ],
    },
    {
      type: "fields",
      id: "emerging-fields",
      accent: ACCENT,
      section: "03 · Perspectives on Emerging ML Fields",
      nav: "Q11 · Emerging ML fields",
    },
    {
      type: "section",
      id: "opinion",
      accent: ACCENT,
      section: "04 · Lighter / Opinion-Based Discussion",
      nav: "Lighter / Opinion-Based Discussion",
      number: "04",
      title: "Lighter / Opinion-Based",
      italic: "Discussion",
      desc: "AGI, human value, hype cycles, and the lessons you only learn in hindsight.",
      meta: "Questions 12 — 15",
      long: true,
    },
    {
      type: "questions",
      id: "opinion-1",
      accent: ACCENT,
      section: "04 · Lighter / Opinion-Based Discussion",
      nav: "AGI & where humans add value",
      heading: "AGI & where humans add value",
      questions: [
        {
          n: 12,
          tag: "AGI, personally",
          text: "What's your personal take on AGI?",
        },
        {
          n: 13,
          tag: "Human value",
          text: "If AI systems eventually become capable of handling most technical and intellectual tasks, where do you think humans will continue to add value?",
        },
      ],
    },
    {
      type: "questions",
      id: "opinion-2",
      accent: ACCENT,
      section: "04 · Lighter / Opinion-Based Discussion",
      nav: "Overhyped, underrated & looking back",
      heading: "Overhyped, underrated & looking back",
      questions: [
        {
          n: 14,
          tag: "Hype check",
          text: "What's one area in AI that you think is currently overhyped — and one that deserves significantly more attention?",
        },
        {
          n: 15,
          tag: "Looking back",
          text: "Looking back at your undergraduate journey, what is one thing you spent too much time on and one thing you wish you had started earlier?",
        },
      ],
    },
    {
      type: "student",
      id: "student-questions",
      accent: ACCENT,
      section: "From the Floor · Student Questions",
      nav: "Student Questions",
      heading: "Student Questions",
      sub: "Four practical questions from Adarsh — on access, routines, balance, and making the most of college.",
      questions: [
        {
          n: 1,
          tag: "Access",
          text: "Will not having a GPU be a hindrance to exploring or contributing to the AI ecosystem?",
        },
        {
          n: 2,
          tag: "Daily routine",
          text: "What did your daily schedule look like while you were exploring all of the learning outside of academics?",
        },
        {
          n: 3,
          tag: "Balance",
          text: "How did you balance your CGPA with open-source contributions — or did you keep separate learning sessions?",
        },
        {
          n: 4,
          tag: "College advice",
          text: "Any college-specific advice we can use and take advantage of?",
        },
      ],
    },
    {
      type: "closing",
      id: "closing",
      accent: ACCENT,
      section: "Over to You",
      nav: "Your turn to ask",
    },
  ];

  /* ------------------------------------------------------------------ *
   * One question per slide
   * ------------------------------------------------------------------ */

  const MAIN_QUESTION_COUNT = SLIDE_GROUPS.reduce((count, slide) => {
    if (slide.type === "questions") return count + slide.questions.length;
    if (slide.type === "fields") return count + 1;
    return count;
  }, 0);
  const showTwo = (value) => String(value).padStart(2, "0");

  const SLIDES = SLIDE_GROUPS.flatMap((slide) => {
    if (slide.type !== "questions" && slide.type !== "student") return [slide];

    const isStudent = slide.type === "student";
    return slide.questions.map((question, i, list) => ({
      type: "question",
      id: `${slide.id}-${i + 1}`,
      accent: slide.accent,
      section: slide.section,
      nav: isStudent ? `Student Q${i + 1} · ${question.tag}` : `Q${question.n} · ${question.tag}`,
      heading: slide.heading,
      sub: slide.sub,
      student: isStudent,
      counter: isStudent
        ? `${showTwo(i + 1)} / ${showTwo(list.length)}`
        : `Q ${showTwo(question.n)} / ${MAIN_QUESTION_COUNT}`,
      question,
    }));
  });

  const AGENDA = [
    {
      no: "01",
      title: "Research as an Undergraduate",
      desc: "Getting started, choosing a lane, and building real judgment.",
      range: "Questions 01–06",
      target: SLIDES.findIndex((slide) => slide.id === "research"),
      accent: ACCENT,
    },
    {
      no: "02",
      title: "Open Source in the AI Era",
      desc: "AI-authored PRs, sustainable projects, and paths beyond GSoC & LFX.",
      range: "Questions 07–10",
      target: SLIDES.findIndex((slide) => slide.id === "open-source"),
      accent: ACCENT,
    },
    {
      no: "03",
      title: "Perspectives on Emerging ML Fields",
      desc: "Inference, evals, and harness engineering.",
      range: "Question 11",
      target: SLIDES.findIndex((slide) => slide.id === "emerging-fields"),
      accent: ACCENT,
    },
    {
      no: "04",
      title: "Lighter / Opinion-Based Discussion",
      desc: "AGI, human value, hype, and lessons from hindsight.",
      range: "Questions 12–15",
      target: SLIDES.findIndex((slide) => slide.id === "opinion"),
      accent: ACCENT,
    },
    {
      no: "05",
      title: "Student Questions",
      desc: "GPU access, routines, CGPA, and making the most of college.",
      range: "Asked by Adarsh",
      target: SLIDES.findIndex((slide) => slide.id === "student-questions-1"),
      accent: ACCENT,
    },
  ];

  const FIELDS = [
    {
      name: "Inference",
      desc: "Making models faster, cheaper, and reliable enough to serve in the real world.",
    },
    {
      name: "Evals",
      desc: "Measuring what models can actually do — and where they quietly fail.",
    },
    {
      name: "Harness Engineering",
      desc: "Designing the scaffolding that turns raw models into dependable agents.",
    },
  ];

  /* ------------------------------------------------------------------ *
   * DOM & state
   * ------------------------------------------------------------------ */

  const deck = document.getElementById("deck");
  const stage = document.getElementById("stage");
  const slideRoot = document.getElementById("slideRoot");
  const sectionLabel = document.getElementById("sectionLabel");
  const nowLabel = document.getElementById("nowLabel");
  const countCurrent = document.getElementById("countCurrent");
  const countTotal = document.getElementById("countTotal");
  const progressFill = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const brandBtn = document.getElementById("brandBtn");
  const live = document.getElementById("live");
  const overview = document.getElementById("overview");
  const overviewGrid = document.getElementById("overviewGrid");
  const overviewBtn = document.getElementById("overviewBtn");
  const overviewClose = document.getElementById("overviewClose");
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  const total = SLIDES.length;
  let index = 0;
  let direction = 1;
  let touchStart = null;
  let overviewOpen = false;

  const initialMatch = window.location.hash.match(/slide=(\d+)/);
  if (initialMatch) {
    const parsed = Number(initialMatch[1]) - 1;
    if (parsed >= 0 && parsed < total) index = parsed;
  }

  /* ------------------------------------------------------------------ *
   * Helpers & icons
   * ------------------------------------------------------------------ */

  const pad2 = (value) => String(value).padStart(2, "0");
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const delay = (ms) => `style="--d:${ms}ms"`;

  const svgArrowUpRight = (size = 16) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>`;

  const svgArrowRight = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>`;

  const svgFullscreenEnter = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>`;

  const svgFullscreenExit = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></svg>`;

  /* ------------------------------------------------------------------ *
   * Slide templates
   * ------------------------------------------------------------------ */

  function questionCard(question, { delayMs = 260 } = {}) {
    return `
      <article class="q-card q-card--single reveal" style="--d:${delayMs}ms">
        <div class="q-top">
          <span class="q-tag">${esc(question.tag)}</span>
          <span class="q-num" aria-hidden="true">${pad2(question.n)}</span>
        </div>
        <p class="q-text">${esc(question.text)}</p>
      </article>`;
  }

  function coverHtml() {
    return `
      <div class="cover">
        <div class="cover-copy">
          <p class="eyebrow reveal" ${delay(60)}>College session · Live Q&amp;A</p>
          <h1 class="cover-title">
            <span class="cover-title-line reveal" ${delay(140)}>Questions</span>
            <span class="cover-title-line reveal" ${delay(220)}>for an <span class="cover-title-accent">AI Researcher</span></span>
          </h1>
          <p class="cover-lead reveal" ${delay(340)}>
            From breaking into research to open source, agents, and AGI — a deck of questions designed to turn a talk
            into a real conversation.
          </p>
          <p class="cover-meta reveal" ${delay(440)}>
            <span>${MAIN_QUESTION_COUNT} questions</span>
            <span>4 themes</span>
            <span>Student Q&amp;A</span>
          </p>
        </div>
        <div class="cover-art reveal" ${delay(300)} aria-hidden="true">
          <span class="cover-art-mark">?</span>
        </div>
      </div>`;
  }

  function agendaHtml() {
    const rows = AGENDA.map(
      (item, i) => `
        <button
          type="button"
          class="agenda-row reveal"
          data-target="${item.target}"
          style="--d:${280 + i * 60}ms"
        >
          <span class="agenda-no">${item.no}</span>
          <span class="agenda-main">
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.desc)}</p>
          </span>
          <span class="agenda-range">${esc(item.range)}</span>
          <span class="agenda-arrow">${svgArrowUpRight(16)}</span>
        </button>`,
    ).join("");

    return `
      <div class="agenda">
        <header class="agenda-head">
          <div>
            <p class="eyebrow reveal" ${delay(60)}>The route</p>
            <h2 class="slide-display reveal" ${delay(130)}>A conversation in <em>four parts.</em></h2>
            <p class="agenda-sub reveal" ${delay(200)}>Follow the thread — or jump straight to the question on your mind.</p>
          </div>
          <p class="agenda-meta reveal" ${delay(220)}>${MAIN_QUESTION_COUNT} questions · 5 stops</p>
        </header>
        <div class="agenda-list">${rows}</div>
      </div>`;
  }

  function sectionHtml(slide) {
    const sectionTotal = SLIDE_GROUPS.reduce((count, item) => {
      if (item.section !== slide.section) return count;
      if (item.type === "questions") return count + item.questions.length;
      if (item.type === "fields") return count + 1;
      return count;
    }, 0);
    const metaWord = `${sectionTotal} question${sectionTotal === 1 ? "" : "s"}`;
    return `
      <div class="section-slide">
        <div class="section-copy">
          <p class="eyebrow reveal" ${delay(60)}>Section ${slide.number} / 04</p>
          <h2 class="section-title">
            <span class="reveal" ${delay(130)}>${esc(slide.title)}</span>
            <em class="reveal" ${delay(210)}>${esc(slide.italic)}</em>
          </h2>
          <p class="section-desc reveal" ${delay(300)}>${esc(slide.desc)}</p>
          <p class="section-meta reveal" ${delay(380)}>
            <span>${esc(slide.meta)}</span>
            <span>${metaWord}</span>
          </p>
        </div>
      </div>`;
  }

  function questionHtml(slide) {
    return `
      <div class="qa-slide qa-slide--single${slide.student ? " student-slide" : ""}">
        <header class="slide-head">
          <div class="slide-head-main">
            <p class="eyebrow reveal" ${delay(60)}>${esc(slide.section)}</p>
            <h2 class="slide-title reveal" ${delay(120)}>${esc(slide.heading)}</h2>
            ${slide.sub ? `<p class="slide-sub reveal" ${delay(180)}>${esc(slide.sub)}</p>` : ""}
          </div>
          <span class="slide-head-index reveal" ${delay(160)} aria-hidden="true">${esc(slide.counter)}</span>
        </header>
        <div class="qa-single">${questionCard(slide.question, { delayMs: 240 })}</div>
      </div>`;
  }

  function fieldsHtml() {
    const cards = FIELDS.map(
      (field, i) => `
        <div class="field-item reveal" style="--d:${320 + i * 80}ms">
          <h3>${esc(field.name)}</h3>
          <p>${esc(field.desc)}</p>
        </div>`,
    ).join("");

    return `
      <div class="qa-slide qa-slide--single fields-slide">
        <header class="slide-head">
          <div class="slide-head-main">
            <p class="eyebrow reveal" ${delay(60)}>Section 03 · Question 11</p>
            <h2 class="slide-title reveal" ${delay(120)}>Perspectives on Emerging ML Fields</h2>
          </div>
          <span class="slide-head-index reveal" ${delay(160)} aria-hidden="true">Q 11 / ${MAIN_QUESTION_COUNT}</span>
        </header>
        <div class="qa-single">
          <article class="q-card q-card--single q-card--fields reveal" style="--d:220ms">
            <div class="q-top">
              <span class="q-tag">Three lenses</span>
              <span class="q-num" aria-hidden="true">11</span>
            </div>
            <p class="q-text q-text--fields">Where is each field heading — and what should students learn first?</p>
            <div class="fields-grid">${cards}</div>
          </article>
        </div>
      </div>`;
  }

  function closingHtml() {
    return `
      <div class="closing-slide">
        <p class="eyebrow reveal" ${delay(60)}>Over to you</p>
        <h2 class="closing-title">
          <span class="reveal" ${delay(130)}>Now ask the question</span>
          <em class="reveal" ${delay(210)}>you came with.</em>
        </h2>
        <p class="closing-lead reveal" ${delay(300)}>
          Pick a thread. Push back on an answer. The best sessions don't end with a slide — they end with a next step.
        </p>
        <div class="closing-actions reveal" ${delay(380)}>
          <button type="button" class="closing-btn" data-target="1">
            Back to the route
            ${svgArrowRight}
          </button>
          <button type="button" class="closing-btn ghost" data-target="0">Replay from the top</button>
        </div>
        <p class="closing-meta reveal" ${delay(460)}>${MAIN_QUESTION_COUNT} questions · 4 themes · 1 conversation</p>
      </div>`;
  }

  function slideHtml(slide) {
    switch (slide.type) {
      case "cover":
        return coverHtml();
      case "agenda":
        return agendaHtml();
      case "section":
        return sectionHtml(slide);
      case "question":
        return questionHtml(slide);
      case "fields":
        return fieldsHtml();
      case "closing":
        return closingHtml();
      default:
        return "";
    }
  }

  /* ------------------------------------------------------------------ *
   * Render & navigation
   * ------------------------------------------------------------------ */

  function bindSlide(section) {
    section.querySelectorAll("[data-target]").forEach((button) => {
      button.addEventListener("click", () => goTo(Number(button.dataset.target)));
    });
  }

  function renderSlide() {
    const slide = SLIDES[index];
    const section = document.createElement("section");
    section.className = `deck-slide is-${direction === 1 ? "forward" : "backward"}`;
    section.setAttribute("aria-label", `Slide ${index + 1} of ${total}: ${slide.nav}`);
    section.innerHTML = slideHtml(slide);
    bindSlide(section);
    stage.replaceChildren(section);
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
  }

  function updateChrome() {
    const slide = SLIDES[index];
    deck.style.setProperty("--accent", slide.accent);
    deck.dataset.slide = slide.type;
    deck.classList.toggle("deck--cover", index === 0);

    sectionLabel.textContent = slide.section;
    nowLabel.textContent = slide.nav;
    countCurrent.textContent = pad2(index + 1);
    countTotal.textContent = pad2(total);
    progressFill.style.width = `${((index + 1) / total) * 100}%`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    live.textContent = `Slide ${index + 1} of ${total}: ${slide.nav}`;
  }

  function syncHash() {
    const target = `#slide=${index + 1}`;
    if (window.location.hash !== target) window.history.replaceState(null, "", target);
  }

  function goTo(target, options = {}) {
    const next = Math.max(0, Math.min(total - 1, Number(target)));
    let changed = false;

    if (next !== index) {
      direction = next > index ? 1 : -1;
      index = next;
      changed = true;
    }

    if (changed) {
      renderSlide();
      updateChrome();
      syncHash();
    }

    if (overviewOpen) closeOverview({ restoreFocus: options.viaOverview !== false });
  }

  /* ------------------------------------------------------------------ *
   * Overview
   * ------------------------------------------------------------------ */

  function renderOverview() {
    overviewGrid.innerHTML = SLIDES.map((slide, i) => {
      const current = i === index;
      return `
        <button
          type="button"
          class="overview-card${current ? " is-current" : ""}"
          data-overview-index="${i}"
          ${current ? 'aria-current="true"' : ""}
        >
          <span class="overview-top">
            <span class="overview-num">${pad2(i + 1)}</span>
            <span class="overview-section">${esc(slide.section)}</span>
          </span>
          <span class="overview-title">${esc(slide.nav)}</span>
          <span class="overview-go">
            ${current ? "Now showing" : "Go to slide"}
            ${svgArrowUpRight(12)}
          </span>
        </button>`;
    }).join("");
  }

  function openOverview() {
    renderOverview();
    overviewOpen = true;
    overview.hidden = false;
    overviewBtn.setAttribute("aria-expanded", "true");
    overviewClose.focus();
  }

  function closeOverview({ restoreFocus = true } = {}) {
    overviewOpen = false;
    overview.hidden = true;
    overviewBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) overviewBtn.focus();
  }

  overviewGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-overview-index]");
    if (card) goTo(Number(card.dataset.overviewIndex), { viaOverview: true });
  });

  overviewBtn.addEventListener("click", openOverview);
  overviewClose.addEventListener("click", () => closeOverview());

  overview.addEventListener("pointerdown", (event) => {
    if (event.target === overview) closeOverview();
  });

  /* ------------------------------------------------------------------ *
   * Fullscreen
   * ------------------------------------------------------------------ */

  function syncFullscreen() {
    const active = Boolean(document.fullscreenElement);
    fullscreenBtn.innerHTML = active ? svgFullscreenExit : svgFullscreenEnter;
    fullscreenBtn.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
    fullscreenBtn.title = active ? "Exit fullscreen (F)" : "Fullscreen (F)";
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else if (typeof deck.requestFullscreen === "function") {
      deck.requestFullscreen().catch(() => {});
    }
  }

  fullscreenBtn.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFullscreen);

  /* ------------------------------------------------------------------ *
   * Pointer, touch & keyboard
   * ------------------------------------------------------------------ */

  stage.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.changedTouches[0];
      touchStart = { x: touch.clientX, y: touch.clientY };
    },
    { passive: true },
  );

  stage.addEventListener(
    "touchend",
    (event) => {
      const start = touchStart;
      touchStart = null;
      if (!start) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        goTo(index + (dx < 0 ? 1 : -1));
      }
    },
    { passive: true },
  );

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

    if (overviewOpen) {
      if (event.key === "Escape") {
        closeOverview();
        return;
      }
      if (event.key === "Tab") {
        const focusables = Array.from(overview.querySelectorAll("button:not([disabled])"));
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement;
          const outside = !active || !overview.contains(active);
          if (event.shiftKey ? outside || active === first : outside || active === last) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }
      }
      return;
    }

    switch (event.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
      case "Spacebar":
        event.preventDefault();
        goTo(index + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
        event.preventDefault();
        goTo(index - 1);
        break;
      case "Home":
        event.preventDefault();
        goTo(0);
        break;
      case "End":
        event.preventDefault();
        goTo(total - 1);
        break;
      case "f":
      case "F":
        event.preventDefault();
        toggleFullscreen();
        break;
      case "o":
      case "O":
      case "g":
      case "G":
        event.preventDefault();
        openOverview();
        break;
      default:
        break;
    }
  });

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));
  brandBtn.addEventListener("click", () => goTo(0));

  // Slides only move vertically; never let animation/scroll anchoring nudge them sideways.
  stage.addEventListener(
    "scroll",
    () => {
      if (stage.scrollLeft !== 0) stage.scrollLeft = 0;
    },
    { passive: true },
  );

  window.addEventListener("hashchange", () => {
    const match = window.location.hash.match(/slide=(\d+)/);
    if (!match) return;
    const next = Number(match[1]) - 1;
    if (next >= 0 && next < total && next !== index) {
      direction = next > index ? 1 : -1;
      index = next;
      renderSlide();
      updateChrome();
    }
  });

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */

  renderSlide();
  updateChrome();
  syncHash();
  syncFullscreen();
})();
