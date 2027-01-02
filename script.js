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
    thoughtsKicker: "thoughts / reflexiones",
    thoughtsTitle: "Pensamientos",
    thoughtsDaily: "Daily",
    thoughtsWriting: "Writing",
    thoughtsBooks: "Books",
    thoughtDaily1: "Cubo",
    thoughtDaily2: "Explosión",
    thoughtDaily3: "Buda",
    thoughtDaily4: "Bipedalidad",
    thoughtDaily5: "Oyasumi",
    thoughtWriting1: "Bipedalidad",
    thoughtWriting2: "Oyasumi",
    thoughtBook1: "Meditaciones",
    thoughtBook2: "Sentido",
    thoughtBook3: "Sapiens — Yuval Noah Harari",
    rubikParagraph1: "Hace poco conseguí un cubo de Rubik y estuve jugando con él durante los últimos días.",
    rubikParagraph2: "La última vez que resolví uno por completo probablemente fue en séptimo grado. Recuerdo que durante un par de semanas competía con mis padres para ver quién podía hacerlo más rápido. Mi mejor tiempo estuvo cerca de los cuarenta segundos.",
    rubikParagraph3: "Ahora mis mejores resultados rondan el minuto. Todavía hay mucho por mejorar, pero creo que los pasatiempos que desafían las manos también son beneficiosos para la mente. Mantener las manos ocupadas deja espacio para que las ideas se ordenen y aparezcan con más libertad.",
    rubikParagraph4: "Me gusta pensar en estas pequeñas prácticas como una forma de despejarme. No hace falta que todo tenga un objetivo productivo: a veces basta con encontrar una actividad que permita concentrarse en algo sencillo y dejar que el resto del día se acomode solo.",
    cambrianParagraph1: "A veces pienso en la explosión cámbrica como una imagen de lo que ocurre cuando un sistema encuentra nuevas posibilidades.",
    cambrianParagraph2: "En un período relativamente breve aparecieron formas de vida muy distintas. Me interesa esa combinación de tiempo, azar y condiciones que permite que una idea sencilla termine abriendo caminos inesperados.",
    cambrianParagraph3: "También pasa con los proyectos personales: primero todo parece pequeño y confuso, hasta que aparecen suficientes conexiones para que el conjunto empiece a moverse por sí mismo.",
    buddhaParagraph1: "Últimamente volví a pensar en la importancia de observar antes de reaccionar.",
    buddhaParagraph2: "No siempre podemos elegir lo que sucede, pero sí podemos dedicar unos segundos a entender qué está pasando dentro nuestro.",
    buddhaParagraph3: "Esa pausa breve no resuelve todo, aunque muchas veces alcanza para tomar una decisión un poco más clara.",
    bipedalityParagraph1: "Caminar sobre dos piernas parece una habilidad simple hasta que uno se detiene a pensar en todo lo que coordina.",
    bipedalityParagraph2: "Cada paso es una pequeña corrección de equilibrio. Tal vez muchas tareas difíciles funcionen de la misma forma: avanzar no significa hacerlo perfecto, sino ajustar el movimiento mientras seguimos.",
    bipedalityParagraph3: "Me gusta esa idea porque convierte el progreso en algo menos dramático y más cotidiano.",
    oyasumiParagraph1: "Hay días en los que descansar también se siente como una tarea pendiente.",
    oyasumiParagraph2: "Estoy intentando cerrar el día sin convertir cada minuto en otra oportunidad para producir algo. A veces un “oyasumi” a tiempo es exactamente lo que hace falta.",
    oyasumiParagraph3: "Mañana siempre puede empezar con un poco más de claridad si dejamos que la noche sea solamente noche.",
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
    faqLink: "FAQ",
    contactLink: "Contacto",
    thoughtsLink: "Reflexiones",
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
    thoughtsKicker: "thoughts",
    thoughtsTitle: "Thoughts",
    thoughtsDaily: "Daily",
    thoughtsWriting: "Writing",
    thoughtsBooks: "Books",
    thoughtDaily1: "Cube",
    thoughtDaily2: "Explosion",
    thoughtDaily3: "Buddha",
    thoughtDaily4: "Bipedality",
    thoughtDaily5: "Oyasumi",
    thoughtWriting1: "Bipedality",
    thoughtWriting2: "Oyasumi",
    thoughtBook1: "Meditations",
    thoughtBook2: "Meaning",
    thoughtBook3: "Sapiens — Yuval Noah Harari",
    rubikParagraph1: "I recently got a Rubik's cube and have been playing around with it over the last few days.",
    rubikParagraph2: "The last time I fully solved one was probably in seventh grade. I remember spending a couple of weeks competing with my parents to see who could solve it faster. My best time was around forty seconds.",
    rubikParagraph3: "My best results now are close to a minute. There is still plenty to improve, but I think hobbies that challenge the hands can also be beneficial for the mind. Keeping my hands occupied gives my thoughts room to settle and move more freely.",
    rubikParagraph4: "I like to think of these small practices as a way to clear my head. Not everything needs to have a productive goal: sometimes it is enough to find an activity that lets you focus on something simple and allows the rest of the day to fall into place.",
    cambrianParagraph1: "Sometimes I think of the Cambrian explosion as an image of what happens when a system discovers new possibilities.",
    cambrianParagraph2: "In a relatively brief period, many different forms of life appeared. I am interested in the combination of time, chance, and conditions that lets a simple idea open unexpected paths.",
    cambrianParagraph3: "Personal projects work that way too: everything first seems small and confusing, until enough connections appear for the whole thing to start moving on its own.",
    buddhaParagraph1: "Lately I have been thinking again about the importance of observing before reacting.",
    buddhaParagraph2: "We cannot always choose what happens, but we can take a few seconds to understand what is happening inside us.",
    buddhaParagraph3: "That brief pause does not solve everything, although it is often enough to make a slightly clearer decision.",
    bipedalityParagraph1: "Walking on two legs seems simple until you stop to think about everything it coordinates.",
    bipedalityParagraph2: "Every step is a small correction of balance. Maybe many difficult tasks work the same way: moving forward does not mean doing everything perfectly, but adjusting as we continue.",
    bipedalityParagraph3: "I like that idea because it makes progress feel less dramatic and more ordinary.",
    oyasumiParagraph1: "Some days, resting also feels like another task waiting to be completed.",
    oyasumiParagraph2: "I am trying to end the day without turning every minute into another opportunity to produce something. Sometimes a timely “oyasumi” is exactly what is needed.",
    oyasumiParagraph3: "Tomorrow can always begin with a little more clarity if we let the night be only night.",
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
    thoughtsLink: "Thoughts",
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

  renderThoughtsList();
  configurarThoughtDetail();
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

