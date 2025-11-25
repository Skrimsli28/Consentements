// Script pour mélanger l'ordre des choix dans les scénarios
// Ce fichier sera chargé après tous les autres fichiers de scénarios

(function() {
    // Fonction pour mélanger un tableau (Fisher-Yates shuffle)
    function shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // Mélanger les choix de tous les scénarios
    for (let characterKey in scenarios) {
        const character = scenarios[characterKey];
        if (character.scenarios) {
            character.scenarios.forEach(scenario => {
                if (scenario.choices && scenario.choices.length > 0) {
                    // Mélanger l'ordre des choix
                    scenario.choices = shuffleArray(scenario.choices);
                }
            });
        }
    }

    console.log('Ordre des choix mélangé pour tous les scénarios !');
})();
