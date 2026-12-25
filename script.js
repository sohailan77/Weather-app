const cityName = document.querySelector(".search input");
const btn = document.querySelector(".search button");

const apiKey = "01a6ad490b9423c8e36c4e8ff56f473c";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

function getWeatherImage(cloudiness, weatherMain) {
  if (weatherMain === "Rain") return "images/rain.png";
  if (weatherMain === "Snow") return "images/snow.png";

  if (cloudiness > 80) return "images/clouds.png";
  if (cloudiness > 50) return "images/drizzle.png";
  if (cloudiness > 20) return "images/mist.png";
  return "images/clear.png";
}
async function checkWeather(city) {
  const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
  if (!response.ok) {
    alert("🫥 City not found");
    return;
  }
  const data = await response.json();
  document.querySelector(".city").textContent = data.name;
  document.querySelector(".temp").textContent =
    `${Math.round(data.main.temp)}°c`;
  document.querySelector(".humidity").textContent = `${data.main.humidity}%`;
  document.querySelector(".wind").textContent = `${data.wind.speed} km/h`;
  document.querySelector(".weather img").src = getWeatherImage(
    data.clouds.all,
    data.weather[0].main,
  );
}

btn.addEventListener("click", () => {
  const city = cityName.value.trim();
  if (city) {
    checkWeather(city);
  } else {
    alert("😮 Please enter a city name first.");
  }
});

cityName.addEventListener("keydown", (evt) => {
  if (evt.key === "Enter") {
    const city = cityName.value.trim();
    if (city) {
      checkWeather(city);
    } else {
      alert("😮 Please enter a city name first.");
    }
  }
});

checkWeather("Guwahati");
