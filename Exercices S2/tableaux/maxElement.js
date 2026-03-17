const maxElement = (array) => {
  // Début de votre code
  let a = array[0];
  for (let i = 1; i < array.length - 1; i++) {
    if (array[i] > a) {
      a = array[i];
    }
  }
  return a;
  // Fin de votre code
};

// Exemple d'utilisation
const myArray = [1, 3, 7, 2, 9, 4];
console.log(maxElement(myArray)); // Doit afficher 9
