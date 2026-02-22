const apiKey = "YOUR_API_KEY";

async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter a city");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    displayWeather(data);
    getForecast(city);

  } catch (err) {
    alert("Error fetching data");
    console.log(err);
  }
}

function displayWeather(data) {
  document.getElementById("weather-box").classList.remove("hidden");

  document.getElementById("city-name").textContent = data.name;
  document.getElementById("temp").textContent = `🌡️ Temp: ${data.main.temp}°C`;
  document.getElementById("condition").textContent = `☁️ ${data.weather[0].main}`;
  document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").textContent = `🌬️ Wind: ${data.wind.speed} km/h`;

  const iconCode = data.weather[0].icon;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;
  const res = await fetch(url);
  const data = await res.json();

  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "<h3>5-Day Forecast</h3>";

  for (let i = 0; i < data.list.length; i += 8) {
    const day = data.list[i];
    const date = new Date(day.dt_txt).toDateString();
    const temp = day.main.temp;
    const icon = day.weather[0].icon;

    forecastDiv.innerHTML += `
      <div>
        <p>${date}</p>
        <img src="https://openweathermap.org/img/wn/${icon}.png">
        <p>${temp}°C</p>
      </div>
    `;
  }
}

function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(async position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    const res = await fetch(url);
    const data = await res.json();

    displayWeather(data);
    getForecast(data.name);
  });
}

function toggleMode() {
  document.body.classList.toggle("light");
}