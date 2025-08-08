const movieGrid = document.getElementById("movie-grid");

export function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { month: "short", day: "numeric", year: "numeric" };
  return date.toLocaleDateString("en-US", options);
}

export function createMovie(movie) {
  const movieDiv = document.createElement("div");
  movieDiv.classList.add("grid-elem");

  const score = Math.floor(movie.vote_average * 10);
  let circleColorStyle = "";

  if (score <= 0) {
    circleColorStyle = `var(--color-mid-grey)`;
  } else if (score < 50) {
    circleColorStyle = `conic-gradient(var(--color-red) 0%, var(--color-dark-red) ${score}%)`;
  } else if (score >= 50 && score < 75) {
    circleColorStyle = `conic-gradient(var(--color-yellow) 39%, var(--color-dark-yellow) ${score}%)`;
  } else {
    circleColorStyle = `conic-gradient(var(--color-green) 67%, var(--color-dark-green) ${score}%)`;
  }

  if(movie.poster_path){
    movieDiv.innerHTML = `
    <img class="movie-img" src="https://image.tmdb.org/t/p/w500${
      movie.poster_path
    }" alt="${movie.title}" />
    <img class="bullets" src="image/bullets.svg" alt="bullets.svg">
    <div class="movie-info">
        <div class="outer-circle">
            <div class="circle-color" style="background: ${circleColorStyle};">
                <div class="inner-circle">${score}<span class="percentage">%</span></div>
            </div>
        </div>
      <p class="movie-title">${movie.title}</p>
      <p class="release-date">${formatDate(movie.release_date)}</p>
      <p class="description">${movie.overview}</p>
    </div>
  `;
  } else {
    movieDiv.innerHTML = `
    <img class="movie-img" src="image/default-img.svg" alt="${movie.title}" />
    <img class="bullets" src="image/bullets.svg" alt="bullets.svg">
    <div class="movie-info">
        <div class="outer-circle">
            <div class="circle-color" style="background: ${circleColorStyle};">
                <div class="inner-circle">${score}<span class="percentage">%</span></div>
            </div>
        </div>
      <p class="movie-title">${movie.title}</p>
      <p class="release-date">${formatDate(movie.release_date)}</p>
      <p class="description">${movie.overview}</p>
    </div>
  `;
  }

  movieGrid.appendChild(movieDiv);
}

export function clearMovies() {
  movieGrid.innerHTML = "";
}
