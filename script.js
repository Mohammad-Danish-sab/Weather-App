const input = document.getElementById("input");
const cityName = document.getElementById("cityName");
const button = document.getElementById("button");
const temp = document.getElementById("temp");

button.addEventListener("click", () => {
  const city = input.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  getWeather(city);
});

async function getWeather(city) {
  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert("City not found. Please enter a valid city name.");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherResponse.json();

    const temperature = weatherData.current_weather.temperature;

    cityName.textContent = `${name}, ${country}`;
    temp.textContent = `${temperature}°C`;
  } catch (error) {
    console.log("Error:", error);
    alert("Something went wrong. Please try again later.");
  }
}
