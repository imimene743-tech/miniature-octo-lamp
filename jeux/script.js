let scoreUser = 0;
let scoreOrdi = 0;

function jouer(choixUser){

const choix = ["pierre","papier","ciseaux"];





let choixOrdi = choix[Math.floor(Math.random()*3)];



let resultat = "";


if(choixUser === choixOrdi){
    

resultat = "Egalité !";

}

else if(

(choixUser === "pierre" && choixOrdi === "ciseaux") ||
(choixUser === "papier" && choixOrdi === "pierre") ||
(choixUser === "ciseaux" && choixOrdi === "papier")

){




resultat = "Vous gagnez !";

scoreUser++;

}

else{

resultat = "Ordinateur gagne !";

scoreOrdi++;

}

document.getElementById("resultat").innerHTML =
"Vous : " + choixUser + "<br>" +
"Ordinateur : " + choixOrdi + "<br>" +
resultat + "<br>" ;




document.getElementById("scoreUser").innerText = scoreUser;
document.getElementById("scoreOrdi").innerText = scoreOrdi;

}
