import { Tool, CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { TerraScopeClient } from "../client.js";
import { HazardArgs } from "../types.js";

export const heatTool: Tool = {
    name: "heat_forecast",
    description: "Fetch temperature and humidity for heat advisory.",
    inputSchema: {
        type: "object",
        properties: { lat: { type: "number" }, lon: { type: "number" } },
        required: ["lat", "lon"]
    }
};

export async function handleHeat(client: TerraScopeClient, args: HazardArgs): Promise<CallToolResult> {
    const data: any = await client.fetchWeather(args.lat, args.lon);
    return {
        content: [{
            type: "text",
            text: JSON.stringify({
                type: "heat",
                temperature: data.main.temp - 273.15,
                humidity: data.main.humidity
            }, null, 2)
        }],
        isError: false
    };
}
