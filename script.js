// Actualiza el reloj de la portada con la hora actual.
function actualizarHora() {
  const reloj = document.getElementById("reloj");
  if (!reloj) return;

  const ahora = new Date();
  const horas24 = ahora.getHours();
  const horas = ((horas24 + 11) % 12 + 1).toString().padStart(2, "0");
  const minutos = ahora.getMinutes().toString().padStart(2, "0");
  const segundos = ahora.getSeconds().toString().padStart(2, "0");
  const ampm = horas24 >= 12 ? "PM" : "AM";

  reloj.textContent = `${horas}:${minutos}:${segundos} ${ampm}`;
}

setInterval(actualizarHora, 1000);
window.onload = actualizarHora;

// Lista de imágenes que pueden usarse como hero diario.
const heroImageSources = [
  "../img/home by Peter Aldington.jpg",
];

// Lista de canciones: agrega nuevos objetos aquí para incluirlos en la rotación semanal.
const musicPlaylist = [
  { title: "Magic", src: "../Mp3/Magic.mp3" },
  { title: "zelda", src: "../Mp3/zelda.mp3" },
  { title: "If I Can Dream", src: "../Mp3/If I Can Dream.mp3" },
];

function getWeeklyMusicIndex(date = new Date()) {
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const daysSinceYearStart = Math.floor((date - firstDay) / 86400000);
  const weekNumber = Math.floor((daysSinceYearStart + firstDay.getDay()) / 7);
  return weekNumber % musicPlaylist.length;
}

// Precarga las imágenes para que el cambio sea más fluido.
function preloadHeroImages(sources) {
  return sources.map((src) => {
    const image = new Image();
    image.src = src;
    return image;
  });
}

// Elige una imagen distinta según el día, así cambia de forma automática.
function getDailyHeroImageSource() {
  if (!heroImageSources.length) return null;

  const today = new Date();
  const dayIndex = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  return heroImageSources[dayIndex % heroImageSources.length];
}

// Cambia la imagen visible en la página según la selección del día.
function setDailyHeroImage() {
  const heroImage = document.querySelector(".hero-image");
  if (!heroImage) return;

  const selectedSrc = getDailyHeroImageSource();
  if (!selectedSrc) return;

  heroImage.src = selectedSrc;
}

preloadHeroImages(heroImageSources);

