const url = `https://mcuapi.up.railway.app/api/v1/movies?page=1&limit=100`;
async function fetchData() {
  const response = await fetch(url);
  const result = await response.json();
  const marvelMovies = result.data;
  console.log(marvelMovies);
  return marvelMovies;
}

export { fetchData };
