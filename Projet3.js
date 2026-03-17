const prompt = require("prompt-sync")()

// ------------ avatar : Liste des personnages -------------
// Liste des personnages disponibles
// avatar est un tableau d'objets.
// Chaque objet représente UN personnage jouable avec :
// - name : nom affiché dans le jeu
// - PV : points de vie de départ
// --------------------------
const avatar = [
    {
        name: "Guerrier du Feu  ♨️",  // Nom du personnage
        PV: 100,                     // Points de vie initiaux
    },
    {
        name: "Sombre Lutin 🧿",     // Nom du personnage
        PV: 100,                     // Points de vie initiaux
    }
]

// ------------ attack : Liste des Attaques -----------------------
//
// Liste des attaques disponibles dans le jeu
// attack est un tableau d'objets.
// Chaque objet représente UNE attaque avec :
// - name : nom affiché dans le menu
// - PU : puissance (dégâts ou soin)
// - PR : probabilité de réussite (entre 0 et 1)
// - type : effet de l'attaque ("degat" ou "soin")
//
// ----------------------------------------------------------------
const attack = [
    {
        name: "Frappe Rapide",       // Attaque faible mais assez précise
        PU: 10,                      // Points retirés à l'adversaire
        PR: 0.5,                     // 50% de chance de toucher
        type: "degat"                // Type d'effet
    },
    {
        name: "Soin Léger",          // Permet de récupérer des PV
        PU: 15,                      // Points rendus
        PR: 0.33,                    // 33% de réussite
        type: "soin"                 // Type d'effet
    },
    {
        name: "Coup Puissant",       // Attaque moyenne mais mois précise
        PU: 20,                      // Points retirés à l'adversaire
        PR: 0.33,                    // 33% de chance de toucher
        type: "degat"                // Type d'effet
    },
    {
        name: "Frappe Dévastatrice", // Attaque moyenne mais très peu précise
        PU: 30,                      // Points retirés à l'adversaire
        PR: 0.25,                    // 33% de chance de toucher
        type: "degat"                // Type d'effet
    },
]

// Lancement du jeu - Accueil -----------------------------------------
function start() {
    console.log("\n🟢 ------------------------------------------ 🟢");
    console.log("\n     ♨️  Guerrier du Feu  VS  Sombre Lutin 🧿\n");
    console.log("🟢 ------------------------------------------ 🟢\n");
    prompt("Appuie sur ENTRÉE pour continuer ... ⬇️")
}

// Choix du personnage ---------------------------------------------------------------------------
function chooseAvatar() {
    while (true) {
        console.log("\nChoisis ton Avatar\n");
        console.log("Qui veux tu incarner ?");
        console.log("\n=============================================================");
        console.log("|                             |                             |");
        console.log("|   1️⃣  le Guerrier du Feu ♨️   |   2️⃣   le  Sombre Lutin 🧿.  |")
        console.log("|                             |                             |");
        console.log("=============================================================\n");
        let choice = prompt("");

        // Boucle pour eviter les erreurs de frappe et forcer 1 . 2 ----------------------------
        while (choice != 1 && choice != 2) {
            choice = prompt("Choix invalide. 1️⃣  le Guerrier du Feu ♨️  2️⃣   le  Sombre Lutin 🧿 ");
        }

        // Attribution des avatars (object) en fonction du choix player ----------
        if (choice === "1") {
            player = avatar[0]
            ia = avatar[1]
        }
        else {
            player = avatar[1]
            ia = avatar[0]
        }
        // Confirmation choix du personnage --------------------------
        console.log("\nTu à choisis " + player.name + "  ?\n");
        let confirmationAvatar = prompt("1️⃣  pour oui 2️⃣  pour non ")

        // Boucle pour eviter les erreurs de frappe et forcer 1 . 2 ---------------------------------
        while (confirmationAvatar != "1" && confirmationAvatar != "2") {
            confirmationAvatar = prompt("Choix invalide. 1️⃣  le Guerrier du Feu 2️⃣   le  Sombre Lutin 🧿 \n");
        }
        if (confirmationAvatar == "1") {
            break
        }
        // Message si changement de personnage puis retour au début de la boucle --
        console.log("\nD'accord, recommençons.\n");
    }

    // Félicitation choix personnage ---------------------------------
    console.log("\n🔱 🔱 🔱 ------------------------------------ 🔱 🔱 🔱");
    console.log("\n     Félicitation, tu est le " + player.name);
    console.log("\n     ‼️‼️‼️      En avant pour le combat     ‼️‼️‼️\n");
    console.log("🔱 ----------------------------------------------- 🔱");
}

//  Affiche la séparation des phases utilisée dans tout le jeu
function separation() {
    prompt("\n⬇️ ... Appuie sur Entrée ... ⬇️\n");
}

// Afficher le nom et les PV restants de chaque entité à chaque tour. ---------------------------------
function affichageTour(player, ia, tour) {
    console.log("\n-----------------------------------------------------------------");
    console.log("|                              TOUR " + tour + "                           |");
    console.log("-----------------------------------------------------------------");
    console.log("|                                |                              |");
    console.log("|                                |                              |");
    console.log("|  " + player.name + "  PV : " + player.PV + "      " + ia.name + " PV : " + ia.PV + "   ");
    console.log("|                                |                              |");
    console.log("|                                |                              |");
    console.log("-----------------------------------------------------------------\n");
    prompt("\n⬇️ ... Appuie sur Entrée ... ⬇️\n");
}

