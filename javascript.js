(function() {
    const searchBox = document.querySelector("#search");
    const searchError = document.querySelector("#search + span.error");
    const unitGroup = document.querySelector("#unit");
    const searchButton = document.querySelector(".search-button");
    const weatherDisplayScreen = document.createElement("div");
    const DEFAULT_CITY = fetchAndProcessWeatherData("johannesburg", "metric");
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];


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
    nameDiv.classList = "name-div";
    const cityName = document.createElement("h1");
    cityName.classList = "city-name";
    cityName.textContent = weatherData.cityName;
    nameDiv.appendChild(cityName);
    weatherDisplayScreen.appendChild(nameDiv);

    const tempDivHeading = document.createElement("p");
    tempDivHeading.classList = "temp-div-heading";
    tempDivHeading.textContent = "Current";
    weatherDisplayScreen.appendChild(tempDivHeading);

    const tempDiv = document.createElement("div");
    tempDiv.classList = "temp-div";
    const currentTemp = document.createElement("h2");
    currentTemp.classList = "current-temp";
    currentTemp.textContent = weatherData.dailyWeatherData[0].temp;
    const unitChosen = document.createElement("h3");
    unitChosen.classList = "unit-chosen";
    if (unitGroup.value === "metric") {
        unitChosen.textContent = "\u00b0C";
    } else {
        unitChosen.textContent = "\u00b0F";
    }
    tempDiv.append(currentTemp, unitChosen);
    weatherDisplayScreen.appendChild(tempDiv);
    
    const dailyTemps = document.createElement("div");
    dailyTemps.classList = "daily-temps";
    const dailyWeatherDataDiv = document.createElement("div");
    dailyWeatherDataDiv.classList = "daily-weather-data-div";

    weatherData.dailyWeatherData.forEach(day => {
        const dailyTempDiv = document.createElement("div");
        dailyTempDiv.classList = "daily-temp-div";
        const weekDay = document.createElement("h3");
        weekDay.classList = "week-day";
        weekDay.textContent = dayNames[new Date(day.date).getDay()];
        const weatherCondition = document.createElement("p");
        weatherCondition.classList = "weather-condition";
        weatherCondition.textContent = day.conditions;
        const maxMinTemp = document.createElement("p");
        maxMinTemp.classList = "max-min-temp";
        maxMinTemp.textContent = `${day.minTemp}  |  ${day.maxTemp}`;
        dailyTempDiv.append(weekDay, weatherCondition, maxMinTemp);
        dailyTemps.appendChild(dailyTempDiv);


        const table = document.createElement("table");
        table.classList = "table";
        const tableCaption = document.createElement("caption");
        tableCaption.classList = "caption";
        tableCaption.textContent = `${dayNames[new Date(day.date).getDay()]}'s Weather Condition`;
        table.appendChild(tableCaption);

        const humidityRow = document.createElement("tr");
        const humidityHeading = document.createElement("th");
        humidityHeading.textContent = "Humidity";
        const humidityValue = document.createElement("td");
        humidityValue.textContent = day.humidity;
        humidityRow.append(humidityHeading, humidityValue);
        table.appendChild(humidityRow);

        const minTempRow = document.createElement("tr");
        const minTempHeading = document.createElement("th");
        minTempHeading.textContent = "Min Temperature";
        const minTempValue = document.createElement("td");
        minTempValue.textContent = day.minTemp;
        minTempRow.append(minTempHeading, minTempValue);
        table.appendChild(minTempRow);

        const maxTempRow = document.createElement("tr");
        const maxTempHeading = document.createElement("th");
        maxTempHeading.textContent = "Max Temperature";
        const maxTempValue = document.createElement("td");
        maxTempValue.textContent = day.maxTemp;
        maxTempRow.append(maxTempHeading, maxTempValue);
        table.appendChild(maxTempRow);

        const conditionsRow = document.createElement("tr");
        const conditionsHeading = document.createElement("th");
        conditionsHeading.textContent = "Weather Conditions";
        const conditionsValue = document.createElement("td");
        conditionsValue.textContent = day.conditions;
        conditionsRow.append(conditionsHeading, conditionsValue);
        table.appendChild(conditionsRow);

        const windDirRow = document.createElement("tr");
        const windDirHeading = document.createElement("th");
        windDirHeading.textContent = "Wind Direction";
        const windDirValue = document.createElement("td");
        windDirValue.textContent = day.windDir;
        windDirRow.append(windDirHeading, windDirValue);
        table.appendChild(windDirRow);

        const windSpeedRow = document.createElement("tr");
        const windSpeedHeading = document.createElement("th");
        windSpeedHeading.textContent = "Wind Speed";
        const windSpeedValue = document.createElement("td");
        windSpeedValue.textContent = day.windSpeed;
        windSpeedRow.append(windSpeedHeading, windSpeedValue);
        table.appendChild(windSpeedRow);

        const precipTypeRow = document.createElement("tr");
        const precipTypeHeading = document.createElement("th");
        precipTypeHeading.textContent = "Precip Type";
        const precipTypeValue = document.createElement("td");
        if (day.precipType === null) {
            precipTypeValue.textContent = "None";
        }
        else {
            precipTypeValue.textContent = day.precipType;
        }
        precipTypeRow.append(precipTypeHeading, precipTypeValue);
        table.appendChild(precipTypeRow);

        const precipProbRow = document.createElement("tr");
        const precipProbHeading = document.createElement("th");
        precipProbHeading.textContent = "Precip Probability";
        const precipProbValue = document.createElement("td");
        precipProbValue.textContent = `${day.precipProb}%`;
        precipProbRow.append(precipProbHeading, precipProbValue);
        table.appendChild(precipProbRow);

        const sunTimeRow = document.createElement("tr");
        const sunTimeHeading = document.createElement("th");
        sunTimeHeading.textContent = "Sunrise/ Sunset";
        const sunTimeValue = document.createElement("td");
        sunTimeValue.textContent = `${day.sunrise}/ ${day.sunset}`;
        sunTimeRow.append(sunTimeHeading, sunTimeValue);
        table.appendChild(sunTimeRow);

        if (weatherData.dailyWeatherData.indexOf(day) === 0) {
            dailyWeatherDataDiv.appendChild(table);
        }

        dailyTempDiv.addEventListener("click", () => {
            dailyWeatherDataDiv.innerHTML = "";
                dailyWeatherDataDiv.appendChild(table);
    });
    });
    weatherDisplayScreen.appendChild(dailyTemps);
    weatherDisplayScreen.appendChild(dailyWeatherDataDiv);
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

