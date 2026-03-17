//Ecrivez une fonction isKeyInObject qui prend un objet et une clé en arguments et retourne true si la clé est présente dans l'objet, false sinon.
const isKeyInObject = (obj, str) => {
  // Début de votre code
  const test = Object.keys(obj);
  for (const keys of Object.keys(obj)) {
    if (keys === str) {
      return true;
    }
  }
  return false;
  // Fin de votre code
};

const user = {
  name: "John",
  age: 19,
  city: "Londres",
};

console.log(isKeyInObject(user, "name")); // true
console.log(isKeyInObject(user, "job")); // false
