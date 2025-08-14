async function fetchWeatherData(location, unitGroup) {
    const request = new Request(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next6days?unitGroup=${unitGroup}&key=JPV5JH377CC3V8MYQ9LM7F9S5`, {mode: "cors"});

    try {
        const response = await fetch(request);
        if (!response.ok) {
                throw new Error(`Response Status: ${response.status}`)
            }
            const data = await response.json();
            return data;
    } catch (error) {
        console.error(error.message);
    }
}

function processWeatherData(data) {
    const cityName = data.address;
    const dailyWeatherData = data.days.map(day => {
       return {date: day.datetime, humidity: day.humidity, minTemp: day.tempmin, maxTemp: day.tempmax, conditions:  day.conditions, windDir: day.winddir, windSpeed: day.windspeed, precipType: day.preciptype, precipProb: day.precipprob, sunrise: day.sunrise, sunset: day.sunset, temp: day.temp};
    });
    return {dailyWeatherData, cityName};
}

async function fetchAndProcessWeatherData(location, unitGroup) {
    const data = await fetchWeatherData(location, unitGroup);
    const processedData = processWeatherData(data);
    console.log(processedData);
    return processedData;
}

fetchAndProcessWeatherData("johannesburg", "metric");

(function() {
    const searchBox = document.querySelector("#search");
    const searchError = document.querySelector("#search + span.error");
    const unitGroup = document.querySelector("#unit");
    const searchButton = document.querySelector(".search-button");

    const weatherDisplayScreen = document.createElement("div");
    const DEFAULT_CITY = fetchAndProcessWeatherData("johannesburg", "metric");

searchBox.addEventListener("input", (event) => {
    if (searchBox.validity.valid) {
        searchError.textContent = "";
        searchError.className = "error";
    }
    else {
        showError();
    }
});

searchButton.addEventListener("click", getWeatherDataFromSearch, (event) => {
    if (!searchBox.validity.valid) {
        showError();
        event.preventDefault();
    }
});

async function getWeatherDataFromSearch() {
    const searchValue = searchBox.value;
    const unitValue = unitGroup.value;

    const processedWeatherData = await fetchAndProcessWeatherData(searchValue, unitValue);
        
    updateUI(processedWeatherData);
}

async function displayDefaultCity(cityToDisplay) {
    cityToDisplay = await DEFAULT_CITY;
    updateUI(cityToDisplay);
}

function updateUI(weatherData) {
    resetUI();
    const nameDiv = document.createElement("div");
    const cityName = document.createElement("h1");
    cityName.textContent = weatherData.cityName;
    nameDiv.appendChild(cityName);
    weatherDisplayScreen.appendChild(nameDiv);
    
    document.body.appendChild(weatherDisplayScreen);
}

function resetUI() {
    weatherDisplayScreen.innerHTML = "";
}

function showError() {
    if (searchBox.validity.valueMissing) {
        searchError.textContent = "You need to enter a town or city.";
    } else if (searchBox.validity.tooShort) {
        searchError.textContent = `Your city should be at least ${searchBox.minLength} characters; you entered ${searchBox.value.length}.`;
    }
    searchError.className = "error active";
}

displayDefaultCity();

})();

