import { renderMovies, eventListeners } from "./events.js";
import { observeSearchBtnVisibility } from "./button.js";

document.addEventListener("DOMContentLoaded", () => {
  renderMovies();
  observeSearchBtnVisibility();
  eventListeners();
});
