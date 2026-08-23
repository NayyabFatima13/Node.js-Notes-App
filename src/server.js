import dotenv from "dotenv";

dotenv.config();

import http from "http";

import {
  getAllNotes,
  createNote,
  getNoteById,
  updateNote,
  deleteNote,
  searchNotes
} from "./services/notesService.js";

import "./events/noteEventListeners.js";
import { logError } from "./utils/logger.js";

const PORT = process.env.PORT;

// ==============================
// PARSE JSON REQUEST BODY
// ==============================
function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const data = body ? JSON.parse(body) : {};
        resolve(data);
      } catch (error) {
        reject(new Error("Invalid JSON"));
      }
    });

    req.on("error", reject);
  });
}

// ==============================
// SEND JSON RESPONSE
// ==============================
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  try {
    // ==============================
    // GET /api/notes
    // ==============================
    if (req.method === "GET" && req.url === "/api/notes") {
      const notes = await getAllNotes();

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify(notes));

      return;
    }

    // ==============================
    // POST /api/notes
    // ==============================
    if (req.method === "POST" && req.url === "/api/notes") {
      const { title, content } = await parseRequestBody(req);

      const note = await createNote(title, content);

      res.writeHead(201, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify(note));

      return;
    }

    // ==============================
    // GET /api/notes/search?q=
    // ==============================
    if (
      req.method === "GET" &&
      req.url.startsWith("/api/notes/search")
    ) {
      const url = new URL(
        req.url,
        `http://${req.headers.host}`
      );

      const query = url.searchParams.get("q");

      const results = await searchNotes(query);

      sendJSON(res, 200, results);

      return;
    }

    // ==============================
    // GET /api/notes/:id
    // ==============================
    if (
      req.method === "GET" &&
      req.url.startsWith("/api/notes/")
    ) {
      const id = req.url.split("/")[3];

      const note = await getNoteById(id);

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify(note));

      return;
    }

    // ==============================
    // PUT /api/notes/:id
    // ==============================
    if (
      req.method === "PUT" &&
      req.url.startsWith("/api/notes/")
    ) {
      const id = req.url.split("/")[3];

      const { title, content } = await parseRequestBody(req);

      const updatedNote = await updateNote(
        id,
        title,
        content
      );

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(JSON.stringify(updatedNote));

      return;
    }

    // ==============================
    // DELETE /api/notes/:id
    // ==============================
    if (
      req.method === "DELETE" &&
      req.url.startsWith("/api/notes/")
    ) {
      const id = req.url.split("/")[3];

      const deletedNote = await deleteNote(id);

      res.writeHead(200, {
        "Content-Type": "application/json"
      });

      res.end(
        JSON.stringify({
          message: "Note deleted successfully",
          note: deletedNote
        })
      );

      return;
    }


    // ==============================
    // 404 NOT FOUND
    // ==============================
    sendJSON(res, 404, {
      message: "Route not found"
    });

  } catch (error) {
    console.error(error);
    
    // Log the error to a file
    await logError(error.message);

    // Note not found
    if (error.message === "Note not found") {
      sendJSON(res, 404, {
        message: error.message
      });

      return;
    }

    // Validation errors
    if (
      error.message === "Title and content are required" ||
      error.message === "Search query is required"
    ) {
      sendJSON(res, 400, {
        message: error.message
      });

      return;
    }

    // Invalid JSON
    if (error.message === "Invalid JSON") {
      sendJSON(res, 400, {
        message: "Invalid JSON request body"
      });

      return;
    }

    // Everything else
    sendJSON(res, 500, {
      message: "Internal server error"
    });
  }

});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});