const apiKey = "zpka_8b3ea647799040709bed4e33c8bd1409_50dced92";

// Function to get weather
async function getWeather() {
  const cityName = document.querySelector("#cityInput").value.trim();
  const resultDiv = document.querySelector("#weatherResult");

  if (!cityName) {
    resultDiv.textContent = "⚠️ Please enter a city name.";
    return;
  }

  try {
    // First API call: get location key
    const locationRes = await fetch(
      `https://dataservice.accuweather.com/locations/v1/cities/search?q=${cityName}&apikey=${apiKey}`
    );
    const locationData = await locationRes.json();

    if (locationData.length === 0) {
      resultDiv.textContent = "❌ City not found.";
      return;
    }

    const locationKey = locationData[0].Key;

    // Second API call: get current conditions
    const weatherRes = await fetch(
      `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}?apikey=${apiKey}`
    );
    const weatherData = await weatherRes.json();

    if (weatherData.length > 0) {
      const current = weatherData[0];
      resultDiv.innerHTML = `
        <h3>${cityName}</h3>
        <p>🌡️ Temperature: <br> ${current.Temperature.Metric.Value} °C</p>
        <p>🌤️ Condition: <br> ${current.WeatherText}</p>
      `;
    } else {
      resultDiv.textContent = "❌ Weather data not available.";
    }
  } catch (error) {
    console.error(error);
    resultDiv.textContent = "⚠️ An error occurred while fetching data.";
  }
}

// Event listener for button
document.querySelector("#searchBtn").addEventListener("click", getWeather);




// const options = {method: 'GET', headers: {Authorization: 'Bearer YOUR_API_KEY'}};

// fetch('https://dataservice.accuweather.com/locations/v1/cities/search?q=%3Cstring%3E', options)
//   .then(response => response.json())
//   .then(response => console.log(response))
//   .catch(err => console.error(err));

// async function weather(city) {
//     const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    
//     try {
//         const weatherResponse = await fetch(apiUrl);
        
//         if (!weatherResponse.ok) {
//             // If the response is not ok (status code 200), log the error message.
//             console.log(`Error: ${weatherResponse.status} - ${weatherResponse.statusText}`);
//             return; // Exit the function early if there's an error
//         }
        
//         const data = await weatherResponse.json();
//         console.log(data);
        
//     } catch (error) {
//         // Catch any error related to the fetch or JSON parsing
//         console.log("Something went wrong:", error);
//     }
// }

// weather("London");
