const url = `https://mcuapi.up.railway.app/api/v1/movies?page=1&limit=100`;
const movieWrapper = document.getElementById("movieWrapper");
async function fetchData() {
  const response = await fetch(url);
  const result = await response.json();
  const allMovies = result.data;
  const mcuMovies = allMovies.filter((movie) => movie.is_mcu);
  const phase1 = allMovies.filter((movie) => movie.phase === 1);
  const phase2 = allMovies.filter((movie) => movie.phase === 2);
  const phase3 = allMovies.filter((movie) => movie.phase === 3);
  const phase4 = allMovies.filter((movie) => movie.phase === 4);
  const phase5 = allMovies.filter((movie) => movie.phase === 5);
  const phase6 = allMovies.filter((movie) => movie.phase === 6);
  console.log(phase1);
  console.log(phase2);
  console.log(phase3);
  console.log(phase4);
  console.log(phase5);
  console.log(phase6);
}

function generateMoviecards(data) {}
export { fetchData };
