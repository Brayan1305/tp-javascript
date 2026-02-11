//exo1
const liste = [11, 34, 22, 76, 31, 12, 29]
function affichelist(liste){
listePaire = []
listeImpaire = []

for(let i=0; i<liste.length; i++){
if(liste[i]%2 == 0){
    listePaire.push(liste [i])
    console.log(affichelist(liste[11, 34, 22, 76, 31, 12, 29]))
}
if((liste[i]%2 == 0) + 1){
    listeImpaire.push(liste[i])
    console.log(affichelist([11, 34, 22, 76, 31, 12, 29]))
}
}
}

//exo2

const voiture1 = {
marque: "Renault",
modele: "Clio",
prix: 13000
};
const voiture2 = {
marque: "Renault",
modele: "Megane",
prix: 18000
};

    if(voiture1.prix>voiture2.prix){
        console.log(non)
    }else{
        console.log("Voiture la plus chère : Renault Megane")
    }

//exo3
//console.log("le plus grand nombre est :" ,Math.max(523, 12, 87, 432, 234, 91, 678, 45, 234, 12,
876, 34, 210, 56, 789, 123, 345, 987, 54, 321,
432, 210, 654, 76, 89, 12, 98, 765, 234, 567,
890, 12, 345, 678, 901, 234, 567, 123, 876, 543,
12, 345, 678, 234, 567, 89, 90, 123, 456, 789
//))

//exo4
//function multipleDeTrois(multiple){
//let newListe = []
//for(i=0;i<multiple.length;i++){
    //if(multiple[i]%6 == 0 ){
  //      newListe.push(multiple[i])
//}
//}
//        return newListe
//}
//console.log(multipleDeTrois([523, 12, 87, 432, 234, 91, 678, 45, 234, 12,
//876, 34, 210, 56, 789, 123, 345, 987, 54, 321,
//432, 210, 654, 76, 89, 12, 98, 765, 234, 567,
//890, 12, 345, 678, 901, 234, 567, 123, 876, 543,
//12, 345, 678, 234, 567, 89, 90, 123, 456, 789]))

//exo5
function multipleDeTrois(multiple,n){
let nouvelleListe = []
for(i=0;i<multiple.length;i++){
    if(multiple[i]%n == 0 ){
        nouvelleListe.push(multiple[i], n)
}
}
        return nouvelleListe, 8
}
console.log(multipleDeTrois([
523, 12, 87, 432, 234, 91, 678, 45, 234, 12,
876, 34, 210, 56, 789, 123, 345, 987, 54, 321,
432, 210, 654, 76, 89, 12, 98, 765, 234, 567,
890, 12, 345, 678, 901, 234, 567, 123, 876, 543,
12, 345, 678, 234, 567, 89, 90, 123, 456, 789
], 3))

//exo6
const phrase1 = "Bonjour à tous, et bon courage"
function voyelles(phrase){
    let resultat = [];
    let k = ["a","e","i","o","u","y"];
    for (let i=0;i<phrase.length;i++){  
        if (k.includes(phrase[i])){
            resultat += "*";
        }
        else 
            resultat += phrase[i];
    }
    console.log(resultat)
}
console.log(voyelles(phrase1))