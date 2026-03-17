const number = 13;

// Début de votre code
let a;
let b = 0;
for (let i = number; i != 0; i--) {
  a = number % i;
  if (a === 0) {
    b = b + 1;
  }
}
if (b === 2) {
  console.log("c'est un nombre premier");
} else {
  console.log("ce n'est pas un nombre premier");
}
// Fin de votre code