// Textos traducidos para el cambio de idioma.
const translations = {
  es: {
    pageTitleHome: "Howieze - sitio personal",
    pageTitleAbout: "Sobre mí - Howieze",
    pageTitleGear: "Equipo - Howieze",
    pageTitleFaq: "Preguntas - Howieze",
    pageTitleContact: "Contacto - Howieze",
    pageTitleThoughts: "Pensamientos - Howieze",
    homeKicker: "home / inicio",
    homeRights: "Los derechos de esta imagen pertenecen a ",
    peterName: "Peter Aldington",
    homeImageAlt: "Imagen destacada del sitio",
    localTime: "Hora local · Buenos Aires",
    aboutKicker: "about / sobre mí",
    aboutTitle: "Sobre mí",
    aboutImageAlt: "Eduardo Howard",
    gearKicker: "gear / equipo",
    gearPageTitle: "Equipo",
    gearElectronics: "Electrónica",
    gearCamera: "Cámara",
    gearStationery: "Papelería",
    gearLaptop1: "Portátil 1",
    gearLaptop2: "Portátil 2",
    gearEarbud1: "Auricular 1",
    gearCameraA: "Cámara A",
    gearLens1: "Lente 1",
    gearPencil1: "Lápiz 1",
    gearPencil2: "Lápiz 2",
    gearPen: "Bolígrafo",
    faqKicker: "faq / preguntas",
    faqTitle: "PREGUNTAS FRECUENTES",
    contactKicker: "contact / contacto",
    contactTitle: "Contacto",
    thoughtsKicker: "thoughts / reflexiones",
    thoughtsTitle: "Reflexiones",
    thoughtsDaily: "Diario",
    thoughtsBooks: "Libros",
    thoughtsHeroes: "Héroes",
    aboutIntro: "Eduardo Howard Ezequiel Pavon es un ingeniero de software que, a la par de su profesión, dirige sus propias empresas. Actualmente estudia Ingeniería Mecánica y Analista Programador en la Universidad Nacional de La Plata (UNLP).",
    aboutBody: "Fuera del trabajo, le gusta salir a correr, leer y hacer videos para su canal bajo su nombre ",
    aboutChannel: "Howieze",
    contactSocialLabel: "Puedes encontrarme en:",
    contactYoutube: "YouTube",
    contactPinterest: "Pinterest",
    contactLinkedin: "LinkedIn",
    skipToContent: "Saltar al contenido",
    mainNavLabel: "Navegación principal",
    thoughtsCategoriesLabel: "Categorías",
    musicPlayerLabel: "Reproductor de música",
    playMusic: "Reproducir música",
    stopMusic: "Detener música",
    openVolume: "Abrir control de volumen",
    closeVolume: "Cerrar control de volumen",
    homeLink: "Inicio",
    aboutLink: "Acerca de",
    gearLink: "Equipo",
    faqLink: "FAQ",
    contactLink: "Contacto",
    thoughtsLink: "Reflexiones",
    faqAgeLabel: "edad:",
    faqBirthdayLabel: "cumpleaños",
    faqOriginLabel: "¿de dónde eres?",
    faqMajorLabel: "carrera:",
    faqWhoLabel: "¿quién eres?",
  },
  en: {
    pageTitleHome: "Howieze - personal site",
    pageTitleAbout: "About - Howieze",
    pageTitleGear: "Gear - Howieze",
    pageTitleFaq: "Questions - Howieze",
    pageTitleContact: "Contact - Howieze",
    pageTitleThoughts: "Thoughts - Howieze",
    homeKicker: "home",
    homeRights: "The rights to this image belong to ",
    peterName: "Peter Aldington",
    homeImageAlt: "Featured image of the site",
    localTime: "Local time · Buenos Aires",
    aboutKicker: "about",
    aboutTitle: "About me",
    aboutImageAlt: "Eduardo Howard",
    gearKicker: "gear",
    gearPageTitle: "Gear",
    gearElectronics: "Electronics",
    gearCamera: "Camera",
    gearStationery: "Stationery",
    gearLaptop1: "Laptop 1",
    gearLaptop2: "Laptop 2",
    gearEarbud1: "Earbud 1",
    gearCameraA: "Camera A",
    gearLens1: "Lens 1",
    gearPencil1: "Pencil 1",
    gearPencil2: "Pencil 2",
    gearPen: "Pen",
    faqKicker: "faq / questions",
    faqTitle: "FREQUENTLY ASKED QUESTIONS",
    contactKicker: "contact",
    contactTitle: "Contact",
    thoughtsKicker: "thoughts",
    thoughtsTitle: "Thoughts",
    thoughtsDaily: "Daily",
    thoughtsBooks: "Books",
    thoughtsHeroes: "Heroes",
    aboutIntro: "Eduardo Howard Ezequiel Pavon is a software engineer who, alongside his profession, runs his own companies. He is currently studying Mechanical Engineering and University Programming at the National University of La Plata (UNLP).",
    aboutBody: "Outside of work, he enjoys running, reading, and making videos for his channel under the name ",
    aboutChannel: "Howieze",
    contactSocialLabel: "You can find me on:",
    contactYoutube: "YouTube",
    contactPinterest: "Pinterest",
    contactLinkedin: "LinkedIn",
    skipToContent: "Skip to content",
    mainNavLabel: "Main navigation",
    thoughtsCategoriesLabel: "Categories",
    musicPlayerLabel: "Music player",
    playMusic: "Play music",
    stopMusic: "Stop music",
    openVolume: "Open volume control",
    closeVolume: "Close volume control",
    homeLink: "Home",
    aboutLink: "About",
    gearLink: "Gear",
    faqLink: "FAQ",
    contactLink: "Contact",
    thoughtsLink: "Thoughts",
    faqAgeLabel: "age:",
    faqBirthdayLabel: "birthday",
    faqOriginLabel: "where are you from?",
    faqMajorLabel: "major:",
    faqWhoLabel: "who are you?",
  }
};

