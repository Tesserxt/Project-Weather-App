// function getWeatherData(city) {

//     const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=P5G48E42GBNUHWAXP8BK3AGRK&contentType=json`

//     return fetch(url)
//         .then((response) => {
//             return response.json()
//         })
//         .then(data => {
//             return data;
//         })
// }
function render(data) {
    document.getElementById("result").innerHTML = `
        <h2>${data.location}</h2>
        <p>Temperature: ${data.temperature}</p>
        <p>Humidity: ${data.humidity}</p>
        <p>Conditions: ${data.conditions}</p>
        <p>Windspeed: ${data.windSpeed}</p>
    `;
}

function processWeatherData(json) {
    return {
        location: json.resolvedAddress,
        temperature: json.currentConditions.temp,
        humidity: json.currentConditions.humidity,
        conditions: json.currentConditions.conditions,
        windSpeed: json.currentConditions.windspeed
    };
}

async function getWeatherData(city) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=P5G48E42GBNUHWAXP8BK3AGRK&contentType=json`;

    try {
        const response = await fetch(url);
        const json = await response.json();
        return processWeatherData(json);

    } catch (error) {
        console.error("Error fetching data: ", error);
        throw error;
    }
}

const loadingDiv = document.getElementById("loading");
const resultDiv = document.getElementById("result");

document.getElementById('searchBtn').addEventListener("click", async () => {

    const city = document.getElementById("cityInput").value.trim();
    console.log(city)
    

    // show loader
    loadingDiv.classList.remove("hidden");
    resultDiv.innerHTML = "";

    try {
        const data = await getWeatherData(city);
        render(data);
    } catch {
        resultDiv.innerHTML = "Couldn't fetch weather data.";
    }

    // hide loader
    loadingDiv.classList.add("hidden");
});
