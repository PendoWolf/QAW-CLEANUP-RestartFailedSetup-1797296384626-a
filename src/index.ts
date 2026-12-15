import { init, shutdown } from "pendo-server-sdk";
import { createApp } from "./app.js";

// Pendo Agent Analytics: records the Tripwise Assistant's conversations. Set PENDO_DISABLED=true to turn it off.
init({
  apiKey: "50f89b12-5c83-4f7e-bf50-9950451ca624",
  agentId: "sgOCbujyp5yqDT0eNv3Zu-Ra9Ko",
  endpoint: "https://app.pendo-dev.pendo-dev.com",
  autoPatch: true,
});

const port = Number(process.env.PORT) || 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

createApp(corsOrigin).listen(port, () => {
  console.log(`Tripwise API on port ${port}, allowing ${corsOrigin}`);
});

/** Sends the Pendo events still buffered before the process exits. */
async function stop(): Promise<void> {
  await shutdown();
  process.exit(0);
}
process.on("SIGINT", () => void stop());
process.on("SIGTERM", () => void stop());
