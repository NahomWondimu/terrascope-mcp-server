import fetch from "node-fetch";

export class TerraScopeClient {
    private apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async fetchWeather(lat: number, lon: number) {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}`
        );
        if (!res.ok) throw new Error(`Weather API failed: ${res.status}`);
        return res.json();
    }
}
