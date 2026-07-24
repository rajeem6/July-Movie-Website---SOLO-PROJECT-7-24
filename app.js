function navSearchActive(value) {
  const input = document.querySelector(".nav__input");
  input.focus();
}

async function searchMovie(event) {
  let value = document.querySelector(".nav__input").value;
  const input = document.querySelector(".nav__input");

  if (event.keyCode == 13) {
    if (input === document.activeElement) {
      resultingSearch(value);
      await dataFetch(value);
      return setTimeout(() => loadingFinished(), 1000);
    }
    value = document.querySelector(".home__input").value;
    resultingSearch(value);
    await dataFetch(value);
    setTimeout(() => loadingFinished(), 1000);
  }
}

async function homeInputClick() {
  const value = document.querySelector(".home__input").value;

  resultingSearch(value);
  await dataFetch(value);
  return setTimeout(() => loadingFinished(), 1000);
}

function resultingSearch(value) {
  const movieResult = document.querySelector(".movie__result--wrap");
  const result = document.querySelector(".movies__title--result");
  const movieResultHTML = `<h2 class="movies__title">Searched results for:</h2>
              <h2 class="movies__title--result">"${value}"</h2>`;

  movieResult.innerHTML = movieResultHTML;
  movieResult.classList.add(".movie__title__result--visible");
}

async function dataFetch(value) {
  let response = await fetch(
    `https://www.omdbapi.com/?i=tt3896198&apikey=7bb3b07d&s=${value}`,
  );
  let data = await response.json();

  const results = await data.Search.slice(0, 6);

  const movies = document.querySelector(".movies__wrapper");

  const moviesHTML = results
    .map(
      (movie) =>
        `<div class="movie movie__invisible">
      <img src="${movie.Poster}" alt="" class="movie__img" />
      <div class="movie__info--overlay">
        <h3 class="overlay__title">${movie.Title}</h3>
        <div class="movie__info movie__info1">
          <i class="fa-solid fa-clock movie__info--icon"></i>
          <p class="movie__info--text">136m</p>
        </div>
        <div class="movie__info movie__info2">
          <i class="fa-solid fa-star movie__info--icon"></i>
          <p class="movie__info--text">4.5</p>
        </div>
        <div class="movie__info movie__info3">
          <i class="fa-solid fa-earth-americas movie__info--icon"></i>
          <p class="movie__info--text">English</p>
        </div>
      </div>
      <div class="movie-description">
        <span class="movie__title">${movie.Title}</span>
      </div>
    </div>`,
    )
    .join("");

  movies.innerHTML =
    `<i class="fa-solid fa-spinner movie__loading--spinner movie__loading--visible"></i>` +
    moviesHTML;

  console.log("pending");
}

function loadingFinished() {
  const movieTarget = document.querySelectorAll(".movie");
  const loadingTarget = document.querySelector(".movie__loading--spinner");

  loadingTarget.classList.remove("movie__loading--visible");
  movieTarget.forEach((movie) => movie.classList.remove("movie__invisible"));

  console.log("removed");
}
