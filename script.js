function calculer(operation) {
    const nombre1 = parseFloat(document.getElementById("nombre1").value) || 0;
    const nombre2 = parseFloat(document.getElementById("nombre2").value) || 0;
    
    let resultat;

    switch(operation) {
        case "addition":
            resultat = nombre1 + nombre2;
            break;
        case "soustraction":
            resultat = nombre1 - nombre2;
            break;
        case "multiplication":
            resultat = nombre1 * nombre2;
            break;
        case "division":
            if (nombre2 === 0) {
                resultat = "Erreur: Division par zéro!";
            } else {
                resultat = nombre1 / nombre2;
            }
            break;
        default:
            resultat = "Opération non reconnue";
    }

    document.getElementById("resultat").textContent = resultat;
}

document.addEventListener("DOMContentLoaded", function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        input.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                calculer("addition");
            }
        });
    });
});