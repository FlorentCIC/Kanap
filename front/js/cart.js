/* Récupération du panier dans le localStorage */

const allBasket = localStorage.getItem("allBasket");
const allBasketJson = allBasket ? JSON.parse(allBasket) : [];

/* Appel de l'API */

fetch("http://localhost:3000/api/products")
  .then(function (productsArray) {
    if (!productsArray.ok) {
      throw new Error("Erreur HTTP : " + productsArray.status);
    }

    return productsArray.json();
  })

  .then(function (value) {
    console.log("API successfully loaded");

    /* Affichage de chaque article du panier */

    allBasketJson.forEach(function (items) {
      const item = JSON.parse(items);

      const itemNum = item.num;
      const itemCouleur = item.couleur;

      const product = value.find(function (productItem) {
        return productItem._id === itemNum;
      });

      if (!product) {
        console.error("Produit introuvable :", itemNum);
        return;
      }

      /* Création de l'article */

      const article = document.createElement("article");
      document.getElementById("cart__items").appendChild(article);

      article.setAttribute("class", "cart__item");
      article.setAttribute("data-id", itemNum);
      article.setAttribute("data-color", itemCouleur);

      /* Image */

      const divImg = document.createElement("div");
      article.appendChild(divImg);
      divImg.setAttribute("class", "cart__item__img");

      const img = document.createElement("img");
      divImg.appendChild(img);

      img.setAttribute("src", product.imageUrl);
      img.setAttribute("alt", product.altTxt);

      /* Contenu */

      const divContent = document.createElement("div");
      article.appendChild(divContent);
      divContent.setAttribute("class", "cart__item__content");

      /* Description */

      const divDescription = document.createElement("div");
      divContent.appendChild(divDescription);

      divDescription.setAttribute("class", "cart__item__content__description");

      const h2 = document.createElement("h2");
      divDescription.appendChild(h2);
      h2.innerText = product.name;

      const pColor = document.createElement("p");
      divDescription.appendChild(pColor);
      pColor.innerText = itemCouleur;

      const pPrice = document.createElement("p");
      divDescription.appendChild(pPrice);
      pPrice.innerText = product.price + " €";

      /* Paramètres de l'article */

      const divSettings = document.createElement("div");
      divContent.appendChild(divSettings);

      divSettings.setAttribute("class", "cart__item__content__settings");

      /* Quantité */

      const divQuantity = document.createElement("div");
      divSettings.appendChild(divQuantity);

      divQuantity.setAttribute(
        "class",
        "cart__item__content__settings__quantity",
      );

      const pQuantity = document.createElement("p");
      divQuantity.appendChild(pQuantity);
      pQuantity.innerText = "Qté : ";

      const inputQuantity = document.createElement("input");
      divQuantity.appendChild(inputQuantity);

      inputQuantity.setAttribute("type", "number");
      inputQuantity.setAttribute("class", "itemQuantity");
      inputQuantity.setAttribute("name", "itemQuantity");
      inputQuantity.setAttribute("min", "1");
      inputQuantity.setAttribute("max", "100");
      inputQuantity.setAttribute("step", "1");
      inputQuantity.setAttribute("value", item.quantité);

      /* Modification de la quantité */

      inputQuantity.addEventListener("change", function () {
        const newQuantity = Number(inputQuantity.value);

        if (
          !Number.isInteger(newQuantity) ||
          newQuantity < 1 ||
          newQuantity > 100
        ) {
          alert("Veuillez choisir une quantité entière entre 1 et 100.");

          inputQuantity.value = item.quantité;
          return;
        }

        item.quantité = newQuantity;

        const itemIndex = allBasketJson.findIndex(function (basketItem) {
          const parsedItem = JSON.parse(basketItem);

          return (
            parsedItem.num === itemNum && parsedItem.couleur === itemCouleur
          );
        });

        if (itemIndex !== -1) {
          allBasketJson[itemIndex] = JSON.stringify(item);
        }

        localStorage.setItem("allBasket", JSON.stringify(allBasketJson));

        updateBasketTotals();
      });

      /* Suppression */

      const divDelete = document.createElement("div");
      divSettings.appendChild(divDelete);

      divDelete.setAttribute("class", "cart__item__content__settings__delete");

      const pDelete = document.createElement("p");
      divDelete.appendChild(pDelete);

      pDelete.setAttribute("class", "deleteItem");
      pDelete.innerText = "Supprimer";

      pDelete.addEventListener("click", function () {
        const itemIndex = allBasketJson.findIndex(function (basketItem) {
          const parsedItem = JSON.parse(basketItem);

          return (
            parsedItem.num === itemNum && parsedItem.couleur === itemCouleur
          );
        });

        if (itemIndex !== -1) {
          allBasketJson.splice(itemIndex, 1);
        }

        article.remove();

        localStorage.setItem("allBasket", JSON.stringify(allBasketJson));

        updateBasketTotals();
      });
    });

    /* Calcul du nombre total d'articles et du prix */

    function updateBasketTotals() {
      let totalQuantity = 0;
      let totalPrice = 0;

      allBasketJson.forEach(function (items) {
        const item = JSON.parse(items);

        const product = value.find(function (productItem) {
          return productItem._id === item.num;
        });

        if (product) {
          totalQuantity += Number(item.quantité);

          totalPrice += product.price * Number(item.quantité);
        }
      });

      document.getElementById("totalQuantity").innerText = totalQuantity;

      document.getElementById("totalPrice").innerText = totalPrice;
    }

    /* Premier calcul à l'ouverture du panier */

    updateBasketTotals();

    /* FORMULAIRE */

    let truePrenom = false;
    let trueNom = false;
    let trueAddress = false;
    let trueCity = false;
    let trueEmail = false;

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const address = document.getElementById("address");
    const city = document.getElementById("city");
    const email = document.getElementById("email");

    /* Prénom */

    firstName.addEventListener("input", function () {
      if (/^[\p{L}][\p{L}\s'-]*$/u.test(firstName.value.trim())) {
        document.getElementById("firstNameErrorMsg").textContent =
          "Le prénom inséré est valide";

        truePrenom = true;
      } else {
        document.getElementById("firstNameErrorMsg").textContent =
          "Le prénom inséré n'est pas valide";

        truePrenom = false;
      }
    });

    /* Nom */

    lastName.addEventListener("input", function () {
      if (/^[\p{L}][\p{L}\s'-]*$/u.test(lastName.value.trim())) {
        document.getElementById("lastNameErrorMsg").textContent =
          "Le nom inséré est valide";

        trueNom = true;
      } else {
        document.getElementById("lastNameErrorMsg").textContent =
          "Le nom inséré n'est pas valide";

        trueNom = false;
      }
    });

    /* Adresse */

    address.addEventListener("input", function () {
      if (
        address.value.trim().length >= 5 &&
        /[\p{L}\d]/u.test(address.value)
      ) {
        document.getElementById("addressErrorMsg").textContent =
          "L'adresse insérée est valide";

        trueAddress = true;
      } else {
        document.getElementById("addressErrorMsg").textContent =
          "L'adresse insérée n'est pas valide";

        trueAddress = false;
      }
    });

    /* Ville */

    city.addEventListener("input", function () {
      if (/^[\p{L}][\p{L}\s'-]*$/u.test(city.value.trim())) {
        document.getElementById("cityErrorMsg").textContent =
          "La ville insérée est valide";

        trueCity = true;
      } else {
        document.getElementById("cityErrorMsg").textContent =
          "La ville insérée n'est pas valide";

        trueCity = false;
      }
    });

    /* Email */

    email.addEventListener("input", function () {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        document.getElementById("emailErrorMsg").textContent =
          "Le mail inséré est valide";

        trueEmail = true;
      } else {
        document.getElementById("emailErrorMsg").textContent =
          "Le mail inséré n'est pas valide";

        trueEmail = false;
      }
    });

    /* Envoi de la commande */

    const form = document.querySelector(".cart__order__form");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (allBasketJson.length === 0) {
        alert("Votre panier est vide.");
        return;
      }

      if (truePrenom && trueNom && trueAddress && trueCity && trueEmail) {
        console.log("FORMULAIRE ENVOYE");

        /* Construction du tableau des identifiants produits */

        const idProducts = [];

        allBasketJson.forEach(function (items) {
          const item = JSON.parse(items);

          idProducts.push(item.num);
        });

        /* Construction de l'objet de commande */

        const order = {
          contact: {
            firstName: firstName.value,
            lastName: lastName.value,
            address: address.value,
            city: city.value,
            email: email.value,
          },

          products: idProducts,
        };

        /* Options de la requête POST */

        const options = {
          method: "POST",

          body: JSON.stringify(order),

          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        };

        /* Envoi de la commande au serveur */

        fetch("http://localhost:3000/api/products/order", options)
          .then(function (response) {
            if (!response.ok) {
              throw new Error("Erreur lors de l'envoi de la commande");
            }

            return response.json();
          })

          .then(function (data) {
            console.log(data);

            localStorage.setItem("orderId", data.orderId);

            localStorage.removeItem("allBasket");

            document.location.href = "confirmation.html";
          })

          .catch(function (err) {
            alert("Problème avec fetch : " + err.message);
          });
      } else {
        alert("Veuillez vérifier les informations du formulaire.");
      }
    });
  })

  .catch(function (err) {
    console.error("Erreur lors du chargement du panier :", err);
  });
