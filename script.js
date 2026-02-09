const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const countEl = document.getElementById("count");
const moviesEl = document.getElementById("movies");
let timerId;

const API_URL = "https://api.tvmaze.com/search/shows";

searchInput.addEventListener("input", () => {
  clearTimeout(timerId);

  timerId = setTimeout(() => {
    loadMovies(searchInput.value);
  }, 500);
});

searchBtn.addEventListener("click", () => {
  loadMovies(searchInput.value);
});

clearBtn.addEventListener("click", () => {
  countEl.textContent = "";
  moviesEl.innerHTML = "";
  searchInput.value = "";
});

function handleResponse(response) {
  return response.json();
}

function showError() {
  moviesEl.textContent = "Помилка при заватаженні фільмів";
  countEl.textContent = "";
}

function loadMovies(filmName) {
  if (!filmName) {
    countEl.textContent = "";
    moviesEl.innerHTML = "";
    return;
  }
  countEl.textContent = "";
  moviesEl.textContent = "Завантаження фільмів";
  fetch(`${API_URL}?q=${filmName}`).then(handleResponse).then(renderMovies).catch(showError);
}

function createMovieCard(show) {
  const card = document.createElement("div");
  card.classList.add("movie");
  card.addEventListener("click",()=> {
    window.open(show.url,"_blank")
  })

  const cardImage = document.createElement("img")
  cardImage.src = show.image ? show.image.medium : ""

  const cardTitle = document.createElement("h2")
  cardTitle.textContent = show.name
  
  const cardGenres = document.createElement("p")
  cardGenres.textContent = show.genres.join(", ")

  card.append(cardImage,cardTitle,cardGenres)
  return card
}

function renderMovies(movies) {
    moviesEl.innerHTML = "";
    countEl.textContent = `Фільмів знайдено: ${movies.length}` 
    if(movies.length === 0) {
        moviesEl.textContent = "Нічого не знайдено"
        return
    }

    movies.forEach(film => {
        moviesEl.appendChild(createMovieCard(film.show))
    });
}