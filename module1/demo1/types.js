'use strict';

// console.group('Type de données');
// let prenom = 'Aurèle';
// let estAdmin = true;
// let age = 40;
// let aurele = {
//   prenom: 'Aurèle',
//   estAdmin: true,
//   age: 40
// }
//
// console.log(aurele);
// console.groupEnd();
//
// const villes = ['Brest', 'Nantes', 'Rennes', 'Lille', 'Caen'];
// villes.sort();
// console.log(villes);
//
// const anneeDeNaissance = function (annee) {
//   return new Date().getFullYear() - annee;
// }
//
// console.log(anneeDeNaissance(1985));
//
// const anneeNaissanceFonctionArrow = (annee) => new Date().getFullYear() - annee;
// console.log(anneeNaissanceFonctionArrow(2000));
//
// if (41 / 42) {
//   const result = true;
// }
//
// console.log(result);

console.group('Types de données');

let jedi = 'Obi-Wan Kenobi';
let sith = 'Anakin Skywalker';
let aujourdhui = new Date(Date.now());
let plans = ['Tatooïne', ['Dagobah', 'Oxus', 'Orion'], 'Naboo', 'Aldérande'];

// vérification des types
console.log(typeof jedi);
console.log(typeof sith);
console.dir(aujourdhui);  // liste les propriétés de l'objet
console.table(plans);  // liste les données sous forme de tableau (2nd paramètre optionnel enumère les array ou propriétés objet)

console.groupEnd();

console.group('Structures de code : ');
console.log('Les plans avec une boucle for..of : ');

for (const plan of plans) {
  console.dir(plan);
}

if (!aujourdhui.getDay() % 2) {
  sith = 'Dark Vador';
}
console.dir(sith);

console.groupEnd();

/**
 * Permet de retrouver un principe du code jedi par son index
 *
 * @param index
 * @returns {string}
 */
function lireCodeJedi(index) {
  const principes = [
    "Il n'y a pas d'émotion, il y a la paix",
    "Il n'y a pas d'ignorance, il y a la connaissance",
    "Il n'y a pas de passion, il y a la sérénité",
    "Il n'y a pas de chaos, il y a l'harmonie",
    "Il n'y a pas la mort, il y a la Force"
  ];
  return principes[index];
}

console.log(lireCodeJedi(1));