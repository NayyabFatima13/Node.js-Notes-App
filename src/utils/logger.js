import fs from "fs/promises";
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

// ==============================
// WRITE LOG
// ==============================
export async function writeLog(level, message) {
  const timestamp = new Date().toISOString();

  const logMessage =
    `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;

  await fs.appendFile(logFilePath, logMessage, "utf8");
}

// ==============================
// INFO LOG
// ==============================
export async function logInfo(message) {
  await writeLog("info", message);
}

// ==============================
// ERROR LOG
// ==============================
export async function logError(message) {
  await writeLog("error", message);
}