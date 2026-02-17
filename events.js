import { getMovieData, fetchKeywordId } from "./api.js";
import { createMovie, clearMovies } from "./dom.js";
import { sortOptionsMap, genreMap } from "./constants.js";
import {
  searchBtn,
  secondarySearchBtn,
  observeSearchBtnVisibility,
} from "./button.js";

const sortingDropdown = document.getElementById("sorting");
const startDate = document.getElementById("date-from");
const endDate = document.getElementById("date-to");
const genres = document.querySelectorAll(".genre");
const languageDropdown = document.getElementById("select-lan");
const userScore = document.getElementById("user-score");
const userVotes = document.getElementById("user-votes");
const runtime = document.getElementById("runtime");
const keywords = document.getElementById("keywords");
const btnLoad = document.getElementById("load-more");

const filters = document.getElementById("filters-upper");
const sorter = document.getElementById("sort-upper");
const sorterFooter = document.getElementById("functionality-wrapper-sort");
const filtersFooter = document.getElementById("functionality-wrapper-filter");
const arrowImg1 = document.getElementById("arrow-img1");
const arrowImg2 = document.getElementById("arrow-img2");

let sortBy = "popularity.desc";
let page = 1;
let observer;
let selectedGenres = [];
let keywordId;

async function renderMovies() {
  try {
    keywordId = "";
    const keywordInput = keywords.value.trim();

    if (keywordInput !== "") {
      const fetchedId = await fetchKeywordId(keywordInput);
      if (fetchedId !== null) {
        keywordId = String(fetchedId);
      }
    }

    const data = await getMovieData(
      page,
      sortBy,
      startDate.value,
      endDate.value,
      selectedGenres,
      languageDropdown.value,
      Number(userScore.value),
      Number(userVotes.value),
      Number(runtime.value),
      keywordId
    );
    data.results.forEach(createMovie);
  } catch (err) {
    console.error(err);
  }
}

function handleSearch(event) {
  event.preventDefault();
  sortBy = sortOptionsMap[sortingDropdown.value] || "popularity.desc";
  page = 1;
  clearMovies();
  renderMovies();
  searchBtn.classList.remove("search");
  secondarySearchBtn.style.display = "none";
}

function eventListeners() {
  const formInputs = [
    sortingDropdown,
    startDate,
    endDate,
    languageDropdown,
    userScore,
    userVotes,
    runtime,
    keywords,
  ];

  formInputs.forEach((input) => {
    input.addEventListener("change", () => {
      searchBtn.classList.add("search");
      observeSearchBtnVisibility();
    });
  });

  searchBtn.addEventListener("click", handleSearch);
  secondarySearchBtn.addEventListener("click", handleSearch);

  genres.forEach((el) => {
    el.addEventListener("click", () => {
      const genreName = el.textContent.trim();
      const genreId = genreMap[genreName];

      if (selectedGenres.includes(genreId)) {
        selectedGenres = selectedGenres.filter((id) => id !== genreId);
        el.classList.remove("genre-selected");
      } else {
        selectedGenres.push(genreId);
        el.classList.add("genre-selected");
      }

      searchBtn.classList.add("search");
      observeSearchBtnVisibility();
    });
  });

  function callback(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        page++;
        renderMovies();
      }
    });
  }

  btnLoad.addEventListener("click", () => {
    page++;
    renderMovies();

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 1.0,
    };

    observer = new IntersectionObserver(callback, options);
    observer.observe(btnLoad);
  });

  sorter.addEventListener("click", () => {
    if (sorterFooter.style.display === "none") {
      sorterFooter.style.display = "block";
      arrowImg1.style.transform = "rotate(90deg)";
    } else {
      sorterFooter.style.display = "none";
      arrowImg1.style.transform = "rotate(0deg)";
    }
  });

  filters.addEventListener("click", () => {
    if (filtersFooter.style.display === "none") {
      filtersFooter.style.display = "block";
      arrowImg2.style.transform = "rotate(90deg)";
    } else {
      filtersFooter.style.display = "none";
      arrowImg2.style.transform = "rotate(0deg)";
    }
  });
}

export { renderMovies, eventListeners };
