const limit = 10;

// Début de votre code
let sum = 0;
let i = limit;
let a = 0;
for (i; i > 0; i--) {
  a = i % 2;
  if (a === 0) {
    sum = sum + i;
  }
}
console.log(sum);
// Fin de votre code
