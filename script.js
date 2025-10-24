// Attend que le contenu du DOM soit complètement chargé
document.addEventListener("DOMContentLoaded", function() {

    // Sélection des éléments
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Fonction qui génère une couleur aléatoire (format hexadécimal)
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Ajout de l'écouteur d'événements sur le bouton
    changeColorBtn.addEventListener("click", function() {
        // Génère une nouvelle couleur et l’applique à la boîte
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
        console.log("Nouvelle couleur :", newColor);
    });

});
