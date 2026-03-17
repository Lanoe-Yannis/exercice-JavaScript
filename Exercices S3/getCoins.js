// Début de votre code
const getCoins = (montant, token) => {
  let i = 0;
  let total = 0;
  let tab = [];
  while (token[i] != undefined) {
    while (total + token[i] <= montant) {
      total = total + token[i];
      tab.push(token[i]);
    }
    i++;
  }
  return tab;
};
// Fin de votre code

console.log(getCoins(27, [10, 5, 1])); // Affichera [10, 10, 5, 1, 1]
console.log(getCoins(103, [25, 10, 5, 1])); // Affichera [25, 25, 25, 25, 1, 1, 1]
console.log(getCoins(54, [20, 10, 5, 2, 1])); // Affichera [20, 20, 10, 2, 2]
