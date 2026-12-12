
// TP3 · Partie B : la liste de tâches

// 6. Accueillir l'utilisateur

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

const bienvenue = document.getElementById("bienvenue");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");

const formulaireTache = document.getElementById("form-tache");
const nouvelleTache = document.getElementById("nouvelle-tache");

const boutonsFiltres = document.querySelectorAll(".filtre");

if (!username) {
    window.location.href = "login.html";
} else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
}

// 7. Charger les tâches

let taches = [];

async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");

        if (!reponse.ok) {
            throw new Error("Impossible de charger les tâches.");
        }

        taches = await reponse.json();

        afficherTaches();

    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
    } finally {
        chargement.hidden = true;
    }
}

// 8. Afficher les tâches

let filtreActuel = "toutes";

function afficherTaches() {
    liste.innerHTML = "";

    const tachesAffichees = taches.filter(tache => {
        if (filtreActuel === "afaire") {
            return !tache.terminee;
        }

        if (filtreActuel === "terminees") {
            return tache.terminee;
        }

        return true;
    });

    tachesAffichees.forEach(tache => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.setAttribute("data-index", taches.indexOf(tache));

        const span = document.createElement("span");
        span.textContent = tache.texte;

        if (tache.terminee === true) {
            li.classList.add("terminee");
        }

        li.appendChild(checkbox);
        li.appendChild(span);

        liste.appendChild(li);
    });

    // 11. Compter les tâches terminées

    const nbTerminees = taches.reduce((total, t) => {
        return total + (t.terminee ? 1 : 0);
    }, 0);

    compteur.textContent =
        `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// 9. Ajouter une tâche

formulaireTache.addEventListener("submit", (e) => {
    e.preventDefault();

    const texte = nouvelleTache.value.trim();

    if (texte === "") {
        return;
    }

    const existe = taches.find(tache =>
        tache.texte.toUpperCase() === texte.toUpperCase()
    );

    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        return;
    }

    taches.push({
        texte: texte,
        terminee: false
    });

    nouvelleTache.value = "";

    afficherTaches();

    message.textContent = "Tâche ajoutée ✔";

    setTimeout(() => {
        message.textContent = "";
    }, 2000);
});

// 10. Cocher une tâche

liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;

        taches[index].terminee = e.target.checked;

        afficherTaches();
    }
});

// 12. Filtrer les tâches

boutonsFiltres.forEach(bouton => {
    bouton.addEventListener("click", () => {
        filtreActuel = bouton.dataset.filtre;

        boutonsFiltres.forEach(b => {
            b.classList.remove("actif");
        });

        bouton.classList.add("actif");

        afficherTaches();
    });
});

// Lancer le chargement

chargerTaches();
