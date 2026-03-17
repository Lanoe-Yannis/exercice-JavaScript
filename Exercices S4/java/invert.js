const invert = (obj) => {
  // Début de votre code
  let long = Object.keys(obj).length;
  let newobj = {};
  for (let i = 0; i < long; i++) {
    let newkey = Object.values(obj)[i];
    let newvalue = Object.keys(obj)[i];
    newobj[newkey] = newvalue;
  }
  return newobj;

  // Fin de votre code
};

console.log(invert({ a: 3, b: 2, c: 7 })); // Affichera {'3' : 'a', '2' : 'b', '7' : 'c'}

console.log(invert({ a: 7, b: 1, c: 7 })); // Affichera {'7' : 'c', '1' : 'b'}
