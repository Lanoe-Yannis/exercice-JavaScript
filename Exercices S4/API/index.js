const axios = require("axios");

console.log("Liste d'utilisateurs :");

axios
  .get("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    let displayUsers = ""; // création de la variable dans laquelle nous allons stocker ce que nous voulons afficher
    // POUR RAPPEL : TOUT DOIT SE FAIRE DANS LA FONCTION DONNÉE AU .then, car nous ne pourrons manipuler la réponse (response) à notre requête que dans celui-ci
    for (let i = 0; i < response.data.length; i++) {
      // boucle pour passer en revue le tableau d'utilisateurs
      const user = response.data[i]; // définition d'une variable user contenant les informations de l'utilisateur correspondant actuellement à l'index i
      displayUsers = displayUsers + "Nom : " + user.name + "\n";
      displayUsers = displayUsers + "Email : " + user.email + "\n";
      displayUsers = displayUsers + "Ville : " + user.address.city + "\n";
      displayUsers = displayUsers + "--------------------\n";
    }
    console.log(displayUsers.trim()); // le .trim permet de retirer le dernier retour à la ligne
  })
  .catch((error) => {
    console.log(error.message); // Affichera d'éventuelles erreurs, notamment en cas de problème de connexion Internet.
  });
