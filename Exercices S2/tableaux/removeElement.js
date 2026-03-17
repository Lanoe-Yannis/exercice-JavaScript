const arr = [1, 2, 3];

// Début de votre code
let removeElement = (arr, nbr) => {
  let newarr = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != arr[nbr]) {
      newarr.push(arr[i]);
    }
  }
  return newarr;
};
// Fin de votre code

console.log(removeElement(arr, 1)); // Affiche : [1, 3]
