const movieUrl = `https://mcuapi.up.railway.app/api/v1/movies?page=1&limit=100`;
const showsUrl = `https://mcuapi.up.railway.app/api/v1/tvshows?page=1&limit=100`;
const upcoming = `https://mcuapi.up.railway.app/api/v1/upcoming`;
const doomsdayURL = `https://mcuapi.up.railway.app/api/v1/search?q=doomsday`;
const doomsdayOverview = document.querySelector(".hero-overview");
const movieWrapper = document.getElementById("movieWrapper");
const upcomingWrapper = document.getElementById("upcomingWrapper");

async function fetchUrl(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Could not fetch data!");
    }
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Could not fetch data:", error);
  }
}

async function fetchData(name) {
  const movieResult = await fetchUrl(movieUrl);
  const showsResult = await fetchUrl(showsUrl);

  const allMovies = movieResult
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
    .filter((movie) => movie.release_date !== null)
    .filter((movie) => movie.cover_url !== null);
  const allShows = showsResult
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
    .filter((movie) => movie.release_date !== null)
    .filter((movie) => movie.is_mcu)
    .filter((movie) => movie.cover_url !== null);
  const allData = [...allMovies, ...allShows];
  const marvelData = [...allData]
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
    .filter((movie) => movie.release_date !== null)
    .filter((movie) => movie.cover_url !== null);
  const collection = {
    movies: allMovies
      .sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
      .filter((movie) => movie.release_date !== null),
    shows: allShows,
    mcuMovies: marvelData.filter((movie) => movie.is_mcu),
    phase1: marvelData.filter((movie) => movie.phase === 1),
    phase2: marvelData.filter((movie) => movie.phase === 2),
    phase3: marvelData.filter((movie) => movie.phase === 3),
    phase4: marvelData.filter((movie) => movie.phase === 4),
    phase5: marvelData.filter((movie) => movie.phase === 5),
    phase6: marvelData.filter((movie) => movie.phase === 6),
    xmen: marvelData.filter((movie) => movie.continuity === "X-Men Universe"),
    spiderverse: marvelData.filter(
      (movie) => movie.continuity === "Sony Spider-Man Universe",
    ),
  };
  generateMoviecards(collection[name] || marvelData);
}
function generateMoviecards(data) {
  movieWrapper.innerHTML = "";
  data.forEach((movie) => {
    const poster = movie.cover_url ? ` <img src="${movie.cover_url}">` : "";
    const title = movie.title;
    const director = movie.directed_by;
    const duration = movie.duration;
    const continuity = movie.continuity;
    const universe = movie.multiverse_designation || null;
    const overview = movie.overview;
    const released = movie.release_date;
    const released_year = movie.release_date.split("-")[0];
    const saga = movie.saga;
    const studio = movie.studio;

    const movieCard = document.createElement("div");
    movieCard.classList.add("movieCard");
    movieCard.innerHTML = `
        <div class="profile">
            <div class="image">
                ${poster}
            </div>
            <div class="overlay"></div>
        </div>
        <div class="desc">
            <div class="movieDetail">
            <span class="movieYear">${released_year}</span>
                <h3>${title}</h3>
            </div>
        </div>
    `;
    movieWrapper.appendChild(movieCard);
  });
}

async function fetchUpcoming() {
  const data = await fetchUrl(upcoming);
  const upcomingData = data.filter((movie) => movie.cover_url !== null);
  console.log(upcomingData);
  generateUpcoming(upcomingData);
}
function generateUpcoming(data) {
  upcomingWrapper.innerHTML = "";
  data.forEach((movie) => {
    const type = movie.type;
    const title = movie.title;
    const cover = movie.cover_url ? `<img src="${movie.cover_url}">` : "";
    const release = movie.release_date;
    const upcomingCard = document.createElement("div");
    upcomingCard.classList.add("upcomingCard");
    upcomingCard.innerHTML = `
  <div class="upcomingPoster">
  <div class="upcomingImage">
    ${cover}
    </div>
    <div class="upcomingOverlay"></div>
    </div>
    <div class="upcomingDetail">
    <span>${type}</span>
    <h3>${title}</h3>
    </div>
    `;
    upcomingWrapper.appendChild(upcomingCard);
  });
}

async function fetchDoomsday() {
  const doomData = await fetchUrl(doomsdayURL);
  const overview = doomData[0].overview;
  doomsdayOverview.innerHTML = `
    <p>${overview}</p>
  `;
}

export { fetchData, fetchUpcoming, fetchDoomsday };
