// Guide: 01-api-basics/01d-weather-todo.md (./01d-weather-todo.md)
// API key: https://openweathermap.org/ | https://home.openweathermap.org/api_keys

const apiKey = process.env.WEATHER_API_KEY;

if (!apiKey) {
  console.log("Missing WEATHER_API_KEY!");
  console.log("See 01-api-basics/01d-weather-todo.md for setup steps.");
  console.log(
    "Add WEATHER_API_KEY=your-key-here to your .env file and run again.",
  );
  process.exit(1);
}

const city = "Mumbai";
const url = "";

if (!url) {
  console.log("TODO: Fill in the url variable to fetch weather for", city);
  process.exit(0);
}
