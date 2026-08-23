# Notes CLI + REST API using Node.js

A Node.js Notes Management application that provides both a **Command Line Interface (CLI)** and a **REST API** for creating, reading, updating, deleting, and searching notes.

The project is built using Node.js core APIs and demonstrates important backend concepts including:

- ES Modules
- `process.argv`
- Environment variables
- `dotenv`
- `path`
- `fs.promises`
- JSON file storage
- Manual HTTP routing
- Manual JSON request-body parsing
- REST API design
- Validation and error handling
- EventEmitter
- Application logging
- Streams and Buffers
- Nodemon development workflow

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [CLI Usage](#cli-usage)
- [REST API](#rest-api)
- [API Endpoints](#api-endpoints)
- [Request Examples](#request-examples)
- [Error Handling](#error-handling)
- [EventEmitter](#eventemitter)
- [Application Logging](#application-logging)
- [Streams and Buffers](#streams-and-buffers)
- [Data Storage](#data-storage)
- [Architecture](#architecture)
- [Development Scripts](#development-scripts)
- [Git and Environment Files](#git-and-environment-files)
- [Testing](#testing)
- [Future Enhancements](#future-enhancements)
- [Learning Outcomes](#learning-outcomes)
- [Author](#author)

---

# Project Overview

The Notes CLI + REST API is a backend application built with Node.js.

It allows users to manage notes through two interfaces:

1. **CLI**
2. **REST API**

Notes are stored in a local JSON file instead of a database.

The application follows a service-based architecture where both the CLI and REST API use the same note service functions.

```text
                    Notes Application
                           |
             +-------------+-------------+
             |                           |
            CLI                       REST API
             |                           |
       process.argv              HTTP Server
             |                           |
             +-------------+-------------+
                           |
                    Note Services
                           |
                       file.js
                           |
                     notes.json
```
This prevents duplication of business logic between the CLI and REST API.

# Features

## CLI Features

The CLI supports:

- Add notes
- List notes
- Update notes
- Delete notes
- Search notes
- Unknown command handling
- Input validation
- Error handling

## REST API Features

The REST API supports:

- Health check
- Create notes
- List notes
- Get a single note
- Update notes
- Delete notes
- Search notes
- JSON request-body parsing
- HTTP status codes
- Error responses
- Validation

## Node.js Features

The project also demonstrates:

- ES Modules
- `process.argv`
- `dotenv`
- Environment variables
- `path`
- `fs.promises`
- Node.js `http` module
- EventEmitter
- Streams
- Buffers
- Nodemon

## Logging

The application maintains an application log file:

```text
logs/app.log
```
The application logs:

- Note creation
- Note updates
- Note deletion
- Application errors

## Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **Node.js** | Runtime environment |
| **JavaScript** | Application language |
| **ES Modules** | Module system |
| **http** | Manual HTTP server |
| **fs/promises** | File operations |
| **path** | Safe file path handling |
| **dotenv** | Environment variables |
| **EventEmitter** | Application events |
| **Streams** | Large file/log processing |
| **Buffers** | Binary/chunk data handling |
| **Nodemon** | Development auto-restart |
| **JSON** | Local data storage |

## Project Structure
```
notes-project/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
│
├── data/
│   └── notes.json
│
├── logs/
│   └── app.log
│
└── src/
    │
    ├── cli.js
    ├── server.js
    │
    ├── events/
    │   ├── noteEvents.js
    │   └── noteEventListeners.js
    │
    ├── services/
    │   └── noteservices.js
    │
    └── utils/
        ├── file.js
        ├── logger.js
        ├── bufferDemo.js
        └── readLogStream.js
```
# Installation

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js
- npm
- Git
- Postman (optional, for REST API testing)

You can verify Node.js and npm installation with:

```bash
node -v
npm -v

```

## 1. Clone the Repository

Clone the project from GitHub:
```
git clone <YOUR_GITHUB_REPOSITORY_URL>
```
Example:
```
git clone https://github.com/your-username/notes-project.git
```

## 2. Move into the Project Directory
```
cd notes-project
```

## 3. Install Dependencies
Install all project dependencies using:
```
npm install
```
This installs the dependencies defined in package.json.

The project uses:
- dotenv for environment variables
- nodemon for development
If required, they can also be installed manually:
```
npm install dotenv
npm install --save-dev nodemon
```

# Running the Project

## Development Mode

Run the following command:
```
npm run dev
```
This starts the application using Nodemon.

Example:
```
[nodemon] starting `node src/server.js`
Server running at http://localhost:3000
```
Nodemon automatically restarts the server whenever source files are modified.

## Production / Normal Start

Run:
```
npm start
```
This runs:
```
node src/server.js
```
The server will start at:
```
http://localhost:3000
```

## CLI Setup Verification

The CLI can be tested independently of the REST API.

- Add a Note
- node src/cli.js add "First Note" "Learning Node.js"
- List Notes
- node src/cli.js list
- Search Notes
- node src/cli.js search node
- Update a Note
- node src/cli.js update 1 "Updated Note" "Updated note content"
- Delete a Note
- node src/cli.js delete 1

## REST API Testing

You can use Postman to test the REST API.

Base URL:
```
http://localhost:3000
```

Available endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/notes` | Get all notes |
| `POST` | `/api/notes` | Create a new note |
| `GET` | `/api/notes/:id` | Get a specific note by ID |
| `PUT` | `/api/notes/:id` | Update a note by ID |
| `DELETE` | `/api/notes/:id` | Delete a note by ID |
| `GET` | `/api/notes/search?q=<query>` | Search notes by query parameter |

## Error Handling

The API uses appropriate HTTP status codes.

| Status | Meaning |
| :--- | :--- |
| `200` | Request successful |
| `201` | Resource created |
| `400` | Bad request / validation error |
| `404` | Resource or route not found |
| `500` | Internal server error |

## EventEmitter

The project uses Node.js `EventEmitter` for note lifecycle events.

### Events Emitted
* `noteCreated`
* `noteUpdated`
* `noteDeleted`

### Architecture Flow

```text
Create Note
     |
     v
createNote()
     |
     v
noteEvents.emit("noteCreated")
     |
     v
Event Listener
```
*The same architecture is used for update and delete operations.*

### Why EventEmitter?

`EventEmitter` provides loose coupling between application operations and event listeners. For example, the note service does not need to directly know that logging is being performed.

```text
Note Service
     |
     v
EventEmitter
     |
     +------> Logging
     |
     +------> Future notifications
     |
     +------> Future analytics

```

## Application Logging

Application logs are stored in:  
`logs/app.log`

### What the Logger Records
* Note creation
* Note updates
* Note deletion
* Errors

**Example Log File:**

```text
[2026-08-23T10:00:00.000Z] [INFO] Note created: 1 - Learning Node.js
[2026-08-23T10:05:00.000Z] [INFO] Note updated: 1 - Updated Node.js
[2026-08-23T10:10:00.000Z] [INFO] Note deleted: 1 - Updated Node.js
[2026-08-23T10:15:00.000Z] [ERROR] Note not found
```

## Streams and Buffers

The project also demonstrates Node.js **Streams** and **Buffers**.

### Readable Stream

A log file can be read using `fs.createReadStream()`.

Instead of loading the entire file into memory:

```text
Large File
    |
    v
Read Stream
    |
    +--> Chunk 1
    +--> Chunk 2
    +--> Chunk 3
    +--> ...
```
### Buffer

Stream chunks are handled as **Buffers**. A `Buffer` represents raw binary data.

**Example:**

```
const buffer = Buffer.from("Hello");
console.log(buffer);
console.log(buffer.toString());
```
### Why Streams?
Streams are useful when dealing with large files because the entire file does not need to be loaded into memory at once. This is especially useful for:

- Large log files
- Large text files
- File uploads
- File downloads
- Data processing

## Data Storage

Notes are stored in:  
`data/notes.json`

**Example:**

```
[
  {
    "id": 1,
    "title": "Learning Node.js",
    "content": "Learning backend development",
    "createdAt": "2026-08-23T10:00:00.000Z"
  }
]
```
The application uses Node.js file system APIs to read and write this file. The main file operations are handled through the utility layer.

## Architecture

The application follows a simple layered architecture.

```
CLI
                  |
                  |
             process.argv
                  |
                  v

              REST API
                  |
                  |
          Node.js HTTP Server
                  |
                  +----------------+
                                   |
                                   v
                           Note Services
                                   |
                                   v
                              File Utils
                                   |
                                   v
                              notes.json
```
Events and logging are connected separately:
```
Note Service
     |
     v
EventEmitter
     |
     v
Event Listeners
     |
     v
Logger
     |
     v
app.log
```

## Separation of Concerns

The project separates responsibilities between distinct layers and files.

| File | Primary Responsibility | Key Tasks |
| :--- | :--- | :--- |
| **`cli.js`** | CLI Interface | • Reads CLI arguments<br>• Determines requested command<br>• Calls service functions<br>• Displays CLI output |
| **`server.js`** | HTTP Server & Routing | • Starts the HTTP server<br>• Handles manual routing<br>• Parses request bodies<br>• Sends HTTP responses & handles errors |
| **`noteservices.js`** | Business Logic | • Contains core note operations<br>• Validates input<br>• Handles CRUD and search functionalities |
| **`file.js`** | File System Storage | • Reads JSON data files<br>• Writes JSON data files |
| **`noteEvents.js`** | Event Emitter | • Instantiates and exports the central `EventEmitter` |
| **`noteEventListeners.js`** | Event Handlers | • Listens for lifecycle events (`noteCreated`, etc.)<br>• Triggers app logging |
| **`logger.js`** | Logging Utility | • Writes application logs to storage<br>• Records `INFO` and `ERROR` level messages |

## Future Enhancements

The current project uses JSON file storage for learning purposes.

Possible future improvements include:

- File upload/download API
- Log analysis CLI command
- Advanced log filtering
- Pagination
- Sorting
- Database integration
- Authentication
- Authorization
- Request rate limiting
- API documentation using Swagger/OpenAPI
- Automated unit tests
- Automated integration tests
- Docker support
- Production deployment

## Learning Outcomes

By completing this project, the following Node.js concepts were practiced:

- Node.js runtime
- ES Modules
- process.argv
- CLI application development
- Environment variables
- .env
- dotenv
- path
- fs.promises
- JSON file persistence
- Manual HTTP server creation
- HTTP methods
- Manual routing
- URL parameters
- Query parameters
- JSON request-body parsing
- REST API design
- HTTP status codes
- Validation
- Error handling
- Event-driven programming
- EventEmitter
- Application logging
- Streams
- Buffers
- Nodemon

## API Summary
```
GET     /api/health

GET     /api/notes
POST    /api/notes

GET     /api/notes/:id
PUT     /api/notes/:id
DELETE  /api/notes/:id

GET     /api/notes/search?q=<query>
```
