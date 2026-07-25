
// UI elements - getting search data
const inputTitle = document.getElementById("title");
const inputYear = document.getElementById("release-year");
const buttonSearch = document.getElementById("search");
// UI elements for displaying search data
const posterSearch = document.getElementById("poster-result");
const nameSearch = document.getElementById("name");
const descriptionSearch = document.getElementById("description");
const yearSearch = document.getElementById("year");
let movies = []; // array of movie objects
// UI Add to watchlist button
const buttonAdd = document.getElementById("add");

buttonSearch.addEventListener("click" , function() {
    let title = inputTitle.value;
    let year = inputYear.value;

    fetch(`/movie?t=${encodeURIComponent(title)}&y=${encodeURIComponent(year)}`)
        .then(response => response.json())
        .then(movie => {
            console.log(movie);
            movies.push(movie);
            // Use movie.Title, movie.Year, movie.Poster, movie.Plot, etc.
            posterSearch.src = movie.Poster;
            nameSearch.textContent = movie.Title;
            descriptionSearch.textContent = movie.Plot;
            yearSearch.textContent = movie.Year;

        })
        .catch(error => {
            console.error(error);
        });

});

buttonAdd.addEventListener("click", function() {
    addMovieCard(movies[movies.length-1]);
})




const movieCards = document.getElementById("movie-cards");

function addMovieCard(movie) {
    const card = document.createElement("article");
    card.classList.add("movie-card");

    card.innerHTML = `
        <img
            src="${movie.Poster}"
            alt="Poster for ${movie.Title}"
        >

        <h3>${movie.Title}</h3>

        <p class="movie-description">
            ${movie.Plot}
        </p>

        <label>
            My notes:
            <textarea
                class="movie-notes"
                placeholder="Write your review here..."
            ></textarea>
        </label>

        <div class="fire-controls">
            <button class="remove-fire" type="button">↓</button>

            <span class="fire-rating">🔥</span>

            <button class="add-fire" type="button">↑</button>
        </div>
    `;

    movieCards.append(card);

    let fireCount = 1;

    const fireDisplay = card.querySelector(".fire-rating");
    const addFireButton = card.querySelector(".add-fire");
    const removeFireButton = card.querySelector(".remove-fire");

    addFireButton.addEventListener("click", function () {
        if (fireCount < 5) {
            fireCount++;
            fireDisplay.textContent = "🔥".repeat(fireCount);
        }
    });

    removeFireButton.addEventListener("click", function () {
        if (fireCount > 0) {
            fireCount--;
            fireDisplay.textContent = "🔥".repeat(fireCount);
        }
    });
}