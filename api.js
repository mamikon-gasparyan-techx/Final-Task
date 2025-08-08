const accessToken =
  "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiODdmMmQ5ODI2YjUzYjk4MjA0M2I3NTMwOTNlNWE2MyIsIm5iZiI6MTc1NDQ4MDU4OS4yOTMsInN1YiI6IjY4OTMzZmNkMzU5OTNjNzFmMDdkMDQ0MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.23oAwjdiITuqu8x0ALto2MeDaanspjuxx8rDTPoMxVE";

export async function getMovieData(
  page = 1,
  sortBy = "popularity.desc",
  startDate = "",
  endDate = "",
  genre = [],
  language,
  userScore = 0,
  userVotes = 0,
  showRuntime = 0,
  keywords = ""
) {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: accessToken,
    },
  };

  let url = `https://api.themoviedb.org/3/discover/movie?language=en-US&sort_by=${sortBy}&page=${page}`;

  if (startDate) {
    url += `&primary_release_date.gte=${startDate}`;
  }

  if (endDate) {
    url += `&primary_release_date.lte=${endDate}`;
  }

  if (genre.length > 0) {
    url += `&with_genres=${genre}`;
  }

  if (language && language !== "none") {
    url += `&with_original_language=${language}`;
  }

  const score = Number(userScore);
  const votes = Number(userVotes);
  const runtime = Number(showRuntime);

  if (!isNaN(score) && score > 0) {
    url += `&vote_average.lte=${score}`;
  }

  if (!isNaN(votes) && votes > 0) {
    url += `&vote_count.lte=${votes}`;
  }

  if (!isNaN(runtime) && runtime > 0) {
    url += `&with_runtime.lte=${runtime}`;
  }

  if (keywords && keywords.length > 0) {
    url += `&with_keywords=${encodeURIComponent(keywords)}`;
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return response.json();
}

export async function fetchKeywordId(keyword) {
  const response = await fetch(
    `https://api.themoviedb.org/3/search/keyword?query=${encodeURIComponent(
      keyword
    )}`,
    {
      headers: {
        accept: "application/json",
        Authorization: accessToken,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch keyword ID: ${response.status}`);
  }

  const data = await response.json();

  if (data.results.length > 0) {
    return data.results[0].id;
  }

  return null;
}
