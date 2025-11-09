export interface HazardArgs {
    lat: number;
    lon: number;
    date?: string;
}

export interface WeatherData {
    type: string;
    temperature?: number;
    humidity?: number;
    wind_speed?: number;
    pressure?: number;
    rainfall_mm?: number;
}
