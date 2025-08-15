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
    const cityName = document.createElement("h1");
    cityName.textContent = weatherData.cityName;
    nameDiv.appendChild(cityName);
    weatherDisplayScreen.appendChild(nameDiv);

    const tempDiv = document.createElement("div");
    const currentTemp = document.createElement("h2");
    currentTemp.textContent = weatherData.dailyWeatherData[0].temp;
    const celcius = document.createElement("h3");
    celcius.textContent = "\u00b0C"
    const ferenheit = document.createElement("h3");
    ferenheit.textContent = "\u00b0F"
    tempDiv.appendChild(currentTemp);
    tempDiv.appendChild(celcius);
    tempDiv.appendChild(ferenheit)
    weatherDisplayScreen.appendChild(tempDiv);
    
    const dailyTemps = document.createElement("div");
    const dailyWeatherDataDiv = document.createElement("div");

    weatherData.dailyWeatherData.forEach(day => {
        const dailyTempDiv = document.createElement("div");
        const weekDay = document.createElement("h3");
        weekDay.textContent = dayNames[new Date(day.date).getDay()];
        const weatherCondition = document.createElement("p");
        weatherCondition.textContent = day.conditions;
        const maxMinTemp = document.createElement("p");
        maxMinTemp.textContent = `${day.maxTemp} | ${day.minTemp}`;
        dailyTempDiv.append(weekDay, weatherCondition, maxMinTemp);
        dailyTemps.appendChild(dailyTempDiv);


        const table = document.createElement("table");
        const tableCaption = document.createElement("caption");
        tableCaption.textContent = `${dayNames[new Date(day.date).getDay()]}'s weather Condtions`;
        table.appendChild(tableCaption);

        const humidityRow = document.createElement("tr");
        const humidityHeading = document.createElement("th");
        humidityHeading.textContent = "Humidity";
        const humidityValue = document.createElement("p");
        humidityValue.textContent = day.humidity;
        humidityRow.append(humidityHeading, humidityValue);
        table.appendChild(humidityRow);

        const minTempRow = document.createElement("tr");
        const minTempHeading = document.createElement("th");
        minTempHeading.textContent = "Min Temperature";
        const minTempValue = document.createElement("p");
        minTempValue.textContent = day.minTemp;
        minTempRow.append(minTempHeading, minTempValue);
        table.appendChild(minTempRow);

        const maxTempRow = document.createElement("tr");
        const maxTempHeading = document.createElement("th");
        maxTempHeading.textContent = "Max Temperature";
        const maxTempValue = document.createElement("p");
        maxTempValue.textContent = day.maxTemp;
        maxTempRow.append(maxTempHeading, maxTempValue);
        table.appendChild(maxTempRow);

        const conditionsRow = document.createElement("tr");
        const conditionsHeading = document.createElement("th");
        conditionsHeading.textContent = "Weather Conditions";
        const conditionsValue = document.createElement("p");
        conditionsValue.textContent = day.conditions;
        conditionsRow.append(conditionsHeading, conditionsValue);
        table.appendChild(conditionsRow);

        const windDirRow = document.createElement("tr");
        const windDirHeading = document.createElement("th");
        windDirHeading.textContent = "Wind Direction";
        const windDirValue = document.createElement("p");
        windDirValue.textContent = day.windDir;
        windDirRow.append(windDirHeading, windDirValue);
        table.appendChild(windDirRow);

        const windSpeedRow = document.createElement("tr");
        const windSpeedHeading = document.createElement("th");
        windSpeedHeading.textContent = "Wind Speed";
        const windSpeedValue = document.createElement("p");
        windSpeedValue.textContent = day.windSpeed;
        windSpeedRow.append(windSpeedHeading, windSpeedValue);
        table.appendChild(windSpeedRow);

        const precipTypeRow = document.createElement("tr");
        const precipTypeHeading = document.createElement("th");
        precipTypeHeading.textContent = "Precip Type";
        const precipTypeValue = document.createElement("p");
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
        const precipProbValue = document.createElement("p");
        precipProbValue.textContent = `${day.precipProb}%`;
        precipProbRow.append(precipProbHeading, precipProbValue);
        table.appendChild(precipProbRow);

        const sunTimeRow = document.createElement("tr");
        const sunTimeHeading = document.createElement("th");
        sunTimeHeading.textContent = "Sunrise/ Sunset";
        const sunTimeValue = document.createElement("p");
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

