const rpnCalculator = (string) => {
  const array = string.split(" ");
  const stack = [];

  for (let i = 0; i < array.length; i++) {
    const obj = array[i];

    if (!Number.isNaN(Number(obj))) {
      // Si c'est un nombre, on le pousse dans la pile
      stack.push(Number(obj));
    } else {
      // Si c'est un opérateur, on dépile les deux derniers nombres
      const b = stack.pop();
      const a = stack.pop();

      switch (obj) {
        case "+":
          stack.push(a + b);
          break;
        case "-":
          stack.push(a - b);
          break;
        case "*":
          stack.push(a * b);
          break;
        case "/":
          stack.push(a / b);
          break;
      }
    }
  }

  // Le résultat final reste dans la pile
  return stack[0];
};

console.log(rpnCalculator("3 4 +")); // 7
console.log(rpnCalculator("5 2 * 8 + 4 /")); // 4.5
