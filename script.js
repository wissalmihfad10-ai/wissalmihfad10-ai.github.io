const T = {
  fr: { nav_about:"À propos", nav_exp:"Expérience", nav_proj:"Projets", nav_edu:"Formation",
        nav_skills:"Compétences", nav_contact:"Contact", role:"Data Analyst",
        tagline:"Je transforme des données brutes en tableaux de bord clairs pour aider à décider.",
        btn_contact:"Me contacter", btn_proj:"Voir mes projets",
        badge:"Ouvert aux opportunités en CDI", about_text:"Ton texte de présentation.",
        p1:"Dashboard Power BI sur le crédit immobilier.", p2:"Description du projet 2.", p3:"Description du projet 3." },
  en: { nav_about:"About", nav_exp:"Experience", nav_proj:"Projects", nav_edu:"Education",
        nav_skills:"Skills", nav_contact:"Contact", role:"Data Analyst",
        tagline:"I turn raw data into clear dashboards that help the business decide.",
        btn_contact:"Contact Me", btn_proj:"View Projects",
        badge:"Open to permanent roles", about_text:"Your introduction text.",
        p1:"Power BI dashboard on real-estate lending.", p2:"Project 2 description.", p3:"Project 3 description." }
};

let lang = "fr";
const btn = document.getElementById("lang");

btn.addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = T[lang][el.dataset.i18n];
  });
  btn.textContent = lang === "fr" ? "EN" : "FR";
});
