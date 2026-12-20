
// GET STARTED BUTTON
let btn_getstart = document.querySelector(".mainbox1 button");
let mainbox2 = document.querySelector(".mainbox2");

btn_getstart.addEventListener("click", () => {
    mainbox2.style.zIndex = "2";
});

// SELECT HTML ELEMENTS
const button = document.querySelector(".search-btn");
const cityInput = document.getElementById("City");

let description = document.querySelector(".desc p");
let cityname = document.querySelector(".temp .city-name");
let temp = document.querySelector(".temp .city-temp");
let wind = document.querySelector(".city-wind");
let humidity = document.querySelector(".city-humidity");

// WEATHER API FUNCTION
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://weather-api167.p.rapidapi.com/api/weather/current?place=${encodeURIComponent(city)}&units=metric&lang=en&mode=json`;

    const options = {
        method: "GET",
        headers: {
            "x-rapidapi-key": "7b641d3662msh29c39a3a6d1a7d2p14dd5djsn740a02230fb3",
            "x-rapidapi-host": "weather-api167.p.rapidapi.com",
            "Accept": "application/json"
        }
    };

    try {

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error("Weather data not found");
        }

        const result = await response.json();

        console.log(result);

        // DISPLAY WEATHER DATA

        cityname.innerText = result.name;

        temp.innerText = Math.round(result.main.temprature) + "°C";

        description.innerText = result.weather[0].description;

        wind.innerText = result.wind.speed + " m/s";

        humidity.innerText = result.main.humidity + "%";
        // console.log("FULL RESPONSE:", result);
        // console.log("MAIN:", result.main);
        // console.log("CURRENT:", result.current);
        // console.log("DATA:", result.data);

    }
    catch (error) {
        console.log(error);
        alert("Unable to get weather details");
    }
}

// SEARCH BUTTON CLICK
button.addEventListener("click", getWeather);

// PRESS ENTER TO SEARCH
cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});