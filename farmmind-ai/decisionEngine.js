const { getWeather } = require("./weather");

async function processMessage(phone, message) {
  const msg = message.toLowerCase();

  if (msg.includes("start")) {
    return "Welcome to FarmMind AI 🌱\nWhat crop are you planning to grow?";
  }

  if (msg.includes("maize")) {
    const weather = await getWeather();

    if (!weather.rain) {
      return `
⚠️ FARM ADVICE

Do NOT plant maize yet.

Reason:
Rainfall is not stable.

Profit Insight:
Waiting improves yield success rate.
      `;
    }

    return `
✅ FARM ADVICE

Good time to plant maize.

Action:
Start planting now.

Profit Insight:
Conditions are favorable for strong yield.
    `;
  }

  return "Tell me your crop and I will guide your farming decision 🌱";
}

module.exports = { processMessage };