const axios = require("axios"); // import de axios

// tableau contenant les categories demandées : ainsi nous pourrons faire une boucle pour envoyer 3 requêtes successives
// chacun des éléments de ce tableau sera utilisé comme paramètres query dans les requêtes
const categories = ["history", "science", "dev"];

for (let i = 0; i < categories.length; i++) {
  // ci dessous, nous interpolons chacun des éléments du tableau categories dans l'adresse de la requête (celle-ci étant une string)
  axios
    .get(`https://api.chucknorris.io/jokes/random?category=${categories[i]}`)
    .then((response) => {
      console.log(`Thème : ${categories[i]}`); // affichage de la categorie
      console.log(response.data.value + "\n"); // affichage de la blague
    })
    .catch((error) => {
      console.log(error.message);
    });
}
