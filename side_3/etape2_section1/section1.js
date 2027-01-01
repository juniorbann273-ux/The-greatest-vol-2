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
    const cote = Math.sign(d);
    carte.style.transform = `translateX(${-50 + cote * 65}%) rotateY(${-cote * 20}deg) scale(${d ? 0.8 : 1})`;
    carte.style.opacity = visible ? 1 : 0;
    carte.style.pointerEvents = visible ? 'auto' : 'none';
    carte.style.zIndex = visible ? 2 - Math.abs(d) : 0;
    carte.style.filter = d ? 'brightness(0.7)' : 'none';
    carte.classList.toggle('active', d === 0);
    carte.tabIndex = visible ? 0 : -1;
    carte.setAttribute('aria-hidden', !visible);
    points.children[i].classList.toggle('actif', d === 0);
  });
}

function aller(i) {
  centre = (i + cartes.length) % cartes.length;
  afficher();
}

cartes.forEach((carte, i) => {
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
