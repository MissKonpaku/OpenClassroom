/*Maintenant séparer ce jeu en fichier
-> config.js conserve les tableaux
-> main.js qui lancera le jeu
-> dans le repo script placer tout mes scripts
*/
//C'est cette fonction qui gèrera les autres et les appelera selon les règles du Jeu
function lancerJeu(){
    let choix = prompt("Lancer le jeu en mode Mots [0] ou en mode Phrases [1]");
    let tabChoisi = choisirPhrasesOuMots(choix);
    let score = lancerBoucleDuJeu(tabChoisi);
    afficherResultat(score);
}
//renvoie un tableau de mots ou de phrases selon le choix de l'utilisateur
function choisirPhrasesOuMots(choix){
    while(choix !== "0" && choix !== "1") {
        choix = prompt("Choix incorrect! Réessayez : Mots [0] - Phrases [1]")
    }
    if(choix == 0) {
        return [...listeMots];
    } else {
        return [...listePhrases];
    }
}
//Prends en param les tableaux de mots ou de phrases et retourne le score
function lancerBoucleDuJeu(tabChoisi){
    let i = 0;
    let score = 0;
    while(i < tabChoisi.length) {
        let tentative = prompt("Tapez le mot : " + tabChoisi[i]);

        if(tentative === tabChoisi[i]) {
            alert("Bonne réponse !");
            score += 1;
            i++;
        } else {
            alert("Mauvaise réponse...");
            i++;
        }
    }
    return score;
}
//prends en param le résultat de nombre de mots bien écrit
//-> amélioration: avoir un plus grand nombre de mots a proposer et
// arrêter le jeu a la première erreur.
function afficherResultat(score){
    switch (score) {
        case 1:
            alert("Une seule bonne réponse. Vous ferez mieux la prochaine fois!");
            break;
        case 2:
            alert("Deux bonne réponse bravo !");
            break;
        case 3:
            alert("3/3 c'est parfait! Félicitations!");
            break;
        default:
            alert("Vous n'avez eu aucune bonne réponse. Peut-être aviez vous la touche MAJ d'activé ?");
            break;
    }
}