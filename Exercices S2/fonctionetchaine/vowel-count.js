const str = "My name is Doe. John Doe.";

let counter = 0;

// Début de votre code
let vow = ["a", "e", "i", "o", "u", "y"];
let letter = "";
for (let i = 0; i < str.length; i++) {
  for (let y = 0; y < vow.length; y++) {
    if (str[i] === vow[y]) {
      counter = counter + 1;
    }
  }
}

// Fin de votre code

console.log(counter); // Doit afficher 9
