import { Tool, CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { TerraScopeClient } from "../client.js";
import { HazardArgs } from "../types.js";

export const wildfireTool: Tool = {
    name: "wildfire_forecast",
    description: "Fetch heat, wind, and humidity for wildfire prediction.",
    inputSchema: {
        type: "object",
        properties: { lat: { type: "number" }, lon: { type: "number" } },
        required: ["lat", "lon"]
    }
};

export async function handleWildfire(client: TerraScopeClient, args: HazardArgs): Promise<CallToolResult> {
    const data: any = await client.fetchWeather(args.lat, args.lon);
    return {
        content: [{
            type: "text",
            text: JSON.stringify({
                type: "wildfire",
                temperature: data.main.temp - 273.15,
                humidity: data.main.humidity,
                wind_speed: data.wind.speed,
                pressure: data.main.pressure
            }, null, 2)
        }],
        isError: false
    };
}
