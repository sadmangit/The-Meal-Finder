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

showAllBtn.addEventListener("click", function () {
  restMeals.forEach(addMealCard);
  restMeals = [];
  showAllBtn.classList.add("d-none");
  message.textContent = "Showing all meals found.";
});

function searchMeals(typedText, limit) {
  // Erase previous results and start from the top of the page
  results.innerHTML = "";
  restMeals = [];
  showAllBtn.classList.add("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (!typedText || !(limit > 0)) {
    message.textContent = "Please enter a meal name and a number greater than 0.";
    return;
  }
  message.textContent = "Searching...";

  // typedtext in the API URL is replaced by the word(s) the user typed
  const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(typedText);

  fetch(url)
    .then(function (res) {
      if (!res.ok) throw new Error("Server error " + res.status);
      return res.json();
    })
    .then(function (data) {
      const meals = data.meals;
      if (!meals) {
        message.textContent = 'No meals found for "' + typedText + '".';
        return;
      }
      meals.slice(0, limit).forEach(addMealCard);
      restMeals = meals.slice(limit);

      message.textContent = "Found " + meals.length + " meal(s). Showing " +
        Math.min(limit, meals.length) + ".";
      if (restMeals.length > 0) showAllBtn.classList.remove("d-none");
    })
    .catch(function (err) {
      console.error(err);
      message.textContent = "Something went wrong: " + err.message + ". Please try again.";
    });
}

// Escape text from the API before placing it in HTML
function esc(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : text;
  return div.innerHTML;
}

function addMealCard(meal) {
  const col = document.createElement("div");
  col.className = "col-12 col-md-6 col-lg-4";
  col.innerHTML = `
    <div class="card meal-card h-100">
      <img src="${esc(meal.strMealThumb)}" class="card-img-top" alt="${esc(meal.strMeal)}" loading="lazy">
      <div class="card-body d-flex flex-column">
        <span class="badge text-bg-warning align-self-start mb-2 meal-id">Meal ID: ${esc(meal.idMeal)}</span>
        <h5 class="card-title">${esc(meal.strMeal)}</h5>
        <p class="text-muted small mb-2">${esc(meal.strCategory)} · ${esc(meal.strArea)}</p>
        <h6>Cooking instructions</h6>
        <div class="instructions">${esc(meal.strInstructions)}</div>
      </div>
    </div>`;
  results.appendChild(col);
}
