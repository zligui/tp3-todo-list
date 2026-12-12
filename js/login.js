// TP3 · Partie A : la page de connexion
// Votre code ici
// 1. Sélectionner les éléments HTML

const formulaire = document.getElementById("formulaire");
const username = document.getElementById("username");
const password = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");

// 2. Déclarer le mot de passe

const MOT_DE_PASSE = "javascript2026";

// 3. Fonction pour vérifier la longueur du mot de passe

const longueurValide = password => password.value.length >= 8;

password.addEventListener("input", () => {
    if (longueurValide(password)) {
        erreurPassword.textContent = "";
    } else {
        erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    }
});

// 4. Vérifier la saisie avec throw

function verifierSaisie(username, password) {

    if (username.value.trim() === "") {
        throw new Error("Veuillez saisir votre nom d'utilisateur.");
    }

    if (password.value.trim() === "") {
        throw new Error("Veuillez saisir votre mot de passe.");
    }

    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}
// 5. Simuler le serveur avec une Promise

function verifierConnexion(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (password.value === MOT_DE_PASSE) {
                resolve();
            } else {
                reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
            }

        }, 1500);
    });
}

formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
        verifierSaisie(username, password);

        bouton.disabled = true;
        bouton.textContent = "Connexion...";
        message.textContent = "";

        await verifierConnexion(username, password);

        window.location.href = `todo.html?username=${encodeURIComponent(username.value)}`;

    } catch (erreur) {
        message.textContent = erreur.message;

    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});