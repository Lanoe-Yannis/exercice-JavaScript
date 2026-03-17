const dateChecking = (string) => {
  // Vérifions si la chaîne de caractères a la longueur attendue :
  if (string.length !== 10) {
    return "Error";
  }

  // Séparons la chaîne de caractères en trois parties : année, mois et jour
  const parts = string.split("-");
  if (parts.length !== 3) {
    return "Error";
  }
  // utilisons la fonction parseInt pour convertir les parties en nombres :
  const year = parseInt(parts[0]);
  const month = parseInt(parts[1]);
  const day = parseInt(parts[2]);

  // Vérifions si les parties sont des nombres valides :
  if (isNaN(year) || isNaN(month) || isNaN(day)) {
    return "Error";
  }

  // Vérifions si l'année est dans une plage raisonnable
  if (year < 1000 || year > 9999) {
    return "Error";
  }

  // Vérifions si le mois est entre 1 et 12
  if (month < 1 || month > 12) {
    return "Error";
  }

  // Vérifions si le jour est valide en fonction du mois
  // `getDate` va nous donner le nombre de jours maximum dans le mois de l'année correspondante :
  const maxDays = new Date(year, month, 0).getDate();
  if (day < 1 || day > maxDays) {
    return "Error";
  }

  // Si toutes les vérifications sont passées, alors la date est valide
  return "OK";
};

console.log(dateChecking("2021-05-21")); // Affichera "OK"

console.log(dateChecking("07-21-2022")); // Affichera "Error"

console.log(dateChecking("2027-13-02")); // Affichera "Error"

console.log(dateChecking("2023-05-41")); // Affichera "Error"

console.log(dateChecking("20-05-17")); // Affichera "Error"

console.log(dateChecking("2023-5-12")); // Affichera "Error"

console.log(dateChecking("2024-07-05")); // Affichera "OK"
