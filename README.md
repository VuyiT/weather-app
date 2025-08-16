# weather-app
Use this weather app to see a 7-day weather forecast of any town or city of your choice around the world.

# Project Overview
- This is an api based project
- It uses JavaScript promises in the form of async functions to fetch weather data from the visual crossing weather api
- I opted for only async and await rather than .then because I find it more robust
- All the weather results are dynamically created through the use of dom manipulation
- I used an IIFE as the project is done only in one javascript page

# Features
- Enter a town or city, and unit group of your choice on the search form
- You will be able to see the current temperature of your city
- You will also be able to see the min and max temperatures, and conditions for the next 7 days starting from the current day
- There is also a comprehensive weather data table for the current day by default
- If you click on any of the weekdays, their tables also show up and replace the current one
- Johannesburg is the default city 

## Live Demo
[Weather Forecast App](https://vuyit.github.io/weather-app/)