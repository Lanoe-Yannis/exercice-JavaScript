const isAnagram = (str1, str2) => {
  // Début de votre code
  if (str1.length === str2.length) {
    str1 = str1.split("");
    str2 = str2.split("");
    str1.sort();
    str2.sort();
    for (let i = 0; i < str1.length; i++) {
      if (str1[i] !== str2[i]) {
        return false;
      }
    }
    return true;
  } else {
    return false;
  }
  // Fin de votre code
};

console.log(isAnagram("listen", "silent")); // Affichera true
console.log(isAnagram("hill", "liane")); // Affichera false
