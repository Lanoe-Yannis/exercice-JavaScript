const timeLived = (num) => {
  // Début de votre code
  if (!Number.isInteger(num)) {
    return "Veuillez transmettre un nombre entier !";
  } else {
    let Days = num * 365;
    let Hours = Days * 24;
    let Minutes = Hours * 60;
    return "Days: " + Days + " Hours: " + Hours + " Minutes: " + Minutes;
  }
};
// Fin de votre code

console.log(timeLived(30)); // Devra afficher : "Days: 10950, Hours: 262800, Minutes: 15768000"
console.log(timeLived(37.5)); // Devra afficher : "Veuillez transmettre un nombre entier !"
