const findOldestPerson = (array) => {
  // Début de votre code
  let oldest = array[0][0].age;
  console.log(array[1][1].age);
  for (let i = 0; i < array.length; i++) {
    for (let y = 0; y < array[i].length; y++) {
      if (array[i][y].age > oldest) {
        oldest = array[i][y].age;
      }
    }
  }
  return oldest;
  // Fin de votre code
};

const usersLists = [
  [
    { name: "Alice", age: 24 },
    { name: "Bob", age: 31 },
    { name: "Charlie", age: 27 },
    { name: "David", age: 20 },
  ],
  [
    { name: "John", age: 34 },
    { name: "Lucas", age: 45 },
    { name: "Bill", age: 19 },
    { name: "Max", age: 24 },
  ],
  [
    { name: "Lawrence", age: 13 },
    { name: "Charles", age: 37 },
  ],
];

console.log(findOldestPerson(usersLists)); // Doit afficher { name: "Lucas", age: 45 }
