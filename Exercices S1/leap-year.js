const year = 2000;

// Début de votre code
let a = year % 4;
if (a === 0) {
  a = year % 100;
  if (a === 0) {
    a = year % 400;
    if (a === 0) {
      console.log("L'année " + year + " est bissextile.");
    } else {
      console.log("L'année " + year + " n'est pas bissextile.");
    }
  } else {
    console.log("L'année " + year + " est bissextile.");
  }
} else {
  console.log("L'année " + year + " n'est pas bissextile.");
}

// Fin de votre code
