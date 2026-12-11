const form = document.getElementById("searchForm");
const mealInput = document.getElementById("mealInput");
const limitInput = document.getElementById("limitInput");
const results = document.getElementById("results");
const message = document.getElementById("message");
const showAllBtn = document.getElementById("showAllBtn");

let restMeals = []; // meals found but not yet shown

document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  searchMeals(mealInput.value.trim(), parseInt(limitInput.value, 10));
});


