import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { TerraScopeClient } from "./client.js";
import { floodTool, handleFlood, wildfireTool, handleWildfire, heatTool, handleHeat, stormTool, handleStorm } from "./tools/index.js";

export function createTerraScopeServer(apiKey: string): Server {
    const server = new Server({ name: "org/terrascope", version: "0.2.0" }, { capabilities: { tools: {} } });
    const client = new TerraScopeClient(apiKey);

    server.setRequestHandler(ListToolsRequestSchema, async () => ({
        tools: [floodTool, wildfireTool, heatTool, stormTool]
    }));

    server.setRequestHandler(CallToolRequestSchema, async (req) => {
        const { name, arguments: args = {} } = req.params;

        switch (name) {
            case "flood_forecast": return await handleFlood(client, args as any);
            case "wildfire_forecast": return await handleWildfire(client, args as any);
            case "heat_forecast": return await handleHeat(client, args as any);
            case "storm_forecast": return await handleStorm(client, args as any);
            default: return { content: [{ type: "text", text: "Unknown tool" }], isError: true };
        }
    });

    return server;
}
