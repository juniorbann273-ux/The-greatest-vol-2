
// ---------- Barre latérale ----------
const boutonMenu = document.querySelector(".barre_navigation");
const menu = document.querySelector(".navigation_pre");
const boutonFermer = document.querySelector(".close-menu");
 
function ouvrirMenu(ouvert) {
  menu.classList.toggle("active", ouvert);
  menu.inert = !ouvert; // liens inaccessibles au clavier quand le menu est caché
  boutonMenu.setAttribute("aria-expanded", ouvert);
}
ouvrirMenu(false);
 
boutonMenu.addEventListener("click", () => {
  ouvrirMenu(true);
  boutonFermer.focus();
});
boutonFermer.addEventListener("click", () => ouvrirMenu(false));
 
// on ferme après avoir choisi une section
menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => ouvrirMenu(false));
});
 
// on ferme en cliquant à côté ou avec la touche Échap
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !boutonMenu.contains(e.target)) {
    ouvrirMenu(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") ouvrirMenu(false);
});


// Interactivité de la section 3
const principal = document.querySelector(".s3-principal");
const grandeImage = principal.querySelector("img");
const titre = document.querySelector(".s3-message h3");
const texte = document.querySelector(".s3-message p");

document.querySelectorAll(".s3-ami").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const petiteImage = bouton.querySelector("img");
    const nom = bouton.querySelector("span");

    // on mémorise ce qui est affiché en grand
    const ancien = {
      src: grandeImage.getAttribute("src"),
      titre: titre.textContent,
      texte: texte.textContent,
      lien: principal.getAttribute("href"),
    };

    // le cercle passe en grand
    grandeImage.src = petiteImage.getAttribute("src");
    grandeImage.alt = bouton.dataset.titre;
    titre.textContent = bouton.dataset.titre;
    texte.textContent = bouton.dataset.texte;
    principal.href = bouton.dataset.lien;

    // et l'ancien contenu prend sa place dans le cercle
    petiteImage.src = ancien.src;
    nom.textContent = ancien.titre;
    Object.assign(bouton.dataset, {
      titre: ancien.titre,
      texte: ancien.texte,
      lien: ancien.lien,
    });
  });
});