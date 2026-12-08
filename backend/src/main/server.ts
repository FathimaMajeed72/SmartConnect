import { createServer } from "http";

import app from "./app";
import { env } from "../config/env"; 
import { connectDatabase } from "../config/database";

import { initializeSocketContainer } from "../shared/infrastructure/socket/socket.container";


const httpServer = createServer(app);

initializeSocketContainer(httpServer);

async function startApplication() {
  try {
    await connectDatabase();

    httpServer.listen(env.port, () => {
    console.log(`
      SmartConnect Started
      Server running on ${env.port}
      `);
    });
  } catch (error) {
    console.error("Failed to start application", error);
    process.exit(1);
  }
  
}

startApplication();