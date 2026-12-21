/* On récupère le numéro de commande, on l'affiche et on le supprime */

function main() {
  const idSelect = document.getElementById("orderId");

  const orderId = localStorage.getItem("orderId");

  if (orderId) {
    idSelect.innerText = orderId;

    console.log("Numéro de commande :", orderId);

    localStorage.removeItem("orderId");
  } else {
    idSelect.innerText = "Aucun numéro de commande disponible.";

    console.error("Aucun numéro de commande trouvé.");
  }
}

main();
