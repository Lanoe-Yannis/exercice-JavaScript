const longerWord = (string) => {
  // Début de votre code
  word = string.split(" ");
  let lgt;
  let i = 0;
  let tf = 0;
  string = "";
  while (word[i] != undefined) {
    lgt = word[i];
    lgt = word[i].length;
    if (lgt > tf) {
      tf = lgt;
      string = "";
      string = word[i];
    } else if (lgt === tf) {
      string = string + " " + word[i];
    }

    i++;
  }
  return string;
  // Fin de votre code
};

console.log(longerWord("Le Reacteur est une formation incroyable")); // doit afficher `incroyable`
console.log(longerWord("Hello world")); // doit afficher `Hello`
console.log(longerWord("Apprendre le JS est la meilleure formation possible")); // doit afficher `Apprendre meilleure formation`
