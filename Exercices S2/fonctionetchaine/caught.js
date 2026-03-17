const caughtCold = (string) => {
  // Début de votre code
  let newStr = "";
  for (let i = 0; i < string.length; i++) {
    // Remplaçement des lettres spécifiées :
    // Chaque if vérifie si le caractère actuel est égal à l'une des lettres spécifiées (en ignorant la casse grâce à toLowerCase())
    // Si une correspondance est trouvée, la variable newStr est mise à jour avec la lettre de remplacement appropriée, après une nouvelle condition vérifiant si c'était une minuscule ou une majuscule
    if (string[i] === "m" || string[i] === "p" || string[i] === "v") {
      // si la lettre convertie en majuscule est toujours égale à elle-même avant conversion
      if (string[i].toUpperCase() === string[i]) {
        // alors c'était une majuscule
        newStr += "B";
      } else {
        // sinon c'était une minuscule
        newStr += "b";
      }
    } else if (string[i] === "c") {
      if (string[i].toUpperCase() === string[i]) {
        newStr += "G";
      } else {
        newStr += "g";
      }
    } else if (string[i] === "t") {
      if (string[i].toUpperCase() === string[i]) {
        newStr += "D";
      } else {
        newStr += "d";
      }
    } else {
      newStr += string[i];
    }
  }
  return newStr;
  // Fin de votre code
};

console.log(caughtCold("Je crois que j'ai attrapé froid")); // doit afficher `Je grois que j'ai addrabé froid`
console.log(caughtCold("Je veux devenir développeur")); // doit afficher `Je beux debenir débellobbeur`
