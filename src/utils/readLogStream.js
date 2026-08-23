import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFilePath = path.resolve(
  __dirname,
  "..",
  "..",
  "logs",
  "app.log"
);

const readStream = fs.createReadStream(logFilePath);

readStream.on("data", (chunk) => {
  console.log("Chunk received:");

  console.log("Is Buffer:", Buffer.isBuffer(chunk));

  console.log("Chunk size:", chunk.length);

  console.log("Chunk text:");
  console.log(chunk.toString());

  console.log("--------------------");
});

readStream.on("end", () => {
  console.log("Finished reading log file.");
});

readStream.on("error", (error) => {
  console.error("Stream error:", error.message);
});