// Déroulement du combat -------------------------------------------------------------------------------
function battle(attack) {
    let tour = 1
    // Tant que les PDV(player.pv) d'un joueur ne sont pas tombé à 0 alors la boucle recommence.
    while (player.PV > 0 && ia.PV > 0) {
        affichageTour(player, ia, tour);
        let chooseAttack = ""
        console.log("\n==============================");
        // Affichage de la liste des Attaques
        for (let i = 0; i < attack.length; i++) {
            console.log((i + 1) + "️⃣  " + attack[i].name + "  (" + attack[i].PU + " PU)");
        }
        console.log("==============================\n");
        chooseAttack = prompt("Choisis ton ATTAQUE en tapant 1️⃣  2️⃣  3️⃣  4️⃣  \npuis appuie sur - Entrée - pour confirmer ton choix ...")
        // Boucle pour eviter les erreurs de frappe et forcer 1 . 2 . 3 . 4 ----------------------------
        while (chooseAttack != "1" && chooseAttack != "2" && chooseAttack != "3" && chooseAttack != "4") {
            chooseAttack = prompt("❌ Choix invalide.\nChoisis ton ATTAQUE en tapant 1️⃣  2️⃣  3️⃣  4️⃣ puis appuie sur - Entrée - pour confirmer ton choix.⬇️")
        }

        //--------------------------------------------------------------------------------------------
        // Tour du player - fonction "attaqueTouche" pour determiner si l'attaque touche la cible ----
        const selectedAttack = attack[parseInt(chooseAttack) - 1];
        console.log("\n🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰\n")
        if (attaqueTouche(selectedAttack.PR)) {
            // Attaque de player " successful Damage"
            if (selectedAttack.type === "degat") {
                ia.PV = ia.PV - selectedAttack.PU;
                console.log("✅ Tu inflige -" + selectedAttack.PU + " PV");
                // if pour que les PV ne descendent pas en dessous de 0
                if (ia.PV < 0) ia.PV = 0;
                // if pour arrêter immédiatement la boucle si l’IA tombe en dessous de 0,`
                // afin qu’elle ne joue pas dans le même tour
                if (ia.PV <= 0) break;
            }
            // Attaque de player " successful Heal"
            else if (selectedAttack.type === "soin") {
                player.PV = player.PV + selectedAttack.PU
                console.log("💖 Tu soigne +" + selectedAttack.PU + " PV");
                // if pour pas que les PV ne dépassent 100
                if (player.PV > 100) player.PV = 100;
            }
            // Attaque de player " Failed ""
        } else {
            console.log("❌ Ton attaque rate la cible !");
        }
        console.log("\n🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰\n")

        //--------------------------------------------------------------------------------------------
        // Tour de ia - Fonction random pour choisir une attaque au hasard dans le tableau puis récuperation  de l'objet (attaque) dans Attack ----
        let iaIndex = Math.floor(Math.random() * attack.length);
        let iaAttack = attack[iaIndex];
        console.log("\n🔻🔻🔻🔻🔻🔻🔻🔻🔻🔻🔻\n")
        console.log(ia.name + " utilise " + iaAttack.name + " !");
        if (attaqueTouche(iaAttack.PR)) {
            // Attaque de ia " successful Damage"
            if (iaAttack.type === "degat") {
                player.PV -= iaAttack.PU;
                if (player.PV < 0) player.PV = 0;
                console.log("✅ L'attaque touche ! -" + iaAttack.PU + " PV");
            }
            // Attaque de ia " successful Heal"
            else if (iaAttack.type === "soin") {
                ia.PV += iaAttack.PU;
                if (ia.PV > 100) ia.PV = 100;
                console.log("💖 " + iaAttack.name + " soigne +" + iaAttack.PU + " PV");
            }
            // Attaque de ia " Failed "    
        } else {
            console.log("❌ L'attaque rate !");
        }
        console.log("\n🔺🔺🔺🔺🔺🔺🔺🔺🔺🔺🔺\n");
        tour++;
    }
    if (player.PV <= 0) {
        console.log("💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀")
        console.log("💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀")
        console.log("💀💀💀💀💀 VOUS AVEZ PERDU...💀💀💀💀💀");
        console.log("💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀")
        console.log("💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀💀")

    } else {
        console.log("\n🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰🔰\n")
        console.log("\n🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆");
        console.log("🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆");
        console.log("🏆🏆🏆🏆🏆 VOUS AVEZ GAGNÉ !🏆🏆🏆🏆🏆");
        console.log("🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆");
        console.log("🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆\n");
    }
}

// Fonction intégré dans la fonction "battle" pour la precision des attaques.
function attaqueTouche(PR) {
    return Math.random() < PR;
}

// Programme -------- le "Guerrier du Feu" et le "Sombre Lutin" ------------------------------

// Lancement du jeu - Accueil 
let player = null
let ia = null
start()

// Choix de l'avatar 
chooseAvatar()

//  Affiche la séparation des phases utilisée dans tout le jeu
separation()

//  Lance le combat
battle(attack)