const NASA_API_KEY = "cX9SCjZ5wzCA52C4BFiVI6smRZe72Vpw9dRMI9Ql";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

const container = document.getElementById("current-image-container");

async function getCurrentImageOfTheDay() {
  const today = new Date();
  const currentDate = new today.toISOString().split("T")[0];

  try {
    const response = await fetch(
      `${BASE_URL}?api_key=${NASA_API_KEY}&date=${currentDate}`
    );
    if (!response.ok) throw new Error("Unable to fetch data");

    const data = await response.json();

    container.innerHTML = `
      <h2>${data.title}</h2>
      <p><strong>${data.date}</strong></p>
      ${
        data.media_type === "image"
          ? `<img src="${data.url}" alt="${data.title}">`
          : `<iframe src="${data.url}" width="100%" height="400"></iframe>`
      }
      <p>${data.explanation}</p>
    `;
  } catch (error) {
    container.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

window.addEventListener("DOMContentLoaded", getCurrentImageOfTheDay);

// --------------

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const searchHistoryList = document.getElementById("search-history");
const searchForm = document.getElementById("search-form");

function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

function addSearchToHistory() {
  searchHistoryList.innerHTML = "";
  const searches = JSON.parse(localStorage.getItem("searches")) || [];
  searches.forEach((date) => {
    const li = document.createElement("li");
    li.textContent = date;
    li.style.cursor = "pointer";
    li.onclick = () => getImageOfTheDay(date);
    searchHistoryList.appendChild(li);
  });
}

async function getImageOfTheDay(date) {
  const selectedDate = date || searchInput.value;
  if (!selectedDate) return;

  try {
    const response = await fetch(
      `${BASE_URL}?api_key=${NASA_API_KEY}&date=${selectedDate}`
    );
    if (!response.ok) throw new Error("Unable to fetch data");

    const data = await response.json();

    container.innerHTML = `
      <h2>${data.title}</h2>
      <p>${data.date}</p>
      ${
        data.media_type === "image"
          ? `<img src="${data.url}" alt="${data.title}">`
          : `<iframe src="${data.url}" width="100%" height="400"></iframe>`
      }
      <p>${data.explanation}</p>
    `;

    saveSearch(selectedDate);
    addSearchToHistory();
  } catch (error) {
    container.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

// Event listeners
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  getImageOfTheDay();
});

// On page load, show current image and search history
window.addEventListener("DOMContentLoaded", getCurrentImageOfTheDay);
