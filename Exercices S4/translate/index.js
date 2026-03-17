const translator = require("translate-google");

translator("La formation Le Reacteur est trop quali !", {
  from: "fr",
  to: "en",
})
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.error(error);
  });
translator("JavaScript is the best programming langage in the universe", {
  from: "en",
  to: "pt",
})
  .then((response) => {
    console.log(response);
  })

  .catch((error) => {
    console.log(error);
  });
translator(
  "La vision sans l'action est un rêve. L'action sans vision est un cauchemar.",
  { from: "fr", to: "ja" }
)
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  });
translator("Pero amo un burro que me lleva, que caballo que me derriba.", {
  from: "es",
  to: "ru",
})
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  });
