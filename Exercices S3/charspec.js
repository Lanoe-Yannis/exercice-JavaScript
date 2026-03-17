const removeSpecialCharacters = (str) => {
  // Début de votre code
  let newstr = "";
  for (let i = 0; i < str.length; i++) {
    let char = str.charCodeAt(i);
    if (
      char === 32 ||
      (char <= 57 && char >= 48) ||
      (char <= 90 && char >= 65) ||
      (char <= 122 && char >= 97)
    ) {
      newstr = newstr + str[i];
    }
  }
  return newstr;
  // Fin de votre code
};

// Tests
console.log(removeSpecialCharacters("Hello, World!")); // Résultat attendu : "Hello World"
console.log(removeSpecialCharacters("123abc!@#")); // Résultat attendu : "123abc"
console.log(removeSpecialCharacters("Testing 1, 2, 3")); // Résultat attendu : "Testing 1 2 3"
