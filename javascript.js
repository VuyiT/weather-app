async function fetchWeatherData(location, unitGroup) {
    const request = new Request(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next6days?unitGroup=${unitGroup}&key=JPV5JH377CC3V8MYQ9LM7F9S5`, {mode: "cors"});

    try {
        const response = await fetch(request);
        if (!response.ok) {
                throw new Error(`Response Status: ${response.status}`)
            }
            const json = await response.json();
            return json;
    } catch (error) {
        console.error(error.message);
    }
}

function processWeatherData(json) {
    const cityName = json.address;
    const processedData = json.days.map(day => {
       return {date: day.datetime, humidity: day.humidity, minTemp: day.tempmin, maxTemp: day.tempmax, conditions:  day.conditions, windDir: day.winddir, windSpeed: day.windspeed, precipType: day.preciptype, precipProb: day.precipprob, sunrise: day.sunrise, sunset: day.sunset, temp: day.temp};
    });
    return {processedData, cityName};
}

async function fetchWeatherDataAndProcess(location, unitGroup) {
    const json = await fetchWeatherData(location, unitGroup);
    const processedJson = processWeatherData(json);
    return processedJson;
}

fetchWeatherDataAndProcess("johannesburg", "metric");

(function() {
    const searchBox = document.querySelector("#search");
    const searchError = document.querySelector("#search + span.error");
    const unitGroup = document.querySelector("#unit");
    const searchButton = document.querySelector(".search-button");

    async function fetchWeatherDataFromSearch() {
    const searchValue = searchBox.value;
    const unitValue = unitGroup.value;
        const json = await fetchWeatherData(searchValue, unitValue);
        const processedJson = processWeatherData(json);
        console.log(processedJson);
}

searchBox.addEventListener("input", (event) => {
    if (searchBox.validity.valid) {
        searchError.textContent = "";
        searchError.className = "error";
    }
    else {
        showError();
    }
});

searchButton.addEventListener("click", fetchWeatherDataFromSearch, (event) => {
    if (!searchBox.validity.valid) {
        showError();
        event.preventDefault();
    }
});

function showError() {
    if (searchBox.validity.valueMissing) {
        searchError.textContent = "You need to enter a town or city.";
    } else if (searchBox.validity.tooShort) {
        searchError.textContent = `Your city should be at least ${searchBox.minLength} characters; you entered ${searchBox.value.length}.`;
    }
    searchError.className = "error active";
}
})();
