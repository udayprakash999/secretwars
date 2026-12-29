// December 17, 2027

export default function counterWrapper() {
  const daysSpan = document.getElementById("days");
  const hourSpan = document.getElementById("hours");
  const minSpan = document.getElementById("mins");
  const secSpan = document.getElementById("seconds");
  const releaseDate = new Date("2027-12-17T05:00:00").getTime();

  function swCounter() {
    const timeLeft = releaseDate - Date.now();
    if (timeLeft <= 0) {
      console.log("Released");
      clearInterval(timer);
      return;
    }
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((timeLeft / (1000 * 60)) % 60);
    const sec = Math.floor((timeLeft / 1000) % 60);
    // console.log(days, hours, mins, sec);
    daysSpan.textContent = days;
    hourSpan.textContent = hours;
    minSpan.textContent = mins;
    secSpan.textContent = sec;
  }
  swCounter();
  const timer = setInterval(swCounter, 1000);
}
