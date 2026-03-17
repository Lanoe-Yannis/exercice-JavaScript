const findOldestPerson = (array) => {
  // Début de votre code
  let result = Object.values(array[0])[1];
  let final = 0;
  for (let i = 1; i < array.length; i++) {
    const a = Object.values(array[i])[1];
    if (a > result) {
      result = Object.values(array[i])[1];
      final = i;
    }
  }
  return array[final];
  // Fin de votre code
};

const users = [
  { name: "Alice", age: 24 },
  { name: "Bob", age: 31 },
  { name: "Charlie", age: 27 },
  { name: "David", age: 20 },
];

console.log(findOldestPerson(users)); // Doit afficher { name: "Bob", age: 31 }
