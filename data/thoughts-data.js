window.thoughtsData = [

  //Pensamientos diarios
  { id: "mi-primer-diario", category: "daily", date: "20261209", title: { es: "Primer Diario", en: "First Journal" }, content: { es: ["Hace poco conseguí un cubo de Rubik y estuve jugando con él durante los últimos días.", "La última vez que resolví uno por completo probablemente fue en séptimo grado. Recuerdo que durante un par de semanas competía con mis padres para ver quién podía hacerlo más rápido. Mi mejor tiempo estuvo cerca de los cuarenta segundos.", "Ahora mis mejores resultados rondan el minuto. Todavía hay mucho por mejorar, pero creo que los pasatiempos que desafían las manos también son beneficiosos para la mente. Mantener las manos ocupadas deja espacio para que las ideas se ordenen y aparezcan con más libertad."], en: ["I recently got a Rubik's cube and have been playing around with it over the last few days.", "The last time I fully solved one was probably in seventh grade. I remember spending a couple of weeks competing with my parents to see who could solve it faster. My best time was around forty seconds.", "My best results now are close to a minute. There is still plenty to improve, but I think hobbies that challenge the hands can also be beneficial for the mind. Keeping my hands occupied gives my thoughts room to settle and move more freely."] } },
  { id: "Elvis", category: "daily", date: "20260330", title: { es: "Elvis", en: "Elvis" }, content: { es: ["De todas, If I Can Dream es la que más me pega: no suena a un simple hit, sino a un grito de esperanza en medio del quilombo. Cuando Elvis la canta sobre todo en ese cierre del '68 Comeback Special, todo de blanco y dejándose el alma siento que pone voz a lo que uno quisiera cambiar cuando el mundo parece trabado."], en: ["Out of all of them, If I Can Dream is the one that hits me the hardest: it doesn't sound like just another hit, but like a cry of hope in the middle of the chaos. When Elvis sings it especially in that finale of the '68 Comeback Special, dressed all in white and pouring his soul out I feel like he gives a voice to everything you wish you could change when the world seems stuck."] } },

  // Add books here; the renderer applies the shared cover frame automatically.
  {
    id: "surely-youre-joking-mr-feynman",
    category: "books",
    title: { es: "Surely You're Joking, Mr. Feynman!", en: "Surely You're Joking, Mr. Feynman!" },
    author: { es: "Richard P. Feynman", en: "Richard P. Feynman" },
    cover: "../img/books/_Surely You're Joking, Mr_ Feynman!__ Adventures of a Curious Character.jpg",
    url: "https://www.audible.com/pd/Surely-Youre-Joking-Mr-Feynman-Audiobook/B002V5D7IE"
  },
  {
    id: "discurso-del-metodo",
    category: "books",
    title: { es: "Discurso del método", en: "Discourse on the Method" },
    author: { es: "René Descartes", en: "René Descartes" },
    cover: "../img/books/El discurso del método _ René Descartes.jpg",
    url: "https://www.audible.com/pd/Discurso-del-Metodo-Audiobook/B085F37HCY"
  },
  {
    id: "meditaciones-metafisicas",
    category: "books",
    title: { es: "Meditaciones metafísicas", en: "Meditations on First Philosophy" },
    author: { es: "René Descartes", en: "René Descartes" },
    cover: "../img/books/meditaciones metafisicas descartes Libertador.webp",
    url: "https://www.audible.com/pd/Meditaciones-Metafisicas-Audiobook/B085F37HCY"
  },
  {
    id: "relato-de-un-naufrago",
    category: "books",
    title: { es: "Relato de un náufrago", en: "The Story of a Shipwrecked Sailor" },
    author: { es: "Gabriel García Márquez", en: "Gabriel García Márquez" },
    cover: "../img/books/Libro_ Relato de un Náufrago de Gabriel García Márquez - ElResumen_com.jpg",
    url: "https://www.audible.com.au/pd/Relato-de-un-naufrago-The-Story-of-a-Shipwrecked-Sailor-Audiobook/8439735499"
  },
  {
    id: "el-poder-de-los-habitos",
    category: "books",
    title: { es: "El poder de los hábitos", en: "The Power of Habit" },
    author: { es: "Charles Duhigg", en: "Charles Duhigg" },
    cover: "../img/books/El Poder De Los Hábitos ( Pdfdrive ).jpg",
    url: "https://audible.com/pd/El-poder-de-los-habitos-The-Power-of-Habit-Audiobook/8417664777"
  },
  {
    id: "make-something-wonderful",
    category: "books",
    title: { es: "Make Something Wonderful", en: "Make Something Wonderful" },
    author: { es: "Steve Jobs", en: "Steve Jobs" },
    cover: "../img/books/Make Something Wonderful.jpg",
    url: "https://book.stevejobsarchive.com/"
  },

  // Add heroes here with a localized title and an image from ../img/heros/.
  {
    id: "alain-delon",
    category: "heroes",
    title: { es: "Alain Delon", en: "Alain Delon" },
    image: "../img/heros/Alain Delon.jpg"
  },
  {
    id: "richard-feynman",
    category: "heroes",
    title: { es: "Richard P. Feynman", en: "Richard P. Feynman" },
    image: "../img/heros/Feynman.jpg"
  },
  {
    id: "james-dean",
    category: "heroes",
    title: { es: "James Dean", en: "James Dean" },
    image: "../img/heros/James.jpg"
  },
  {
    id: "jose-de-san-martin",
    category: "heroes",
    title: { es: "José de San Martín", en: "José de San Martín" },
    image: "../img/heros/Libertador.jpg"
  },
  {
    id: "lionel-messi",
    category: "heroes",
    title: { es: "Lionel Messi", en: "Lionel Messi" },
    image: "../img/heros/Messi.jpg"
  },
  {
    id: "manuel-esteve-guerrero",
    category: "heroes",
    title: { es: "Manuel Esteve Guerrero", en: "Manuel Esteve Guerrero" },
    image: "../img/heros/Manuel Esteve Guerrero.jpg"
  }

];

// Puedes cambiar la lista de publicaciones activas editando el archivo data/thoughts-data.js. Para ocultar una publicación, agrega su id a la lista de ids en el siguiente filtro:
window.thoughtsData = window.thoughtsData.filter(({ id }) => !["", ".."].includes(id));