function renderThoughtsList() {
  const list = document.querySelector(".thoughts-list");
  if (!list || !Array.isArray(window.thoughtsData)) return;

  const language = currentLang === "en" ? "en" : "es";
  list.classList.toggle("is-book-grid", currentThoughtsCategory === "books");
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
  renderThoughtsList();
  const tabs = document.querySelectorAll("[data-thoughts-filter]");
  const items = document.querySelectorAll("[data-thoughts-category]");
  if (!tabs.length || !items.length) return;

  ["bipedality", "oyasumi"].forEach((id) => {
    document.querySelector(`[data-thoughts-category] a[href*="id=${id}"]`)
      ?.closest("[data-thoughts-category]")?.remove();
  });

  const list = document.querySelector(".thoughts-list");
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
    }, transitionDuration;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => filterThoughts(tab.getAttribute("data-thoughts-filter")));
  });
  filterThoughts("daily");
}

async function configurarThoughtDetail() {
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
      event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || link.hasAttribute("download") ||
      (link.target && link.target !== "_self")
    ) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin ||
      (destination.pathname === window.location.pathname && destination.search === window.location.search)) return;

    event.preventDefault();
    navigationPending = true;
    document.documentElement.classList.add("is-page-leaving");
    window.setTimeout(() => window.location.assign(destination.href), 220);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.getAttribute("data-lang")));
  });
  protegerImagenes();
  configurarTransicionPaginas();
  setDailyHeroImage();
  setLanguage(currentLang);
  configurarNavegacionLanding();
  configurarReproductor();
  configurarPensamientos();
});



