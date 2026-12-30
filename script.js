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
  //"../img/ChangetheWorld/Spartan.jpg",
  //"../img/ChangeTheWorld/Manuel Esteve Guerrero.jpg", 
  //"../img/ChangeTheWorld/Leonidas.jpg",
  //"../img/ChangeTheWorld/James.jpg",
  //"../img/ChangeTheWorld/Libertador.jpg",
  //"../img/ChangeTheWorld/Messi.jpg",
];

// Lista de canciones: agrega nuevos objetos aquí para incluirlos en la rotación semanal.
const musicPlaylist = [
  { title: "Magic", src: "../Mp3/Magic.mp3" },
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

// Configuración para mostrar la hora en formato argentino.
const opciones = {
  timeZone: "America/Argentina/Buenos_Aires",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
};

const reloj = document.getElementById("reloj");
if (reloj) {
  const hora = new Intl.DateTimeFormat("es-ES", opciones).format(new Date());
  reloj.textContent = `${hora} ${new Date().getHours() >= 12 ? "PM" : "AM"}`;
}

// Textos traducidos para el cambio de idioma.
const translations = {
  es: {
    title: "Eduardo Howard Ezequiel Pavon",
    subtitle: "Hora en Argentina:",
    pageTitleHome: "Howieze - sitio personal",
    pageTitleAbout: "Sobre mí - Howieze",
    pageTitleGear: "Equipo - Howieze",
    pageTitleFaq: "Preguntas - Howieze",
    pageTitleContact: "Contacto - Howieze",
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
    gearEarbud2: "Auricular 2",
    gearKeyboard1: "Teclado 1",
    gearKeyboard2: "Teclado 2",
    gearReader1: "Lector 1",
    gearReader2: "Lector 2",
    gearPhone: "Teléfono",
    gearCameraA: "Cámara A",
    gearLens1: "Lente 1",
    gearLens2: "Lente 2",
    gearLens3: "Lente 3",
    gearPencil1: "Lápiz 1",
    gearPencil2: "Lápiz 2",
    gearPen: "Bolígrafo",
    faqKicker: "faq / preguntas",
    contactKicker: "contact / contacto",
    contactTitle: "Contacto",
    contactImageAlt: "Gif de contacto",
    aboutIntro: "Eduardo Howard Ezequiel Pavon es un ingeniero de software que, a la par de su profesión, dirige sus propias empresas. Actualmente estudia Ingeniería Mecánica y Analista Programador en la Universidad Nacional de La Plata (UNLP).",
    aboutBody: "Fuera del trabajo, le gusta salir a correr, leer y hacer videos para su canal bajo su nombre ",
    aboutChannel: "Howieze",
    aboutContact: "Contáctalo en",
    aboutSocialLabel: "Puedes encontrarme en:",
    aboutYoutube: "YouTube",
    aboutPinterest: "Pinterest",
    aboutLinkedin: "LinkedIn",
    contactEmailLabel: "Contacto",
    contactSocialLabel: "Puedes encontrarme en:",
    contactYoutube: "YouTube",
    contactPinterest: "Pinterest",
    contactLinkedin: "LinkedIn",
    blogPost1: "Primer video a principios de invierno.",
    blogPost2: "Sup, nuevo blog! Acá voy a ir publicando actualizaciones.",
    blogPostTitle1: "Primer semestre",
    blogPostTitle2: "Blog iniciado",
    blogDate1: "16 de marzo de 2026",
    blogDate2: "1 de enero de 2026",
    contactText: "Contáctame",
    faqTitle: "PREGUNTAS FRECUENTES",
    faqText: "Practicar constantemente, yo todavía lo aplico, pero es lo que me ha dado mejores resultados.",
    faqDetails: "Detalles personales",
    faqAge: "edad",
    faqBirthday: "cumpleaños",
    faqOrigin: "¿de dónde eres?",
    faqMajor: "carrera",
    faqWho: "¿quién eres?",
    faqWhy: "¿por qué empezaste en YouTube?",
    faqStudy: "Estudiar",
    faqStudyAnswer: "Cómo mejorar mis estudios",
    faqThanks: "¡gracias!",
    faqGearQuestion: "¿qué equipo es ese?",
    gearTitle: "EQUIPO",
    gearDeskSetupTitle: "Configuración de escritorio",
    gearDeskSetupItem1: "Laptop Lenovo x1 Carbon",
    gearDeskSetupItem2: "Soporte para monitor",
    gearDeskSetupItem3: "Teclado mecánico",
    gearContentCreationTitle: "Creación de contenido",
    gearContentCreationItem1: "Auriculares inalámbricos",
    gearContentCreationItem2: "Micrófono",
    gearContentCreationItem3: "Cámara web",
    gearComputersTitle: "Computadoras",
    gearComputersItem1: "Laptop Lenovo x1 Carbon",
    gearComputersItem2: "SSD externo",
    gearEdcTitle: "EDC",
    gearEdcItem1: "Samsung Galaxy A14",
    gearEdcItem2: "Organizador de llaves",
    gearLastUpdated: "Última actualización: 2026-08-02",
    footer: "© Howieze 2026",
    navHome: "Inicio",
    navAbout: "Nosotros",
    navBlog: "Blog",
    navProjects: "Proyectos",
    navFaq: "Preguntas",
    navContact: "Contacto",
    homeLink: "Inicio",
    aboutLink: "Acerca de",
    blogLink: "Blog",
    gearLink: "Equipo",
    faqLink: "Preguntas",
    contactLink: "Contacto",
    madeBy: "Hecho por",
    gearDeskSetupTitle: "Configuración de escritorio",
    gearContentCreationTitle: "Creación de contenido",
    gearComputersTitle: "Computadoras",
    gearEdcTitle: "EDC",
    gearDeskSetupList: ["Laptop Lenovo ThinkPad", "Soporte para monitor", "Teclado mecánico"],
    gearContentCreationList: ["Auriculares inalámbricos", "Micrófono", "Cámara web"],
    gearComputersList: ["Laptop Lenovo ThinkPad", "SSD externo"],
    gearEdcList: ["Samsung Galaxy A14", "Organizador de llaves"],
    gearLastUpdated: "Última actualización: 2026-08-02",
    faqAgeLabel: "edad:",
    faqBirthdayLabel: "cumpleaños",
    faqOriginLabel: "¿de dónde eres?",
    faqMajorLabel: "carrera:",
    faqWhoLabel: "¿quién eres?",
    faqWhyLabel: "¿por qué empezaste en YouTube?",
    faqStudyLabel: "estudiar:",
    faqStudyAnswerLabel: "¿cómo estudio mejor?",
    faqText: "Practicar constantemente, yo todavía lo aplico, pero es lo que me ha dado mejores resultados.",
    faqThanks: "¡gracias!",
  },
  en: {
    title: "Eduardo Howard Ezequiel Pavon",
    subtitle: "Time in Argentina:",
    pageTitleHome: "Howieze - personal site",
    pageTitleAbout: "About - Howieze",
    pageTitleGear: "Gear - Howieze",
    pageTitleFaq: "Questions - Howieze",
    pageTitleContact: "Contact - Howieze",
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
    gearEarbud2: "Earbud 2",
    gearKeyboard1: "Keyboard 1",
    gearKeyboard2: "Keyboard 2",
    gearReader1: "Reader 1",
    gearReader2: "Reader 2",
    gearPhone: "Phone",
    gearCameraA: "Camera A",
    gearLens1: "Lens 1",
    gearLens2: "Lens 2",
    gearLens3: "Lens 3",
    gearPencil1: "Pencil 1",
    gearPencil2: "Pencil 2",
    gearPen: "Pen",
    faqKicker: "faq / questions",
    contactKicker: "contact",
    contactTitle: "Contact",
    contactImageAlt: "Contact gif",
    aboutIntro: "Eduardo Howard Ezequiel Pavon is a software engineer who, alongside his profession, runs his own companies. He is currently studying Mechanical Engineering and University Programming at the National University of La Plata (UNLP).",
    aboutBody: "Outside of work, he enjoys running, reading, and making videos for his channel under the name ",
    aboutChannel: "Howieze",
    aboutContact: "Contact him at",
    aboutSocialLabel: "You can find me on",
    aboutYoutube: "YouTube",
    aboutPinterest: "Pinterest",
    aboutLinkedin: "LinkedIn",
    contactEmailLabel: "Contact",
    contactSocialLabel: "You can find me on:",
    contactYoutube: "YouTube",
    contactPinterest: "Pinterest",
    contactLinkedin: "LinkedIn",
    blogTitle: "BLOG",
    blogPost1: "First video at the beginning of winter.",
    blogPost2: "Sup, new blog! I will post updates here.",
    blogPostTitle1: "First semester",
    blogPostTitle2: "Blog started",
    blogDate1: "March 16, 2026",
    blogDate2: "January 1, 2026",
    contactText: "Contact me by email",
    faqTitle: "FREQUENTLY ASKED QUESTIONS",
    faqText: "Practice constantly, I still apply it, and it is what has given me the best results.",
    faqDetails: "Personal details",
    faqAge: "age",
    faqBirthday: "birthday",
    faqOrigin: "where are you from?",
    faqMajor: "major",
    faqWho: "who are you?",
    faqWhy: "why did you start on YouTube?",
    faqStudy: "Studying",
    faqStudyAnswer: "How to improve my studies",
    faqThanks: "thank you!",
    faqGearQuestion: "what gear is that?",
    gearTitle: "GEAR",
    gearDeskSetupTitle: "Desk setup",
    gearDeskSetupItem1: "Lenovo ThinkPad laptop",
    gearDeskSetupItem2: "Monitor stand",
    gearDeskSetupItem3: "Mechanical keyboard",
    gearContentCreationTitle: "Content creation",
    gearContentCreationItem1: "Wireless headphones",
    gearContentCreationItem2: "Microphone",
    gearContentCreationItem3: "Webcam",
    gearComputersTitle: "Computers",
    gearComputersItem1: "Lenovo ThinkPad laptop",
    gearComputersItem2: "External SSD",
    gearEdcTitle: "EDC",
    gearEdcItem1: "Samsung Galaxy A14",
    gearEdcItem2: "Key organizer",
    gearLastUpdated: "Last updated: 2026-08-02",
    footer: "© Howieze 2026",
    navHome: "Home",
    navAbout: "About",
    navBlog: "Blog",
    navProjects: "Projects",
    navFaq: "FAQ",
    navContact: "Contact",
    homeLink: "Home",
    aboutLink: "About",
    blogLink: "Blog",
    gearLink: "Gear",
    faqLink: "FAQ",
    contactLink: "Contact",
    madeBy: "made by",
    gearDeskSetupTitle: "Desk setup",
    gearContentCreationTitle: "Content creation",
    gearComputersTitle: "Computers",
    gearEdcTitle: "EDC",
    gearDeskSetupList: ["Lenovo ThinkPad laptop", "Monitor stand", "Mechanical keyboard"],
    gearContentCreationList: ["Wireless headphones", "Microphone", "Webcam"],
    gearComputersList: ["Lenovo ThinkPad laptop", "External SSD"],
    gearEdcList: ["Samsung Galaxy A14", "Key organizer"],
    gearLastUpdated: "Last updated: 2026-08-02",
    faqAgeLabel: "age:",
    faqBirthdayLabel: "birthday",
    faqOriginLabel: "where are you from?",
    faqMajorLabel: "major:",
    faqWhoLabel: "who are you?",
    faqWhyLabel: "why did you start on YouTube?",
    faqStudyLabel: "studying:",
    faqStudyAnswerLabel: "how do I study better?",
    faqText: "Practice constantly; I still apply it, and it is what has given me the best results.",
    faqThanks: "thank you!"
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

  document.querySelectorAll("[data-i18n-list]").forEach((list) => {
    const key = list.getAttribute("data-i18n-list");
    if (data[key]) {
      list.innerHTML = data[key].map((item) => `<li>${item}</li>`).join("");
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
}

// Alterna entre español e inglés al hacer click en el botón.
function toggleLanguage() {
  const next = currentLang === "es" ? "en" : "es";
  setLanguage(next);
}

// Mantiene marcada en el menu la seccion visible de la landing.
function configurarNavegacionLanding() {
  const sections = [...document.querySelectorAll(".landing-section[id]")];
  const links = [...document.querySelectorAll('.side-nav a[href^="#"]')];
  if (!sections.length || !links.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    links.forEach((link) => {
      link.classList.toggle("selected", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0.1, 0.4, 0.75] });

  sections.forEach((section) => observer.observe(section));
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
  player.setAttribute("aria-label", `Reproductor de música: ${weeklyTrack.title}`);

  playButton.addEventListener("click", () => {
    if (audio.paused) {
      const playback = audio.play();
      playButton.textContent = "■";
      playButton.setAttribute("aria-label", "Detener música");
      playback?.catch(() => {
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "Reproducir música");
      });
    } else {
      audio.pause();
      audio.currentTime = 0;
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", "Reproducir música");
    }
  });

  volumeButton.addEventListener("click", () => {
    const isOpen = player.classList.toggle("volume-open");
    volumeControl.setAttribute("aria-hidden", String(!isOpen));
    volumeControl.tabIndex = isOpen ? 0 : -1;
    volumeButton.setAttribute("aria-expanded", String(isOpen));
    if (audio.muted) audio.muted = false;
    volumeButton.textContent = audio.muted ? "🔇" : "🔊";
    volumeButton.setAttribute("aria-label", isOpen ? "Cerrar control de volumen" : "Abrir control de volumen");
  });

  volumeControl.addEventListener("input", () => {
    audio.volume = Number(volumeControl.value);
    audio.muted = audio.volume === 0;
    volumeButton.textContent = audio.muted ? "🔇" : "🔊";
  });
}

// Evita que las imágenes se puedan guardar o arrastrar con facilidad.
function protegerImagenes() {
  document.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
    img.style.userSelect = "none";
    img.style.pointerEvents = "auto";

    img.addEventListener("contextmenu", (event) => {
      event.preventDefault();
    });

    img.addEventListener("dragstart", (event) => {
      event.preventDefault();
    });

    img.addEventListener("mousedown", (event) => {
      if (event.button === 2) {
        event.preventDefault();
      }
    });

    img.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });

  document.addEventListener("keydown", (event) => {
    const isSaveShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s";
    const isPrintShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "p";
    const isInspectShortcut = event.key === "F12";

    if (isSaveShortcut || isPrintShortcut || isInspectShortcut) {
      event.preventDefault();
    }
  });

  document.addEventListener("wheel", (event) => {
    if (event.ctrlKey) {
      event.preventDefault();
    }
  }, { passive: false });
}

// Se ejecuta cuando la página ya está lista para modificar el DOM.
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.getAttribute("data-lang")));
  });
  protegerImagenes();
  setDailyHeroImage();
  setLanguage(currentLang);
  configurarNavegacionLanding();
  configurarReproductor();
});



