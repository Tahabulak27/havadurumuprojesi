const searchInput = document.querySelector("#seartchInput");
const cityNameEl = document.querySelector(".cityName");
const degreeEl = document.querySelector(".degree");
const descEl = document.querySelector(".desc");

const weatherApi = new WeatherApi();

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        findWeatherInfo();
    }
});

function findWeatherInfo() {
    const cityName = searchInput.value.trim();

    if (!cityName) {
        alert("Lütfen bir şehir adı girin.");
        return;
    }

    weatherApi.getweather(cityName)
        .then((data) => {
            if (data.cod === 200) {
                display(data);
            } else {
                alert("Şehir bulunamadı. Lütfen geçerli bir şehir adı girin.");
            }
        })
        .catch((error) => {
            console.error("Hava durumu bilgisi alınamadı:", error);
            alert("Hava durumu bilgisi alınamadı. Lütfen daha sonra tekrar deneyin.");
        });
}

function display(data) {
    cityNameEl.textContent = data.name;
    degreeEl.textContent = `${Math.round(data.main.temp)}°C`;
    descEl.textContent = data.weather[0].description;
    searchInput.value = "";

    let durumId = data.weather[0].id;
    let isNight = data.weather[0].icon.endsWith("n");

    applyRealisticEffects(durumId, isNight);
}

// --- GERÇEKÇİ EFEKT MOTORU ---
function applyRealisticEffects(durumId, isNight) {
    let container = document.getElementById("weather-effects");
    if (!container) {
        container = document.createElement("div");
        container.id = "weather-effects";
        document.body.prepend(container);
    }
    container.innerHTML = ""; // Eski efektleri temizle
    document.body.className = "";
    if (isNight) document.body.classList.add("night");

    if (durumId === 800) {
        document.body.classList.add("sunny");
        if (!isNight) {
            let sun = document.createElement("div");
            sun.className = "real-sun";
            container.appendChild(sun);
        } else {
            let moon = document.createElement("div");
            moon.className = "real-moon";
            container.appendChild(moon);
            createStars(container);
        }
    } 
    else if (durumId >= 200 && durumId < 600) {
        document.body.classList.add("rainy");
        createRain(container);
    } 
    else if (durumId >= 600 && durumId < 700) {
        document.body.classList.add("snowy");
        createSnow(container);
    } 
    else {
        document.body.classList.add("cloudy");
        createClouds(container, isNight);
    }
}

function createRain(container) {
    for (let i = 0; i < 150; i++) {
        let drop = document.createElement("div");
        drop.className = "rain-drop";
        drop.style.left = Math.random() * 100 + "vw";
        drop.style.animationDuration = (Math.random() * 0.4 + 0.2) + "s";
        drop.style.animationDelay = Math.random() * 2 + "s";
        container.appendChild(drop);
    }
}

function createSnow(container) {
    for (let i = 0; i < 100; i++) {
        let flake = document.createElement("div");
        flake.className = "snow-flake";
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.width = Math.random() * 5 + 3 + "px";
        flake.style.height = flake.style.width;
        flake.style.animationDuration = (Math.random() * 3 + 2) + "s";
        flake.style.animationDelay = Math.random() * 5 + "s";
        flake.style.opacity = Math.random();
        container.appendChild(flake);
    }
}

function createStars(container) {
    for (let i = 0; i < 100; i++) {
        let star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.animationDuration = (Math.random() * 2 + 1) + "s";
        star.style.animationDelay = Math.random() * 2 + "s";
        container.appendChild(star);
    }
}

function createClouds(container, isNight) {
    for (let i = 0; i < 6; i++) {
        let cloud = document.createElement("div");
        cloud.className = "real-cloud";
        cloud.style.left = Math.random() * 80 + "vw";
        cloud.style.top = Math.random() * 40 + "vh";
        cloud.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        cloud.style.opacity = isNight ? 0.1 : 0.4;
        cloud.style.animationDuration = (Math.random() * 10 + 10) + "s";
        cloud.style.animationDelay = Math.random() * -5 + "s";
        container.appendChild(cloud);
    }
}