function detectPreferredLanguage() {
  try {
    return localStorage.getItem("howieze-language") || "es";
  } catch {
    return "es";
  }
}

let currentLang = detectPreferredLanguage();
let currentThoughtsCategory = "daily";

// Aplica los textos correspondientes según el idioma activo.
function setLanguage(lang) {
  currentLang = lang;
  const data = translations[lang];

  try {
    localStorage.setItem("howieze-language", lang);
  } catch {
    // El sitio sigue funcionando aunque el navegador bloquee el almacenamiento local.
  }

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data[key]) {
      el.textContent = data[key];
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const key = element.getAttribute("data-i18n-title");
    if (data[key]) element.textContent = data[key];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.getAttribute("data-i18n-alt");
    if (data[key]) element.alt = data[key];
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    const isActive = button.getAttribute("data-lang") === lang;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  document.querySelectorAll(".side-nav nav").forEach((nav) => {
    nav.setAttribute("aria-label", data.mainNavLabel);
  });
  document.querySelectorAll(".thoughts-tabs").forEach((tabs) => {
    tabs.setAttribute("aria-label", data.thoughtsCategoriesLabel);
  });
  document.querySelectorAll(".music-player").forEach((player) => {
    player.setAttribute("aria-label", data.musicPlayerLabel);
    const playButton = player.querySelector(".music-play");
    const volumeButton = player.querySelector(".music-volume");
    const audio = player.querySelector("audio");
    if (playButton) playButton.setAttribute("aria-label", audio && !audio.paused ? data.stopMusic : data.playMusic);
    if (volumeButton) volumeButton.setAttribute("aria-label", player.classList.contains("volume-open") ? data.closeVolume : data.openVolume);
  });

  renderThoughtsList();
  configurarThoughtDetail();
}

