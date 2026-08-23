import path from "path";
import { fileURLToPath } from "url";
import { readJSON, writeJSON } from "../utils/file.js";
import notesEvents from "../events/notesEvents.js";

// ES Modules do not provide __filename and __dirname automatically.
// We create them manually.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create absolute paths for the notes file
const notesFilePath = path.resolve(
  __dirname,
  "..",
  "data",
  "notes.json"
);


// ==============================
// GET ALL NOTES
// ==============================

export async function getAllNotes() {
  const notes = await readJSON(notesFilePath);

  return notes;
}


// ==============================
// CREATE NOTE
// ==============================

export async function createNote(title, content) {

  // Validation
  if (!title || !content) {
    throw new Error("Title and content are required");
  }

  // Read existing notes
  const notes = await readJSON(notesFilePath);


  // Generate new ID
  const newId =
    notes.length > 0
      ? Math.max(...notes.map(note => note.id)) + 1
      : 1;


  // Create new note
  const newNote = {
    id: newId,
    title,
    content,
    createdAt: new Date().toISOString()
  };


  // Add note to array
  notes.push(newNote);


  // Save updated notes
  await writeJSON(notesFilePath, notes);

  notesEvents.emit("noteCreated", newNote);

  // Return created note
  return newNote;
}

// ==============================
// UPDATE NOTE
// ==============================
export async function updateNote(id, title, content) {
  const notes = await readJSON(notesFilePath);

  const noteIndex = notes.findIndex(
    (note) => note.id === Number(id)
  );

  if (noteIndex === -1) {
    throw new Error("Note not found");
  }

  if (!title || !content) {
    throw new Error("Title and content are required");
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title,
    content,
    updatedAt: new Date().toISOString()
  };

  await writeJSON(notesFilePath, notes);

  notesEvents.emit("noteUpdated", notes[noteIndex]);

  return notes[noteIndex];
}


// ==============================
// DELETE NOTE
// ==============================
export async function deleteNote(id) {
  const notes = await readJSON(notesFilePath);

  const noteIndex = notes.findIndex(
    (note) => note.id === Number(id)
  );

  if (noteIndex === -1) {
    throw new Error("Note not found");
  }

  const deletedNote = notes.splice(noteIndex, 1)[0];

  await writeJSON(notesFilePath, notes);

  notesEvents.emit("noteDeleted", deletedNote);

  return deletedNote;
}

// ==============================
// SEARCH NOTES
// ==============================
export async function searchNotes(query) {
  const notes = await readJSON(notesFilePath);

  if (!query) {
    throw new Error("Search query is required");
  }

  const searchTerm = query.toLowerCase();

  const results = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm)
    );
  });

  return results;
}

// ==============================
// GET NOTE BY ID
// ==============================
export async function getNoteById(id) {
  const notes = await readJSON(notesFilePath);

  const note = notes.find(
    (note) => note.id === Number(id)
  );

  if (!note) {
    throw new Error("Note not found");
  }

  return note;
}