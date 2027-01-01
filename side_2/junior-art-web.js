// ===== Thème clair / sombre =====
const bouton = document.querySelector('.bouton-theme');
function appliquer(theme) {
  document.documentElement.dataset.theme = theme;
  bouton.setAttribute('aria-pressed', theme === 'dark');
}
let choix = null;
try { choix = localStorage.getItem('theme-art'); } catch {}
appliquer(choix || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
bouton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  appliquer(theme);
  try { localStorage.setItem('theme-art', theme); } catch {}
});

// ===== Titre découpé en lettres animées =====
const titre = document.querySelector('.header-content h1');
titre.setAttribute('aria-label', titre.innerText.replace(/\n/g, ' '));
let i = 0;
const morceaux = [...titre.childNodes].map(noeud => {
  if (noeud.nodeName === 'BR') return noeud;
  const groupe = document.createElement('span');
  groupe.setAttribute('aria-hidden', 'true');
  noeud.textContent.trim().split(/\s+/).forEach((texte, n) => {
    if (n) groupe.append(' ');
    const mot = document.createElement('span');
    mot.className = 'mot';
    for (const caractere of texte) {
      const lettre = document.createElement('span');
      lettre.className = 'lettre';
      lettre.style.setProperty('--i', i++);
      lettre.textContent = caractere;
      mot.append(lettre);
    }
    groupe.append(mot);
  });
  return groupe;
});
titre.replaceChildren(...morceaux);