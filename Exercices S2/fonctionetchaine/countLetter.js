const str = "Hello world!";
let counter = 0;

// Début de votre code
let countLetter = (phrase, letter) => {
  for (let i = 0; i < phrase.length; i++) {
    if (phrase[i] === letter) {
      counter = counter + 1;
    }
  }
  return counter;
};
// Fin de votre code

console.log(countLetter(str, "l")); // Affiche : 3
