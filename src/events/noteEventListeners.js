import notesEvents from "./notesEvents.js";
import { writeLog } from "../utils/logger.js";

// ==============================
// NOTE CREATED
// ==============================
notesEvents.on("noteCreated", async (note) => {
  const message =
    `Note created: ${note.id} - ${note.title}`;

  console.log(`[EVENT] ${message}`);

  await writeLog("info", message);
});

// ==============================
// NOTE UPDATED
// ==============================
notesEvents.on("noteUpdated", async (note) => {
  const message =
    `Note updated: ${note.id} - ${note.title}`;

  console.log(`[EVENT] ${message}`);

  await writeLog("info", message);
});

// ==============================
// NOTE DELETED
// ==============================
notesEvents.on("noteDeleted", async (note) => {
  const message =
    `Note deleted: ${note.id} - ${note.title}`;

  console.log(`[EVENT] ${message}`);

  await writeLog("info", message);
});
