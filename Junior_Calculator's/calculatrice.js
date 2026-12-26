const buttonsEl = document.querySelectorAll('.basic_calculator button:not(.rotation)');
const inputEl = document.getElementById('result');

/* Calculatrice extra*/
const extraButtons = document.querySelectorAll(".extra_calculator button") 
const shiftButton = document.querySelector('.shift')
let shiftActif = false;
// fin 

for (let i = 0; i < buttonsEl.length; i++) {
    const button = buttonsEl[i];

    button.addEventListener("click", () => {
        const valeur = button.textContent.trim();

        if (button.classList.contains("erase")) {
            inputEl.value = inputEl.value.slice(0, -1);
        } else if (valeur === "C") {
            clearResult();
        } else if (valeur === "=") {
            calculeResultat();
        } else {
            appendValue(valeur);
        }
    });
}

function clearResult() {
    inputEl.value = "";
}

function calculeResultat() {
    if (inputEl.value === "") return;

    try {
        const resultat = eval(convertir(inputEl.value));
        if (!Number.isFinite(resultat)) throw new Error("Résultat invalide");
        inputEl.value = Number(resultat.toFixed(10));
    } catch (error) {
        inputEl.value = "Erreur";
    }
}

function appendValue(valeur) {
    if (inputEl.value === "Erreur") clearResult();
    inputEl.value += valeur;
}

// extra calculatrice
const touches = {
    x: ["x", "y"],
    open_braket: ["(", "["],
    close_braket: [")", "]"],
    expo_2: ["²", "^"],
    racine: ["√("],
    fraction_1: ["/"],
    fonction: ["π"],
    lim: ["!", "%"],
    sin: ["sin(", "cos("],
    log: ["log(", "ln("],
    expo: ["e^(", "exp("],
    tan:["tan("]
}

extraButtons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        if(button === shiftButton){
            shiftActif= !shiftActif;
        }
        else{
            const nom = Object.keys(touches).find((c)=> button.classList.contains(c));

            if(nom){
                const[normal, alt] = touches[nom];
                const valeur = shiftActif && alt ? alt : normal;
                if (valeur) appendValue(valeur);
            }
            shiftActif = false;
        }
        shiftButton.classList.toggle('active', shiftActif);
    })
})
function convertir(expression) {
    const morceaux = expression.match(/sin|cos|tan|!|log|ln|exp|\d+(\.\d*)?|\.\d+|./g);
    const traductions = {
        sin: "Math.sin", cos: "Math.cos", log: "Math.log10",
        tan: "Math.tan",
        ln: "Math.log", exp: "Math.exp", "√": "Math.sqrt",
        "π": "Math.PI", e: "Math.E", "^": "**", "²": "**2",
        "%": "/100", "[": "(", "]": ")"
    };
    let resultat = "";
    let precedent = "";

    for (const m of morceaux) {
        // ajoute le "*" sous-entendu : 2π, 3(4+1), 2sin(1)
        const finValeur = /[\d.)\]πe²%!]$/.test(precedent);
        const debutValeur = /^([\d.(\[πe√]|sin|tan|cos|log|ln)/.test(m);
        if (finValeur && debutValeur) resultat += "*";

        if (m === "!") {
    resultat = appliquerFactorielle(resultat);
} else {
    resultat += traductions[m] || (/\d/.test(m) ? Number(m) : m);
}
    }
    return resultat;
}

function factorielle(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) {
        throw new Error("Factorielle impossible");
    }
    let resultat = 1;
    for (let i = 2; i <= n; i++) resultat *= i;
    return resultat;
}

// entoure la dernière valeur avec factorielle(...)
function appliquerFactorielle(code) {
    const fin = code.endsWith("**2") ? code.length - 3 : code.length;
    let debut;

    if (code[fin - 1] === ")") {
        // remonte jusqu'à la parenthèse ouvrante correspondante
        let niveau = 0;
        let i = fin - 1;
        do {
            if (code[i] === ")") niveau++;
            if (code[i] === "(") niveau--;
            i--;
        } while (niveau > 0 && i >= 0);

        if (niveau > 0) throw new Error("Parenthèses incorrectes");

        const fonction = code.slice(0, i + 1).match(/(Math\.\w+|factorielle)$/);
        debut = i + 1 - (fonction ? fonction[0].length : 0);
    } else {
        const nombre = code.slice(0, fin).match(/(Math\.PI|Math\.E|\d+(\.\d+)?)$/);
        if (!nombre) throw new Error("Rien avant !");
        debut = fin - nombre[0].length;
    }

    return code.slice(0, debut) + "factorielle(" + code.slice(debut) + ")";
}

// rotation ecran 
const rotationButton = document.querySelector('.rotation');
const principal = document.querySelector('.principal');

rotationButton.addEventListener("click", async () => {
    const enPortrait = window.matchMedia("(orientation: portrait)").matches;

    try {
        await document.documentElement.requestFullscreen();
        await screen.orientation.lock(enPortrait ? "landscape" : "portrait");
    } catch {
        // rotation impossible : on affiche ou masque les touches scientifiques
        if (document.fullscreenElement) await document.exitFullscreen();
        principal.classList.toggle("afficher-extra");
    }
});
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}