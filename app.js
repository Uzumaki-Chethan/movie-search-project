let defaultval = "avengers";

document.getElementById("searchbtn").addEventListener("click", () => {
    findmovie();
});

function findmovie() {
    let searchmovie = document.getElementById("searchhere");
    let searchval = searchmovie.value.trim();

    if (searchval !== "") {
        defaultval = searchval;
        getMovie();
    }
}

async function getMovie() {
    let url = `https://www.omdbapi.com/?s=${defaultval}&apikey=1f667607`;

    let response = await fetch(url);
    let movies = await response.json();

    let omdMovies = document.getElementById("showmoviedetails");
    omdMovies.innerHTML = "";

    if (movies.Response === "False") {
        omdMovies.innerHTML = "<h2>No movies found 😢</h2>";
        return;
    }

    movies.Search.forEach((movie) => {
        omdMovies.innerHTML += `
        <div class="moviecard">
            <h3>${movie.Title}</h3>
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}">
            <p>Year: ${movie.Year}</p>
        </div>
        `;
    });
}

getMovie(); // load default movies
