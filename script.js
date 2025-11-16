document.getElementById("boutonGenerer").addEventListener("click", genererMotDePasse);
document.getElementById("boutonCopier").addEventListener("click", copierMotDePasse);

function genererMotDePasse() {
    const longueur = document.getElementById("longueur").value;

    let caracteres = "";
    const minuscules = "abcdefghijklmnopqrstuvwxyz";
    const majuscules = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const chiffres = "0123456789";
    const speciaux = "!@#$%^&*()-_=+[]{};:,.<>?";

    if (document.getElementById("inclureMinuscules").checked)
        caracteres += minuscules;

    if (document.getElementById("inclureMajuscules").checked)
        caracteres += majuscules;

    if (document.getElementById("inclureChiffres").checked)
        caracteres += chiffres;

    if (document.getElementById("inclureSpeciaux").checked)
        caracteres += speciaux;

    if (caracteres === "") {
        alert("Veuillez sélectionner au moins une catégorie de caractères.");
        return;
    }

    let motDePasse = "";
    for (let i = 0; i < longueur; i++) {
        const indexAleatoire = Math.floor(Math.random() * caracteres.length);
        motDePasse += caracteres[indexAleatoire];
    }

    document.getElementById("motDePasse").value = motDePasse;
}

function copierMotDePasse() {
    const champ = document.getElementById("motDePasse");
    champ.select();
    document.execCommand("copy");
    alert("Mot de passe copié !");
}
