const searchBtn = document.getElementById("search");
const secondarySearchBtn = document.getElementById("search-secondary");

export function observeSearchBtnVisibility() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const isSearchActive = searchBtn.classList.contains("search");

        secondarySearchBtn.style.display = (!entry.isIntersecting && isSearchActive)
          ? "block"
          : "none";
      });
    },
    {
      root: null,
      threshold: 0.5,
    }
  );

  observer.observe(searchBtn);
}

export { searchBtn, secondarySearchBtn };
