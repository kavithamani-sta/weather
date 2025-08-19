
const form = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");


const apiKey = "074e3b8c3f1eb766932b3928f558523d";

// Listen for form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent page refresh

  const city = cityInput.value.trim(); // get input
  if (city === "") {
    card.innerHTML = `<p class="errorDisplay">⚠ Please enter a city name</p>`;
    return;
  }


  card.innerHTML = `<p>please wait</p>`;

  try {
    
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("Enter the correct city name");
    }

        const data = await response.json();

  
    displayWeather(data);

  } catch (error) {
    card.innerHTML = `<p class="errorDisplay">${error.message}</p>`;
  }
});


function displayWeather(data) {
  const weatherEmoji = getWeatherEmoji(data.weather[0].main);

  card.innerHTML = `
    <h1 class="cityDisplay">${data.name}, ${data.sys.country}</h1>
    <p class="tempDisplay">🌡 ${data.main.temp.toFixed(1)} °C</p>
    <p class="descDisplay">${data.weather[0].description}</p>
    <p class="humidityDisplay">💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬 Wind: ${data.wind.speed} m/s</p>
    <p class="weatherEmoji">${weatherEmoji}</p>
  `;
}

// Function to show emoji based on weather
function getWeatherEmoji(main) {
  switch (main.toLowerCase()) {
    case "clear": return "☀️";
    case "clouds": return "☁️";
    case "rain": return "🌧️";
    case "drizzle": return "🌦️";
    case "thunderstorm": return "⛈️";
    case "snow": return "❄️";
    case "mist":
    case "fog": return "🌫️";
    default: return "🌍";
  }
}
