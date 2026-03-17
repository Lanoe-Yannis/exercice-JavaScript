const generateFibonacciSequence = (num) => {
  // Début de votre code
  let i = 1;
  let fib = [0, 1];
  while (fib[i] + fib[i - 1] < num) {
    let a = fib[i] + fib[i - 1];
    fib.push(a);
    i++;
  }
  return fib;
  // Fin de votre code
};

console.log(generateFibonacciSequence(10)); // Résultat attendu : [0, 1, 1, 2, 3, 5, 8]
console.log(generateFibonacciSequence(100)); // Résultat attendu : [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