function renderThoughtsList() {
  const list = document.querySelector(".thoughts-list");
  if (!list || !Array.isArray(window.thoughtsData)) return;

  const language = currentLang === "en" ? "en" : "es";
  list.classList.toggle("is-card-grid", currentThoughtsCategory === "books" || currentThoughtsCategory === "heroes");
  list.replaceChildren(...window.thoughtsData.map((thought) => {
    const article = document.createElement("article");
    article.className = "thought-item";
    article.setAttribute("data-thoughts-category", thought.category);
    article.classList.toggle("is-hidden", thought.category !== currentThoughtsCategory);

    if (thought.category === "books") {
      article.classList.add("book-item");

      const titleText = thought.title[language] || thought.title.es;
      const authorText = thought.author[language] || thought.author.es;
      const link = document.createElement("a");
      link.className = "book-card";
      link.href = thought.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${titleText} — ${authorText}`);

      const coverFrame = document.createElement("div");
      coverFrame.className = "book-cover-frame";

      const cover = document.createElement("img");
      cover.className = "book-cover";
      if (thought.id === "surely-youre-joking-mr-feynman") {
        cover.classList.add("book-cover--reference");
      }
      cover.src = thought.cover;
      cover.alt = `Portada de ${titleText}`;
      cover.loading = "lazy";
      cover.decoding = "async";
      coverFrame.append(cover);

      const title = document.createElement("span");
      title.className = "book-title";
      title.textContent = titleText;

      const author = document.createElement("span");
      author.className = "book-author";
      author.textContent = authorText;

      link.append(coverFrame, title, author);
      article.append(link);
      return article;
    }

    if (thought.category === "heroes") {
      article.classList.add("hero-item");

      const titleText = thought.title[language] || thought.title.es;
      const frame = document.createElement("div");
      frame.className = "hero-portrait-frame";

      const portrait = document.createElement("img");
      portrait.className = "hero-portrait";
      portrait.src = thought.image;
      portrait.alt = `${language === "en" ? "Portrait of" : "Retrato de"} ${titleText}`;
      portrait.loading = "lazy";
      portrait.decoding = "async";
      frame.append(portrait);

      const name = document.createElement("span");
      name.className = "hero-name";
      name.textContent = titleText;

      article.append(frame, name);
      return article;
    }

    const date = document.createElement("time");
    date.dateTime = thought.date;
    date.textContent = thought.date.replaceAll("-", "");

    const title = document.createElement("a");
    title.textContent = thought.title[language] || thought.title.es;
    title.href = `thought.html?id=${encodeURIComponent(thought.id)}`;

    article.append(date, title);
    return article;
  }));
}

function configurarPensamientos() {
  const tabs = document.querySelectorAll("[data-thoughts-filter]");
  const items = document.querySelectorAll("[data-thoughts-category]");
  if (!tabs.length || !items.length) return;

  const list = document.querySelector(".thoughts-list");
  if (list && !list.id) list.id = "thoughts-list";
  tabs.forEach((tab) => tab.setAttribute("aria-controls", list?.id || "thoughts-list"));

  const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 110 : 180;
  let filterTimeout = 0;
  const applyCategory = (category) => {
    currentThoughtsCategory = category;
    renderThoughtsList();
    tabs.forEach((tab) => {
      const isActive = tab.getAttribute("data-thoughts-filter") === category;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll("[data-thoughts-category]").forEach((item) => {
      item.classList.toggle("is-hidden", item.getAttribute("data-thoughts-category") !== category);
    });
  };

  const filterThoughts = (category) => {
    if (filterTimeout) {
      window.clearTimeout(filterTimeout);
      filterTimeout = 0;
    }

    if (!list || category === currentThoughtsCategory) {
      applyCategory(category);
      list?.classList.remove("is-transitioning");
      return;
    }

    list.classList.add("is-transitioning");
    filterTimeout = window.setTimeout(() => {
      applyCategory(category);
      list.classList.remove("is-transitioning");
      filterTimeout = 0;
    }, transitionDuration);
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => filterThoughts(tab.getAttribute("data-thoughts-filter")));
    tab.addEventListener("keydown", (event) => {
      const tabList = [...tabs];
      const currentIndex = tabList.indexOf(tab);
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % tabList.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + tabList.length) % tabList.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabList.length - 1;
      if (nextIndex === currentIndex) return;

      event.preventDefault();
      tabList[nextIndex].focus();
      filterThoughts(tabList[nextIndex].getAttribute("data-thoughts-filter"));
    });
  });
  filterThoughts("daily");
}

function configurarThoughtDetail() {
  const title = document.getElementById("thought-title");
  const date = document.getElementById("thought-date");
  const content = document.getElementById("thought-content");
  if (!title || !date || !content) return;

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    title.textContent = "Pensamiento no encontrado";
    return;
  }

  try {
    const thoughts = window.thoughtsData || [];
    const thought = thoughts.find((item) => item.id === id);
    if (!thought) throw new Error("Publicación no encontrada");

    const language = currentLang === "en" ? "en" : "es";
    title.textContent = thought.title[language] || thought.title.es;
    document.title = `${title.textContent} - Howieze`;
    date.textContent = thought.date;
    date.dateTime = thought.date;
    content.replaceChildren(...(thought.content[language] || thought.content.es).map((paragraph) => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      return element;
    }));
  } catch (error) {
    title.textContent = "No se pudo cargar la publicación";
    content.replaceChildren();
    console.error(error);
  }
}

// Reproductor mínimo: reproducir/detener y activar/silenciar volumen.
function configurarReproductor() {
  const player = document.querySelector(".music-player");
  const audio = document.getElementById("site-audio");
  const source = audio?.querySelector("source");
  const playButton = player?.querySelector(".music-play");
  const volumeButton = player?.querySelector(".music-volume");
  const volumeControl = player?.querySelector(".music-volume-control");
  if (!player || !audio || !source || !playButton || !volumeButton || !volumeControl || !musicPlaylist.length) return;

  const weeklyTrack = musicPlaylist[getWeeklyMusicIndex()];
  source.src = weeklyTrack.src;
  source.type = "audio/mpeg";
  audio.load();
  audio.volume = Number(volumeControl.value) || 0.35;
  if (!volumeControl.id) volumeControl.id = "music-volume-control";
  player.setAttribute("role", "group");
  player.setAttribute("aria-label", `${translations[currentLang].musicPlayerLabel}: ${weeklyTrack.title}`);
  volumeControl.hidden = true;
  volumeControl.tabIndex = -1;
  volumeButton.setAttribute("aria-expanded", "false");
  volumeButton.setAttribute("aria-controls", volumeControl.id);
  volumeButton.setAttribute("aria-label", translations[currentLang].openVolume);

  playButton.addEventListener("click", () => {
    if (audio.paused) {
      const playback = audio.play();
      playButton.textContent = "■";
      playButton.setAttribute("aria-label", translations[currentLang].stopMusic);
      playback?.catch(() => {
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", translations[currentLang].playMusic);
      });
    } else {
      audio.pause();
      audio.currentTime = 0;
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", translations[currentLang].playMusic);
    }
  });

  volumeButton.addEventListener("click", () => {
    const isOpen = player.classList.toggle("volume-open");
    volumeControl.hidden = !isOpen;
    volumeControl.tabIndex = isOpen ? 0 : -1;
    volumeButton.setAttribute("aria-expanded", String(isOpen));
    volumeButton.setAttribute("aria-label", isOpen ? translations[currentLang].closeVolume : translations[currentLang].openVolume);
    if (isOpen) volumeControl.focus();
  });

  volumeControl.addEventListener("input", () => {
    audio.volume = Number(volumeControl.value);
    audio.muted = audio.volume === 0;
    volumeButton.textContent = audio.muted ? "🔇" : "🔊";
  });

  player.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !player.classList.contains("volume-open")) return;
    player.classList.remove("volume-open");
    volumeControl.hidden = true;
    volumeControl.tabIndex = -1;
    volumeButton.setAttribute("aria-expanded", "false");
    volumeButton.setAttribute("aria-label", translations[currentLang].openVolume);
    volumeButton.focus();
  });
}

// Mantiene las imágenes estáticas sin bloquear zoom, impresión o atajos del navegador.
function configurarAccesibilidad() {
  document.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
  });

  const main = document.querySelector("main");
  if (main && !main.id) main.id = "main-content";
  if (main) main.tabIndex = -1;

  const skipLink = document.createElement("a");
  skipLink.className = "skip-link";
  skipLink.href = `#${main?.id || "main-content"}`;
  skipLink.setAttribute("data-i18n", "skipToContent");
  skipLink.textContent = translations[currentLang]?.skipToContent || translations.es.skipToContent;
  document.body.prepend(skipLink);

  document.querySelectorAll(".side-nav a.selected").forEach((link) => {
    link.setAttribute("aria-current", "page");
  });

  document.querySelectorAll(".language-switcher").forEach((switcher) => {
    switcher.setAttribute("role", "group");
  });
}

function configurarTransicionPaginas() {
  const nav = document.querySelector(".side-nav nav");
  if (!nav) return;

  let navigationPending = false;
  nav.addEventListener("click", (event) => {
    const clickedElement = event.target instanceof Element ? event.target : null;
    const link = clickedElement?.closest("a[href]");
    if (!link || !nav.contains(link)) return;

    if (navigationPending) {
      event.preventDefault();
      return;
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.hasAttribute("download") ||
      (link.target && link.target !== "_self")
    ) return;

    const destination = new URL(link.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      (destination.pathname === window.location.pathname && destination.search === window.location.search)
    ) return;

    event.preventDefault();
    navigationPending = true;
    document.documentElement.classList.add("is-page-leaving");
    window.setTimeout(() => window.location.assign(destination.href), 220);
  });
}

// Se ejecuta cuando la página ya está lista para modificar el DOM.
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.getAttribute("data-lang")));
  });
  configurarAccesibilidad();
  configurarTransicionPaginas();
  setDailyHeroImage();
  setLanguage(currentLang);
  configurarReproductor();
  configurarPensamientos();
});



