// let plusButton = document.querySelectorAll(".btnPlus");
// let moinsButton = document.querySelectorAll(".btn-outline-warning");
// let deleteButton = document.querySelectorAll(".btn-outline-danger");
// let heartButton = document.querySelectorAll(".fa-heart");

// let article = document.querySelectorAll(".article");
// let qty = document.querySelectorAll(".quantite");
// let price = document.querySelectorAll(".prix");

// let total = document.querySelectorAll(".total");
// let sum = document.querySelector(".Prixtotal");

// function calculateTotal() {
//   let totalPrice = 0;
//   for (let i = 0; i < article.length; i++) {
//     let itemPrice = parseInt(price[i].innerHTML);
//     let itemQty = parseInt(qty[i].value);
//     let itemTotal = itemPrice * itemQty;
//     total[i].innerHTML = itemTotal;
//     totalPrice += itemTotal;
//   }
//   sum.value = totalPrice;
// }
// // console.log(article);

// for (let i = 0; i < plusButton.length; i++) {
//   plusButton[i].addEventListener("click", function () {
//     qty[i].value++;
//     calculateTotal();
//   });

//   moinsButton[i].addEventListener("click", function () {
//     if (qty[i].value > 0) {
//       qty[i].value--;
//       calculateTotal();
//     }
//   });

//   deleteButton[i].addEventListener("click", function () {
//     article[i].remove();
//     calculateTotal();
//   });

//   heartButton.forEach((icon) => {
//     icon.addEventListener("click", () => {
//       icon.classList.toggle("liked");
//     });
//   });
// }

let plusButton = document.querySelectorAll(".btnPlus");
let moinsButton = document.querySelectorAll(".btn-outline-warning");
let deleteButton = document.querySelectorAll(".btn-outline-danger");
let heartButton = document.querySelectorAll(".fa-heart");

function calculateTotal() {
  // On re-sélectionne les articles présents dans le DOM à chaque calcul
  let article = document.querySelectorAll(".article");
  let qty = document.querySelectorAll(".quantite");
  let price = document.querySelectorAll(".prix");
  let total = document.querySelectorAll(".total");
  let sum = document.querySelector(".Prixtotal");

  let totalPrice = 0;
  for (let i = 0; i < article.length; i++) {
    let itemPrice = parseInt(price[i].innerHTML);
    let itemQty = parseInt(qty[i].value);
    let itemTotal = itemPrice * itemQty;
    total[i].innerHTML = itemTotal;
    totalPrice += itemTotal;
  }
  sum.value = totalPrice;
}

for (let i = 0; i < plusButton.length; i++) {
  plusButton[i].addEventListener("click", function () {
    let qty = document.querySelectorAll(".quantite");
    qty[i].value++;
    calculateTotal();
  });

  moinsButton[i].addEventListener("click", function () {
    let qty = document.querySelectorAll(".quantite");
    if (qty[i].value > 0) {
      qty[i].value--;
      calculateTotal();
    }
  });

  deleteButton[i].addEventListener("click", function () {
    let article = document.querySelectorAll(".article");
    article[i].remove();
    calculateTotal();
  });
}

heartButton.forEach((icon) => {
  icon.addEventListener("click", () => {
    icon.classList.toggle("liked");
  });
});