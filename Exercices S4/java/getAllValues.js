const getObjectValues = (obj) => {
  // Début de votre code
  const values = Object.values(obj);
  return values;
  // Fin de code
};

const user = {
  name: "Emily",
  age: 25,
  city: "Paris",
};

console.log(getObjectValues(user)); // ['Emily', 25, 'Paris']
