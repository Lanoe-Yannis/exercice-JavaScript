const str = "Hello world !";

// Début de votre code
const countLetters = (str) => {
  let string = {};
  for (let i = 0; i < str.length; i++) {
    const keys = Object.keys(string);
    if (keys.indexOf(str[i]) === -1) {
      string[str[i]] = 1;
    } else {
      string[str[i]]++;
    }
  }
  return string;
};
// Fin de votre code

console.log(countLetters(str)); // Affiche : { H: 1, e: 1, l: 3, o: 2, " ": 2, w: 1, r: 1, d: 1, "!": 1 }
