// 1. Effet "machine à écrire" : d'abord le pseudo, puis la phrase
function ecrire(element, vitesse, ensuite) {
  const texte = element.textContent;   // on garde le texte complet
  element.textContent = "";            // puis on vide l'élément
  let position = 0;

  function lettre() {
    position++;                        // une lettre de plus
    element.textContent = texte.slice(0, position);
    if (position < texte.length) setTimeout(lettre, vitesse);
    else if (ensuite) ensuite();       // fini : on lance la suite
  }
  setTimeout(lettre, vitesse);
}

const nom = document.getElementById("nom");
const phrase = document.getElementById("phrase");
const textePhrase = phrase.textContent;
phrase.textContent = "";

ecrire(nom, 250, function () {         // 250 ms entre chaque lettre
  phrase.textContent = textePhrase;
  ecrire(phrase, 50);
});

// Commande secrète : une pluie d'étincelles
function etincelles() {
  for (let i = 0; i < 60; i++) {
    const e = document.createElement("span");
    e.className = "etincelle";
    e.textContent = "✨";
    e.style.left = Math.random() * 95 + "vw";            // position au hasard
    e.style.animationDelay = Math.random() * 1.5 + "s";  // départ au hasard
    document.body.append(e);
    setTimeout(() => e.remove(), 4500);                  // on nettoie ensuite
  }
}

// 2. Terminal : ajoute une commande ici, sur le même modèle
const commandes = {
  help: "Commandes : about, skills, github, clear",
  about: "master, développeur Python, curieux de tout.",
  skills: "Python | HTML, CSS, JavaScript (en cours) | cybersécurité",
  github: "https://github.com/masters4346734"
};
const sortie = document.getElementById("sortie");
const champ = document.getElementById("commande");

document.getElementById("formulaire").addEventListener("submit", function (e) {
  e.preventDefault();                           // empêche le rechargement
  const saisie = champ.value.trim().toLowerCase();
  champ.value = "";
  if (saisie === "clear") { sortie.textContent = ""; return; }
  if (saisie === "sparklyse") {                 // absente de "help" : c'est le secret
    etincelles();
    sortie.textContent += "\n$ sparklyse\n✨ Mode secret activé ✨";
    sortie.scrollTop = sortie.scrollHeight;
    return;
  }
  const reponse = Object.hasOwn(commandes, saisie) ? commandes[saisie] : "Commande inconnue. Tape help.";
  sortie.textContent += `\n$ ${saisie}\n${reponse}`; // textContent : pas d'injection HTML
  sortie.scrollTop = sortie.scrollHeight;
});

// 3. Charge tes dépôts GitHub publics
async function chargerDepots() {
  try {
    const rep = await fetch("https://api.github.com/users/masters4346734/repos?sort=updated&per_page=6");
    if (!rep.ok) return;                        // on garde la carte de secours
    const depots = await rep.json();
    if (depots.length === 0) return;
    const zone = document.getElementById("depots");
    zone.textContent = "";
    for (const d of depots) {
      const carte = document.createElement("div");
      carte.className = "carte";
      const titre = document.createElement("h3");
      const lien = document.createElement("a");
      lien.href = d.html_url;
      lien.target = "_blank";
      lien.rel = "noopener";
      lien.textContent = d.name;
      const info = document.createElement("p");
      info.textContent = (d.description || "Pas de description") + (d.language ? ` · ${d.language}` : "");
      titre.append(lien);
      carte.append(titre, info);
      zone.append(carte);
    }
  } catch (erreur) {
    console.log("Dépôts non chargés :", erreur);
  }
}
chargerDepots();
