const completeUrl = location;
const url = new URL(completeUrl);
const search_params = new URLSearchParams(url.search);

const id = search_params.get("id");

if (!id) {
  alert("Identifiant du produit introuvable.");
  window.location.href = "./index.html";
}

if (id) {
  fetch("http://localhost:3000/api/products")
    .then(function (productsArray) {
      if (!productsArray.ok) {
        throw new Error("Erreur HTTP : " + productsArray.status);
      }

      return productsArray.json();
    })

    .then(function (value) {
      console.log("API successfully loaded");

      const product = value.find(function (item) {
        return item._id === id;
      });

      if (!product) {
        alert("Produit introuvable.");
        return;
      }
      console.log(product);

      /* La fonction suivante crée une fiche produit*/
      function reachProduct() {
        const img = document.createElement("img");
        document.getElementById("item__content").appendChild(img);

        img.setAttribute("src", product.imageUrl);
        img.setAttribute("alt", product.name);

        const title = document.getElementById("title");
        title.innerText = product.name;

        const price = document.getElementById("price");
        price.innerText = product.price;

        const description = document.getElementById("description");
        description.innerText = product.description;

        for (const colorName of product.colors) {
          console.log(colorName);

          const color = document.createElement("option");
          document.getElementById("colors").add(color);

          color.setAttribute("value", colorName);
          color.innerText = colorName;
        }
      }
      reachProduct();

      /* Cette fonction recupere le produit pour l'ajouter au panier */
      function storeChoice(id) {
        let newItem = false;

        let existingBasket = JSON.parse(localStorage.getItem("allBasket"));

        if (existingBasket == null) {
          existingBasket = [];
        }

        const colo = document.getElementById("colors").value;
        const quant = Number(document.getElementById("quantity").value);

        if (!colo) {
          alert("Veuillez sélectionner une couleur.");
          return;
        }
        if (!Number.isInteger(quant) || quant < 1 || quant > 100) {
          alert("Veuillez choisir une quantité entière entre 1 et 100.");
          return;
        }

        let itemChoosenJson = {
          num: id,
          couleur: colo,
          quantité: quant,
        };

        const itemChoosen = JSON.stringify(itemChoosenJson);
        localStorage.setItem("lastBuy", itemChoosen);

        /* On parcourt le tableau pour verifier si l'objet à ajouter au panier existe deja dans celui ci ou s'il doit etre creer */

        existingBasket.forEach(function (objs, i) {
          const obj = JSON.parse(objs);

          if (
            obj.couleur === itemChoosenJson.couleur &&
            obj.num === itemChoosenJson.num
          ) {
            obj.quantité =
              Number(obj.quantité) + Number(itemChoosenJson.quantité);

            existingBasket[i] = JSON.stringify(obj);
            newItem = true;
            alert(
              "vous avez ajouté " +
                itemChoosenJson.quantité +
                "canapé(s) supplementaire de l'id : " +
                itemChoosenJson.num,
            );
            console.log(
              "Il y a maintenant " +
                obj.quantité +
                " canapés dans votre panier",
            );
            localStorage.setItem("allBasket", JSON.stringify(existingBasket));
          }
        });
        if (!newItem) {
          existingBasket.push(itemChoosen);
          alert(
            "bonjour vous avez ajouté ceci: canapé numero " +
              itemChoosenJson.num +
              " en " +
              itemChoosenJson.couleur +
              " et vous en voulez " +
              itemChoosenJson.quantité,
          );
          localStorage.setItem("allBasket", JSON.stringify(existingBasket));
        }
      }
      /*On appelle la fonction quand button est click*/
      document
        .getElementById("addToCart")
        .addEventListener("click", function () {
          storeChoice(id);
        });
    })
    .catch(function (err) {
      console.log("failed to load the API");
    });
}
