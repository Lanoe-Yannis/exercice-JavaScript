const lowerElement = (array) => {
  // Début de votre code
  let a = array[0];
  for (let i = 1; i <= array.length - 1; i++) {
    if (a > array[i]) {
      a = array[i];
    }
  }
  return a;
  // Fin de votre code
};

const myArray = [19, 3, 7, 2, 9, 2];
console.log(lowerElement(myArray)); // Doit afficher 2
