const isPositive = (number) => {
  // Début de votre code
  if (number < 0) {
    return false;
  } else {
    return true;
  }
  // Fin de votre code
};

console.log(isPositive(-4)); // devrait afficher false
console.log(isPositive(7)); // devrait afficher true
