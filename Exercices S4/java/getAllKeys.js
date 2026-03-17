const getObjectKeys = (obj) => {
  // Début de votre code
  const keys = Object.keys(obj);
  return keys;
  // Fin de votre code
};

const user = {
  name: "John",
  age: 30,
  city: "New York",
};

console.log(getObjectKeys(user)); // ['name', 'age', 'city']
