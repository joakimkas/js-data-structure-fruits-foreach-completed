"use strict";

let tableTwoFavorFruitList = ["Mango", "Dragonfruit", "Strawberry", "Blueberry"];

const fruitListContent = document.querySelector(".fruitList");

let content = "";

tableTwoFavorFruitList.forEach(element => {
  content += `<li>${element}</li>`;
});

fruitListContent.innerHTML = content;