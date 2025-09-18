const translations = {
  ro: {
    tagline: "🌐 Web Developer | Explorator digital | Creator de experiențe",
    nav: {
      projects: "Proiecte",
      studies: "Studii",
      hobby: "Hobby-uri"
    },
    projectsTitle: "📁 Proiecte",
    project1: { title: "Site de prezentare", desc: "Design responsive, stil minimalist, cod curat." },
    project2: { title: "Aplicație To-Do", desc: "JavaScript interactiv, salvare locală, temă dark." },
    studiesTitle: "🎓 Studii & Competențe",
    hobbyTitle: "🎯 Hobby-uri",
    hobbyDesc: "Șah, design grafic, explorare urbană, muzică electronică.",
    contact: "Contact: leonardo@email.com",
    hobbies: {
      gaming: { title: "Gaming", desc: "Sisteme folosite + videoclipuri" },
      bicicleta: { title: "Bicicletă", desc: "Plimbări și trasee preferate" },
      cyber: { title: "Cyber Security", desc: "Proiecte și cercetare" },
      masina: { title: "Mașina preferată", desc: "Detalii și imagini" },
      sah: { title: "Șah", desc: "Partide și strategii" },
      carti: { title: "Cărți", desc: "Lecturi preferate" },
      constructii: { title: "Construcții & Proiectare", desc: "Proiecte DIY" }
    }
  },
  en: {
    tagline: "🌐 Web Developer | Digital Explorer | Experience Creator",
    nav: {
      projects: "Projects",
      studies: "Studies",
      hobby: "Hobbies"
    },
    projectsTitle: "📁 Projects",
    project1: { title: "Presentation Website", desc: "Responsive design, minimalist style, clean code." },
    project2: { title: "To-Do App", desc: "Interactive JavaScript, local storage, dark theme." },
    studiesTitle: "🎓 Studies & Skills",
    hobbyTitle: "🎯 Hobbies",
    hobbyDesc: "Chess, graphic design, urban exploration, electronic music.",
    contact: "Contact: leonardo@email.com",
    hobbies: {
      gaming: { title: "Gaming", desc: "Systems used + videos" },
      bicicleta: { title: "Bicycle", desc: "Favorite rides and routes" },
      cyber: { title: "Cyber Security", desc: "Projects and research" },
      masina: { title: "Favorite Car", desc: "Details and images" },
      sah: { title: "Chess", desc: "Games and strategies" },
      carti: { title: "Books", desc: "Favorite reads" },
      constructii: { title: "Construction & Design", desc: "DIY projects" }
    }
  }
};

const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

function setLanguage(lang) {
  if (!translations[lang]) lang = "ro";
  localStorage.setItem("siteLang", lang);
  const t = translations[lang];

  setText("tagline-text", t.tagline);
  setText("nav-projects", t.nav?.projects);
  setText("nav-studies", t.nav?.studies);
  setText("nav-hobby", t.nav?.hobby);
  setText("projects-title", t.projectsTitle);
  setText("project1-title", t.project1?.title);
  setText("project1-desc", t.project1?.desc);
  setText("project2-title", t.project2?.title);
  setText("project2-desc", t.project2?.desc);
  setText("studies-title", t.studiesTitle);
  setText("hobby-title", t.hobbyTitle);
  setText("hobby-desc", t.hobbyDesc);
  setText("contact-text", t.contact);

  // hobbies (dynamic IDs: hobby-<key>-title / hobby-<key>-desc)
  const hobbies = t.hobbies || {};
  Object.entries(hobbies).forEach(([key, obj]) => {
    setText(`hobby-${key}-title`, obj.title);
    setText(`hobby-${key}-desc`, obj.desc);
  });
}

// expose for onclick handlers if needed
window.setLanguage = setLanguage;

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("siteLang") || "ro";
  setLanguage(savedLang);
});
/* Duplicate translations object removed */

function setLanguage(lang) {
  localStorage.setItem("siteLang", lang);
  const t = translations[lang];
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Hobby-uri
  setText("hobby-gaming-title", t.hobbies.gaming.title);
  setText("hobby-gaming-desc", t.hobbies.gaming.desc);
  setText("hobby-bicicleta-title", t.hobbies.bicicleta.title);
  setText("hobby-bicicleta-desc", t.hobbies.bicicleta.desc);
  setText("hobby-cyber-title", t.hobbies.cyber.title);
  setText("hobby-cyber-desc", t.hobbies.cyber.desc);
  setText("hobby-masina-title", t.hobbies.masina.title);
  setText("hobby-masina-desc", t.hobbies.masina.desc);
  setText("hobby-sah-title", t.hobbies.sah.title);
  setText("hobby-sah-desc", t.hobbies.sah.desc);
  setText("hobby-carti-title", t.hobbies.carti.title);
  setText("hobby-carti-desc", t.hobbies.carti.desc);
  setText("hobby-constructii-title", t.hobbies.constructii.title);
  setText("hobby-constructii-desc", t.hobbies.constructii.desc);
}

window.onload = () => {
  const savedLang = localStorage.getItem("siteLang") || "ro";
  setLanguage(savedLang);
};
