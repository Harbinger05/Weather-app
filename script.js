
async function updateWeather(lat, lon) {

    const url = `https://api.open-meteo.com/v1/forecast?
latitude=${lat}
&longitude=${lon}
&current_weather=true
&hourly=temperature_2m,apparent_temperature,relativehumidity_2m,precipitation,windspeed_10m,winddirection_10m,weathercode
&daily=temperature_2m_max,temperature_2m_min,weathercode
&timezone=auto`

    // Getting the weather
    const res = await fetch(url);
    const data = await res.json();

    console.log(data);

    // Updating the temperature
    document.querySelector('.temp__temp').innerText = data.current_weather.temperature + "°"

    // Updating the current temp icon
    document.querySelector('.temp__logo').src = getWeatherIcon(data.current_weather.weathercode)

    // Updating the current date
    const currentDate = new Date()

    const options = {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }

    document.querySelector('.date__info').innerText = currentDate.toLocaleDateString('en-US', options)

    // Updating current weather stats
    document.querySelector('.feels-like').innerText = data.current_weather.temperature + " °"
    document.querySelector('.humidity').innerText = data.hourly.relativehumidity_2m[0] + " %"
    document.querySelector('.wind').innerText = data.hourly.windspeed_10m[0] + " km/h"
    document.querySelector('.rain').innerText = data.hourly.precipitation[0] + " mm"


    // Updating daily forecast
    const dailyForecastItems = document.querySelectorAll('.daily-forecast__item')

    for (let i = 0; i < dailyForecastItems.length; i++) {

        // Updating temp max
        dailyForecastItems[i].querySelector('.temp-max').innerText = Math.round(data.daily.temperature_2m_max[i]) + "°"

        // updating temp min
        dailyForecastItems[i].querySelector('.temp-min').innerText = Math.round(data.daily.temperature_2m_min[i]) + "°"

        // Updating the weather icon
        const icon = getWeatherIcon(data.daily.weathercode[i]);
        dailyForecastItems[i].querySelector("img").src = icon;
    }

    // updating the hourly forecast
    updateHourlyForecast(data)

}

updateWeather(52.52, 13.41);

// Getting the Hourly forecast
function updateHourlyForecast(data) {
    const hourlyForecastItems = document.querySelectorAll('.hourly-forecast__item')

    for (let i = 0; i < hourlyForecastItems.length; i++) {

        const hourItem = hourlyForecastItems[i]

        const time = new Date(data.hourly.time[i]);
        const hour = time.getHours();
        const temp = Math.round(data.hourly.temperature_2m[i]);

        hourItem.querySelector(".hour-time").innerText = `${hour}: 00`;
        hourItem.querySelector(".hour-temp").innerText = `${temp}°`;
        hourItem.querySelector("img").src = getWeatherIcon(data.hourly.weathercode[i])
    }
}

// Search functionality
document.querySelector('.input__btn').addEventListener('click', handleSearch);

async function handleSearch() {
    const input = document.querySelector('.input__search').value.trim();

    if (!input) return;

    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${input}`);
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        return;
    }

    const place = geoData.results[0];
    const lat = place.latitude;
    const lon = place.longitude;

    document.querySelector(".country__info").innerText = `${place.name}, ${place.country}`;

    updateWeather(lat, lon);
}

function getWeatherIcon(code) {
    if (code === 0) return "images/icon-sunny.webp";
    if (code === 1 || code === 2 || code === 3) return "images/icon-partly-cloudy.webp";
    if (code === 45 || code === 48) return "images/icon-fog.webp";
    if (code === 51 || code === 53 || code === 55) return "images/icon-drizzle.webp";
    if (code === 61 || code === 63 || code === 65) return "images/icon-rain.webp";
    if (code === 71 || code === 73 || code === 75) return "images/icon-snow.webp";
    if (code === 95 || code === 96 || code === 99) return "images/icon-storm.webp";

    // fallback
    return "images/icon-partly-cloudy.webp";
}


// Showing the drop down menu
const unitBtn = document.querySelector('.header__units-btn')
const unitsDropDown = document.querySelector('.unit__drop-down')

unitBtn.addEventListener("click", () => {
    unitsDropDown.classList.toggle('--show-units')
})




