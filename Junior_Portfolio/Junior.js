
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

//            Effect de transition

// [sélecteur, animation]
const effets = [
  [".section_1 .grand-titre, .section_1 .accroche", "impact"],
  [".section_2 .bio > *", "gauche"],
  [".section_2 .portrait", "droite"],
  [".section_3 > *", "bulle"],
  [".galerie h2, .planche figure", "encre"],
  [".section_4 h2, .section_4 > p, .cases li", "tampon"],
  [".pied > *", "monte"],
];

const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!sansAnimation) {
  const observateur = new IntersectionObserver((entrees) => {
  let rang = 0;
  entrees.forEach((entree) => {
    const el = entree.target;

    // complètement sorti de l'écran : on le prépare pour son retour
    if (!entree.isIntersecting) {
      el.classList.remove(el.dataset.effet, "leger");
      el.classList.add("cache");
      return;
    }

    if (!el.classList.contains("cache") || entree.intersectionRatio < 0.15) return;

    // haut de l'élément au-dessus de l'écran : on remonte
    const monte = entree.boundingClientRect.top < 0;
    el.style.animationDelay = monte ? "0s" : `${rang++ * 0.12}s`;
    el.classList.remove("cache");
    el.classList.add(monte ? "leger" : el.dataset.effet);
  });
}, { threshold: [0, 0.15] });

  effets.forEach(([selecteur, effet]) => {
    document.querySelectorAll(selecteur).forEach((el) => {
      el.dataset.effet = effet;
      el.classList.add("cache");
      observateur.observe(el);
    });
  });
}