import { Tool, CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { TerraScopeClient } from "../client.js";
import { HazardArgs } from "../types.js";

export const floodTool: Tool = {
    name: "flood_forecast",
    description: "Fetch rainfall and humidity for flood prediction.",
    inputSchema: {
        type: "object",
        properties: {
            lat: { type: "number" },
            lon: { type: "number" },
            date: { type: "string" }
        },
        required: ["lat", "lon"]
    }
};

export async function handleFlood(client: TerraScopeClient, args: HazardArgs): Promise<CallToolResult> {
    const data: any = await client.fetchWeather(args.lat, args.lon);
    return {
        content: [{
            type: "text",
            text: JSON.stringify({
                type: "flood",
                rainfall_mm: data.rain?.["1h"] || 0,
                humidity: data.main.humidity,
                temperature: data.main.temp - 273.15,
                wind_speed: data.wind.speed,
                pressure: data.main.pressure
            }, null, 2)
        }],
        isError: false
    };
}
