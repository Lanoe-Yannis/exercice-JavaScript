// Début de votre code
let division = (nbr1, nbr2) => {
  if (nbr1 != 0) {
    if (nbr2 != 0) {
      let nbr = nbr1 / nbr2;
      return nbr;
    } else {
      return "impossible de diviser par 0";
    }
  } else {
    return "impossible de diviser par 0";
  }
};
// Fin de votre code

console.log(division(10, 2)); // Devra afficher 5

console.log(division(10, 0)); // Devra afficher "Impossible de diviser par zéro"
