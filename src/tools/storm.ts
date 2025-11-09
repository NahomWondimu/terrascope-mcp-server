import { Tool, CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { TerraScopeClient } from "../client.js";
import { HazardArgs } from "../types.js";

export const stormTool: Tool = {
    name: "storm_forecast",
    description: "Fetch wind, pressure, and humidity for storm prediction.",
    inputSchema: {
        type: "object",
        properties: { lat: { type: "number" }, lon: { type: "number" } },
        required: ["lat", "lon"]
    }
};

export async function handleStorm(client: TerraScopeClient, args: HazardArgs): Promise<CallToolResult> {
    const data: any = await client.fetchWeather(args.lat, args.lon);
    return {
        content: [{
            type: "text",
            text: JSON.stringify({
                type: "storm",
                wind_speed: data.wind.speed,
                pressure: data.main.pressure,
                humidity: data.main.humidity,
                temperature: data.main.temp - 273.15
            }, null, 2)
        }],
        isError: false
    };
}
