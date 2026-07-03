// Task 5 (55 min) - Live Weather Widget
// 408. Fetch from Open-Meteo for a default city. Show temperature, wind speed, weather code
// description.
// 409. Show a loading skeleton while fetching and an inline error message on failure
// 410. Cache in sessionStorage with a 10-minute TTL
// 411. Add a city search input using Open-Meteo's geocoding API - update weather on city selection

let long = "11.136",
  lat = "75.955",
  cityName = "Calicut";
const loading = document.querySelector(".loading");
const content = document.querySelector(".content");

const imgTag = document.querySelector(".img img");
const tempSpan = document.querySelector(".temp span");
const cityNameH2 = document.querySelector(".city-name h2");
const windSpeedSpan = document.querySelector(".wind-speed-content span");
const searchInput = document.querySelector(".search-container input");
const searchButton = document.querySelector(".search-container button");

const fetchWeather = async (lat, long) => {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m,weather_code,wind_speed_10m&timezone=auto&forecast_days=1`;

    const weatherResponse = await fetch(url);

    const weatherData = await weatherResponse.json();

    return weatherData;
  } catch (err) {
    console.error(err);
  }
};

const displayWeather = async () => {
  content.classList.toggle("none");
  loading.classList.toggle("none");

  const data = await fetchWeather(lat, long);
  const timestamp = Date.now();
  const isoString = new Date(timestamp).toISOString();
  const index = data.hourly.time.findIndex((each) => each >= isoString);
  const temp = data.hourly.temperature_2m[index];
  const wind = data.hourly.wind_speed_10m[index];
  const weatherCode = data.hourly.weather_code[index];

  const imgSrc =
    weatherCode <= 3 ? "sun.png" : weatherCode <= 50 ? "cloud.png" : "rain.png";

  imgTag.setAttribute("src", imgSrc);

  tempSpan.textContent = temp;
  cityNameH2.textContent = cityName;
  windSpeedSpan.textContent = wind;

  loading.classList.toggle("none");
  content.classList.toggle("none");
};

displayWeather();

searchButton.addEventListener("click", async () => {
  if (searchInput.value === "") return;
  const searchValue = searchInput.value;
  try {
    const reponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${searchValue}`,
    );
    const data = await reponse.json();
    lat = data.results[0].latitude;
    long = data.results[0].longitude;
    cityName = data.results[0].name;
    searchInput.value = "";

    displayWeather();
  } catch (err) {
    console.error(err);
  }
});
