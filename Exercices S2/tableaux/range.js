// Début de votre code
let range = (nbr, array) => {
  if (array[0] < array[1]) {
    if (nbr > array[0] && nbr < array[1]) {
      return true;
    } else {
      return false;
    }
  } else {
    if (nbr > array[1] && nbr < array[0]) {
      return true;
    } else {
      return false;
    }
  }
};
// Fin de votre code

console.log(range(3, [2, 7])); // Affiche : true
console.log(range(1, [3, 9])); // Affiche : false
console.log(range(7, [11, 6])); // Affiche : true
