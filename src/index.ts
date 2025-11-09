#!/usr/bin/env node
import { loadConfig } from "./config.js";
import { createTerraScopeServer } from "./server.js";
import { startHttpTransport } from "./transport/index.js";

async function main() {
    const config = loadConfig();
    const server = createTerraScopeServer(config.apiKey);
    startHttpTransport(config, server);

}

main();
