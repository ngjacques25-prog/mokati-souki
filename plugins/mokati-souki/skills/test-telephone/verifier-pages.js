// À exécuter dans la page de l'application (outil JavaScript du navigateur intégré).
// Parcourt toutes les pages, à 100 % puis 200 %, et liste ce qui dépasse de l'écran.
const PAGES = ["#/", "#/fondateurs", "#/liste-attente", "#/inscriptions", "#/mentions-legales", "#/confidentialite", "#/cgu", "#/page-inconnue"];
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const resultats = [];
for (const taille of ["100%", "200%"]) {
  document.documentElement.style.fontSize = taille === "200%" ? "200%" : "";
  for (const page of PAGES) {
    location.hash = page;
    await attendre(700);
    const largeur = document.documentElement.clientWidth;
    const depasse = [...document.querySelectorAll("body *")]
      .filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > largeur + 1 && !e.closest(".hp"); })
      .map((e) => e.tagName.toLowerCase() + (e.className ? "." + String(e.className).split(" ")[0] : ""));
    const aCompleter = (document.body.innerText.match(/\[à compléter[^\]]*\]/gi) || []).length;
    // Le texte doit vraiment grossir : 32 px à 200 % (sinon une taille est fixée en px dans style.css).
    const texte = getComputedStyle(document.body).fontSize;
    resultats.push({ taille, page, largeur, texte, defilementHorizontal: document.documentElement.scrollWidth > largeur, depasse: depasse.slice(0, 5), aCompleter });
  }
}
document.documentElement.style.fontSize = "";
location.hash = "#/";
resultats;
