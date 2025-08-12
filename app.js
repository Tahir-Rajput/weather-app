const apiKey = 'd3304e48726a369ef1c1a136e4d6b09e';
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

// https://api.openweathermap.org/data/2.5/weather?q=muridke&appid=d3304e48726a369ef1c1a136e4d6b09e&units=metric



async function checkWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`)

    if (response.status == 404) {
        document.querySelector(".wrong").style.display = 'block'
        document.querySelector(".weather").style.display = 'none'
    }
    else {
        const data = await response.json()
        console.log(data)

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.floor(data.main.temp) + '°C';
        document.querySelector(".humidity").innerHTML = data.main.humidity + '%';
        document.querySelector(".wind").innerHTML = data.wind.speed + 'Km/h';
        const img = document.querySelector(".myImg")

        if (data.weather[0].main == 'Clouds') {
            img.src = 'images/clouds.png'
        }
        else if (data.weather[0].main == 'Clear') {
            img.src = 'images/clear.png'
        }
        else if (data.weather[0].main == 'Drizzle') {
            img.src = 'images/drizzle.png'
        }
        else if (data.weather[0].main == 'Mist') {
            img.src = 'images/mist.png'
        }
        else if (data.weather[0].main == 'Rain') {
            img.src = 'images/rain.png'
        }

        document.querySelector(".weather").style.display = "block"
        document.querySelector(".error").style.display = 'none'

    }

}


const btn = document.querySelector(".btn")
const input = document.querySelector(".input")

btn.addEventListener("click", function () {
    checkWeather(input.value)

    input.value = ''
})








