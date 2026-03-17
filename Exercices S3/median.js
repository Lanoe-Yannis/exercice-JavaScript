// Début de votre code
const median = (tab) => {
  let a = tab.length % 2;
  if (a === 0) {
    for (let i = 0; i < tab.length; i++) {
      a = a + tab[i];
    }
    a = a / 2;
    return a;
  }
  tab = tab.sort();
  a = tab.length / 2;
  let min = Math.floor(a);
  let max = Math.ceil(a);
  a = Math.floor((max + min) / 2);
  return tab[a];
};
// Fin de votre code

console.log(median([1, 2, 3, 4, 5])); // Affiche : 3
console.log(median([-10, -3, 4])); // Affiche : -3
console.log(median([-10, 3, -7])); // Affiche : -7
console.log(median([9, -2, 0])); // Affiche : 0
console.log(median([2, 4])); // Affiche : 3
