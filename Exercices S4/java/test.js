const invert = (obj) => {
  // Début de votre code
  // créons un objet vide, auquel nous rajouterons les paires clef/valeur voulues
  const newObj = {};
  // récupérons les clefs dans un tableau
  const keys = Object.keys(obj);
  // récupérons les valeurs dans un autre tableau
  const values = Object.values(obj);
  // les valeurs et les clefs sont dans le même ordre dans les deux tableaux, donc nous allons nous servir de i comme index dans chacun des tableaux pour créer des clefs correspondantes aux valeurs, et leur assigner des valeurs correspondantes aux clefs :
  for (let i = 0; i < values.length; i++) {
    newObj[values[i]] = keys[i];
  }
  return newObj;
  // Fin de votre code
};

console.log(invert({ a: 3, b: 2, c: 7 })); // Affichera {'3' : 'a', '2' : 'b', '7' : 'c'}
console.log(invert({ a: 7, b: 1, c: 7 })); // Affichera {'7' : 'c', '1' : 'b'}
