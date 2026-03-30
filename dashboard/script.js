// Fonction pour afficher un message au clic
function afficherMessage() {
    alert("Bravo ! Votre site web fonctionne parfaitement.");
}

// Gestion du mode sombre
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Modification du texte du bouton selon le mode
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = "Mode Clair";
    } else {
        themeToggle.textContent = "Mode Sombre";
    }
});