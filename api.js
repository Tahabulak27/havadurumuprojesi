class WeatherApi {
    constructor() {
        this.baseUrl = "https://api.openweathermap.org/data/2.5/weather";
        this.Apikey = "57ee3a326a0f5b03916a611bcfeec661";
    }
    getweather(cityName) {
        return new Promise((resolve, reject) => {
            fetch(`${this.baseUrl}?q=${cityName}&appid=${this.Apikey}&units=metric&lang=tr`)
                .then(response => response.json())
                .then(data => resolve(data))
                .catch(error => reject(error));
        })
    }
}   