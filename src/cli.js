import {
    createNote,
    getAllNotes,
    updateNote,
    deleteNote,
    searchNotes
} from "./services/notesService.js";

const command = process.argv[2];


async function main() {
    try {
        // ==============================
        // ADD COMMAND
        // ==============================
        if (command === "add") {
            const title = process.argv[3];
            const content = process.argv[4];

            if (!title || !content) {
                console.log(
                    'Usage: node src/cli.js add "Title" "Content"'
                );
                return;
            }

            const note = await createNote(title, content);

            console.log("Note created successfully:");
            console.log(note);

            return;
        }

        // ==============================
        // LIST COMMAND
        // ==============================
        if (command === "list") {
            const notes = await getAllNotes();

            if (notes.length === 0) {
                console.log("No notes found.");
                return;
            }

            console.log("\nNotes:");

            notes.forEach((note) => {
                console.log(
                    `${note.id}. ${note.title} - ${note.content}`
                );
            });

            return;
        }

        // ==============================
        // UPDATE COMMAND
        // ==============================
        if (command === "update") {
            const id = process.argv[3];
            const title = process.argv[4];
            const content = process.argv[5];

            if (!id || !title || !content) {
                console.log(
                    'Usage: node src/cli.js update <id> "Title" "Content"'
                );
                return;
            }

            const note = await updateNote(id, title, content);

            console.log("Note updated successfully:");
            console.log(note);

            return;
        }

        // ==============================
        // DELETE COMMAND
        // ==============================
        if (command === "delete") {
            const id = process.argv[3];

            if (!id) {
                console.log("Usage: node src/cli.js delete <id>");
                return;
            }

            const note = await deleteNote(id);

            console.log("Note deleted successfully:");
            console.log(note);

            return;
        }

        // ==============================
        // SEARCH COMMAND
        // ==============================
        if (command === "search") {
            const query = process.argv[3];

            if (!query) {
                console.log("Usage: node src/cli.js search <query>");
                return;
            }

            const results = await searchNotes(query);

            if (results.length === 0) {
                console.log("No matching notes found.");
                return;
            }

            console.log("\nSearch results:");

            results.forEach((note) => {
                console.log(
                    `${note.id}. ${note.title} - ${note.content}`
                );
            });

            return;
        }

        // ==============================
        // UNKNOWN COMMAND
        // ==============================
        console.log("Unknown command.");

        console.log("\nAvailable commands:");
        console.log('  node src/cli.js add "Title" "Content"');
        console.log("  node src/cli.js list");
        console.log('  node src/cli.js update <id> "Title" "Content"');
        console.log("  node src/cli.js delete <id>");
        console.log("  node src/cli.js search <query>");

    } catch (error) {
        console.error("CLI Error:", error.message);
    }
}

main();