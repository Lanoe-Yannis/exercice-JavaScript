const arr = [1, 2, 3, 4, 5];

// Début de votre code
let averageArray = (arr) => {
  let newarg = 0;
  let counter = 0;
  for (let i = 0; i < arr.length; i++) {
    newarg = newarg + arr[i];
    counter++;
  }
  newarg = newarg / counter;
  return newarg;
};
// Fin de votre code

console.log(averageArray(arr)); // Affiche : 3
