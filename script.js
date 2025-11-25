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

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=P5G48E42GBNUHWAXP8BK3AGRK&contentType=json`

    const response = await fetch(url)
    const json = await response.json()
    return processWeatherData(json)
}


getWeatherData('vrindavan').then((data) => {
    console.log(data)
})