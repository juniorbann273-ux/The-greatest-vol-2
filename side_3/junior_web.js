

//navigation principale
const nav = document.querySelector('.navigation-principal');
const bulle = nav.querySelector('.bulle');

// Place la goutte de verre sur le lien survolé ou sélectionné au clavier
function deplacer(lien) {
    const lienRect = lien.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();

    bulle.style.width = lienRect.width + 'px';
    bulle.style.height = lienRect.height + 'px';

    const x = lienRect.left - navRect.left;
    const y = lienRect.top - navRect.top;

    bulle.style.transform = `translate(${x}px, ${y}px)`;
    bulle.style.opacity = '1';
}
const cacher = () => { bulle.style.opacity = '0'; };

nav.querySelectorAll('a').forEach(lien => {
  lien.addEventListener('mouseenter', () => deplacer(lien));
  lien.addEventListener('focus', () => deplacer(lien));
});
nav.addEventListener('mouseleave', cacher);
nav.addEventListener('focusout', cacher);

// Reflet lumineux qui suit le curseur
nav.addEventListener('mousemove', e => {
  const zone = nav.getBoundingClientRect();
  nav.style.setProperty('--x', `${e.clientX - zone.left}px`);
  nav.style.setProperty('--y', `${e.clientY - zone.top}px`);
});


// SECTION UN
const cartes = [...document.querySelectorAll('.carte')];
const points = document.querySelector('.points');
let centre = 0;

function afficher() {
  const total = cartes.length;
  cartes.forEach((carte, i) => {
    // Distance par rapport au centre, en tournant en boucle
    let d = (i - centre + total) % total;
    if (d > total / 2) d -= total;

    const visible = Math.abs(d) <= 1;
    carte.classList.toggle('active', d === 0);
    carte.classList.toggle('gauche', d === -1);
    carte.classList.toggle('droite', d === 1);
    carte.classList.toggle('cachee', !visible);
    carte.tabIndex = visible ? 0 : -1;
    carte.setAttribute('aria-hidden', !visible);
    points.children[i].classList.toggle('actif', d === 0);
  });
}

function aller(i) {
  centre = (i + cartes.length) % cartes.length;
  afficher();
}

// Étiquette en haut de chaque carte, choisie d'après le nom de l'image
const categories = {
  devises: 'Finance', motdepasse: 'Sécurité', taches: 'Productivité', calculatrice: 'Outil',
  texte: 'Animation', horloge: 'Temps', darkmode: 'Interface', chrono: 'Temps',
  palette: 'Design', quiz: 'Jeu'
};

cartes.forEach((carte, i) => {
  const nom = carte.querySelector('img').getAttribute('src').split('/').pop().split('.')[0];
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = categories[nom] || 'Projet web';
  carte.append(badge);

  const point = document.createElement('button');
  point.type = 'button';
  point.setAttribute('aria-label', 'Voir : ' + carte.querySelector('h3').textContent);
  point.onclick = () => aller(i);
  points.append(point);

  carte.onclick = () => aller(i);
  carte.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aller(i); }
    if (e.key === 'ArrowLeft') { aller(centre - 1); cartes[centre].focus(); }
    if (e.key === 'ArrowRight') { aller(centre + 1); cartes[centre].focus(); }
  };
});
document.querySelector('.precedent').onclick = () => aller(centre - 1);
document.querySelector('.suivant').onclick = () => aller(centre + 1);
afficher();


// ===== SECTION DEUX =====
{
  const section = document.querySelector('.section_2');
  const cube = section.querySelector('.cube3d');
  const monde = section.querySelector('.monde');
  const boutons = section.querySelectorAll('.choix button');
  const savoirs = [
    ['HTML', '#e8744f', 'HTML construit la structure d’une page : titres, textes, images, liens et formulaires.'],
    ['CSS', '#6aa6ff', 'CSS met en forme la page : couleurs, mise en page, animations et adaptation aux écrans.'],
    ['JS', '#f2c14e', 'JavaScript rend la page interactive : événements, calculs et mise à jour du contenu.'],
    ['WEB', '#4fb6b4', 'Les projets pratiques réunissent les trois langages pour construire des outils concrets.']
  ];
  let angle = -30;
  let actuel = 0;

  function choisir(i) {
    // Rotation par le chemin le plus court vers la face demandée
    const cible = -30 - i * 90;
    angle += ((((cible - angle) % 360) + 540) % 360) - 180;
    actuel = i;
    cube.style.setProperty('--angle', angle + 'deg');
    const [mot, couleur, texte] = savoirs[i];
    section.style.setProperty('--teinte', couleur);
    section.querySelector('.mot-geant').textContent = mot;
    section.querySelector('.detail').textContent = texte;
    boutons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  }
  boutons.forEach((b, i) => (b.onclick = () => choisir(i)));

  // Un clic passe à la face suivante ; un glissement choisit le sens
  let depart = null;
  monde.addEventListener('pointerdown', e => {
    depart = e.clientX;
    monde.setPointerCapture(e.pointerId);
  });
  monde.addEventListener('pointerup', e => {
    if (depart === null) return;
    const sens = e.clientX - depart > 30 ? -1 : 1;
    choisir((actuel + sens + 4) % 4);
    depart = null;
  });
  monde.addEventListener('pointercancel', () => (depart = null));
}

