const url = `https://mcuapi.up.railway.app/api/v1/movies?page=1&limit=100`;
const movieWrapper = document.getElementById("movieWrapper");
async function fetchData() {
  const response = await fetch(url);
  const result = await response.json();
  //   const  = result.data;
  const allMovies = [...result.data]
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date))
    .filter((movie) => movie.release_date !== null);
  const mcuMovies = allMovies.filter((movie) => movie.is_mcu);
  const phase1 = allMovies.filter((movie) => movie.phase === 1);
  const phase2 = allMovies.filter((movie) => movie.phase === 2);
  const phase3 = allMovies.filter((movie) => movie.phase === 3);
  const phase4 = allMovies.filter((movie) => movie.phase === 4);
  const phase5 = allMovies.filter((movie) => movie.phase === 5);
  const phase6 = allMovies.filter((movie) => movie.phase === 6);
  const xmen = allMovies.filter(
    (movie) => movie.continuity === "X-Men Universe",
  );
  const spiderverse = allMovies.filter(
    (movie) => movie.continuity === "Sony Spider-Man Universe",
  );
  console.log(phase1);
  console.log(phase2);
  console.log(phase3);
  console.log(phase4);
  console.log(phase5);
  console.log(phase6);
  console.log(spiderverse);
  console.log(xmen);
  console.log(allMovies);
}

function generateMoviecards(data) {}
export { fetchData };
