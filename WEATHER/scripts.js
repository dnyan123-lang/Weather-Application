async function getWeatherData(){
    const cityNAme = document.querySelector("#cityInput").value.trim();
    
    if (!cityNAme) return;

    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityNAme}&units=metric&appid=ca018df54353f065aaed7d802825b8be`);
        const data = await res.json();
        renderData(data);
    } catch (error) {
        document.querySelector("#dataResult").innerHTML = `<p class="error-msg">Network error. Try again later.</p>`;
    }
    
    document.querySelector("#cityInput").value = '';
}

function renderData(data){
    const container = document.querySelector("#dataResult");

    if (data.cod !== 200) {
        container.innerHTML = `<p class="error-msg">City not found. Try another city!</p>`;
        return;
    }

    updateBackground(data.weather[0].main, data.weather[0].description);

    document.querySelector("#greeting").innerText = `${data.name}`;

    container.innerHTML = `
        <div class="location">${data.name}, ${data.sys.country}</div>
        <div class="main-temp">${Math.round(data.main.temp)}°C</div>
        
        <div class="weather-desc-box">
            <span>${data.weather[0].description}</span>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        </div>

        <div class="details-grid">
            <div class="detail-card">
                <div class="label">Feels Like</div>
                <div class="val">${Math.round(data.main.feels_like)}°C</div>
            </div>
            <div class="detail-card">
                <div class="label">Humidity</div>
                <div class="val">${data.main.humidity}%</div>
            </div>
            <div class="detail-card">
                <div class="label">Wind</div>
                <div class="val">${data.wind.speed} m/s</div>
            </div>
        </div>
    `;
}

function updateBackground(weatherMain, weatherDesc) {
    const main = weatherMain.toLowerCase();
    const desc = weatherDesc.toLowerCase();
    let imgUrl = "";

    if (desc.includes("overcast")) {
        imgUrl = "./assets/overcast.avif";
    } else if (main.includes("clear")) {
        imgUrl = "./assets/clear.avif";
    } else if (main.includes("cloud")) {
        imgUrl = "./assets/cloud.avif";
    } else if (main.includes("rain") || main.includes("drizzle")) {
        imgUrl = "./assets/rain.avif";
    } else if (main.includes("thunderstorm")) {
        imgUrl = "./assets./thunderstorm.jpg";
    } else if (main.includes("snow")) {
        imgUrl = "./assets/snow.jpg";
    } else {
        imgUrl = "./assets/sunny.avif";
    }

    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url('${imgUrl}')`;
}

document.querySelector("#cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeatherData();
    }
});