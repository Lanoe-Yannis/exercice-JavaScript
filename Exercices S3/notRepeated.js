const notRepeated = (str) => {
  // Début de votre code
  str = str.toLowerCase();
  str = str.split("");
  for (let i = 0; i < str.length; i++) {
    let ctr = 0;
    if (str[i] != " ") {
      for (let y = 0; y < str.length; y++) {
        if (i != y) {
          if (str[i] === str[y]) {
            ctr = ctr + 1;
          }
        }
      }
      if (ctr === 0) {
        return str[i];
      }
    }
  }
  // Fin de votre code
};

console.log(notRepeated("abcabcfgh")); // Affichera "f"
console.log(notRepeated("tatazazaela")); // Affichera "e"
console.log(
  notRepeated("Si ton tonton tond ton tonton, ton tonton sera tondu")
); // Affichera "i"
