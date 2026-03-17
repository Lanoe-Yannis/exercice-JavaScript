const email = "nono@lereacteur.io";
let valid = false;

// début de votre code
let a = "";
let b = "@";
let c = 0;
for (let i = 0; i < email.length; i++) {
  if (email[i] === b) {
    c = 1;
    b = ".";
  }
  if (c === 1) {
    if (email[i] === b) {
      valid = true;
    }
  }
}
// fin de votre code

console.log(valid);
