
// 1. RECUPERER LES ELEMENTS HTML
const formulaire = document.getElementById("formulaire-suivi");
const listeObservations = document.getElementById("liste-observations");

// 2. RECUPERER LES OBSERVATIONS ENREGISTREES
let observations = JSON.parse(
    localStorage.getItem("observationsTomate")
) || [];

// 3. AFFICHER LES OBSERVATIONS
function afficherObservations() {
    listeObservations.innerHTML = "";

    observations.forEach(function(observation) {
        const bloc = document.createElement("div");
        bloc.classList.add("bloc-historique");

        bloc.innerHTML = `
            <h4>Relevé du ${observation.date}</h4>
            <p>Hauteur : ${observation.hauteur} cm</p>
            <p>Nombre de feuilles : ${observation.feuilles}</p>
            <p>État : ${observation.etat}</p>
            <p>${observation.observations || "Aucune observation complémentaire."}</p>
        `;

        listeObservations.appendChild(bloc);
    });
}

// 4. ECOUTER L'ENVOI DU FORMULAIRE
formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const date = document.getElementById("date").value;
    const hauteur = Number(document.getElementById("hauteur").value);
    const feuilles = Number(document.getElementById("feuilles").value);
    const etat = document.getElementById("etat").value;
    const texteObservations = document.getElementById("observations").value;

    if (!date || !etat || hauteur <= 0 || feuilles < 0 || !Number.isInteger(feuilles)) {
        alert("Veuillez vérifier les informations saisies.");
        return;
    }

    const nouvelleObservation = {
        date: date,
        hauteur: hauteur,
        feuilles: feuilles,
        etat: etat,
        observations: texteObservations
    };

    observations.push(nouvelleObservation);

    localStorage.setItem(
        "observationsTomate",
        JSON.stringify(observations)
    );

    afficherObservations();

    formulaire.reset();

    alert("Observation enregistrée avec succès !");
});

// 5. AFFICHER L'HISTORIQUE AU CHARGEMENT DE LA PAGE
afficherObservations();