// ===== SECTION TROIS ET FOOTER =====
{
  const marches = document.querySelectorAll('.escalier button');
  marches.forEach(marche => {
    marche.onclick = () => {
      marches.forEach(m => m.setAttribute('aria-pressed', m === marche));
      document.querySelector('.marche').textContent = marche.dataset.detail;
    };
  });

  // Paysage en blocs : les hauteurs suivent une petite vague
  const paysage = document.querySelector('.paysage');
  for (let i = 0; i < 24; i++) {
    const bloc = document.createElement('span');
    bloc.style.height = 70 + Math.round(Math.sin(i * 0.7) * 2) * 22 + 'px';
    paysage.append(bloc);
  }
}

// ===== TRANSITIONS AU DÉFILEMENT =====
{
  const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Barre de progression en blocs, en haut de l'écran
  const barre = document.createElement('div');
  barre.className = 'progression';
  document.body.append(barre);

  let ancienY = window.scrollY;
  let sens = 1; // 1 : on descend, -1 : on remonte
  function suivre() {
    const y = window.scrollY;
    if (y !== ancienY) sens = y > ancienY ? 1 : -1;
    ancienY = y;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    barre.style.scale = `${max > 0 ? y / max : 0} 1`;
  }
  window.addEventListener('scroll', suivre, { passive: true });
  suivre();

  // Chaque famille d'éléments a son effet : s = sens, i = rang dans le groupe
  const effets = [
    ['.header-containt > *', s => ({ opacity: 0, translate: `0 ${s * 50}px`, filter: 'blur(10px)' })],
    ['.intro > *', () => ({ opacity: 0, translate: '-80px 0' })],
    ['.scene, .carrousel .commandes', s => ({ opacity: 0, translate: `0 ${s * 60}px`, scale: '0.8' })],
    ['.monde', s => ({ opacity: 0, translate: `0 ${s * -120}px`, rotate: `${s * -25}deg`, scale: '0.5' })],
    ['.mot-geant', s => ({ opacity: 0, translate: `${s * 250}px 0` })],
    ['.savoirs > *', () => ({ opacity: 0, translate: '80px 0' })],
    ['.sources li', s => ({ opacity: 0, transform: `perspective(600px) rotateX(${s * -90}deg)` })],
    ['.section_3 > h2, .pied > h2', s => ({ clipPath: s > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)', translate: `0 ${s * 30}px` })],
    ['.section_3 > p', s => ({ opacity: 0, translate: `0 ${s * 40}px` })],
    ['.escalier button', s => ({ opacity: 0, translate: `0 ${s * -140}px` })],
    ['.bouton-art, .pied .haut, .pied > p', () => ({ opacity: 0, scale: '0.4' })],
    ['.paysage span', () => ({ translate: '0 160px' })]
  ];

  if (!calme) {
    effets.forEach(([selecteur, depart]) => {
      const elements = [...document.querySelectorAll(selecteur)];
      const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) {
            // Sorti de l'écran : l'effet pourra se rejouer
            if (!target.getAnimations().some(a => a.id === 'entree')) delete target.dataset.vu;
            return;
          }
          if (target.dataset.vu) return;
          target.dataset.vu = '1';
          const i = elements.indexOf(target);
          target.animate([{ ...depart(sens, i), offset: 0 }], {
            id: 'entree',
            duration: 850,
            delay: (i % 12) * 70,
            easing: 'cubic-bezier(0.2, 0.9, 0.3, 1.15)',
            fill: 'backwards'
          });
        });
      });
      elements.forEach(el => observateur.observe(el));
    });
  }
}