const axios = require("axios");

async function getWeather() {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=Harare&appid=${process.env.WEATHER_API_KEY}`
    );

    const condition = res.data.weather[0].main.toLowerCase();

    return {
      rain: condition.includes("rain")
    };
  } catch (err) {
    return { rain: false };
  }
}

module.exports = { getWeather };