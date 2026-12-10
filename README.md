# Node.js - Practical Examples

Hands-on Node.js practice scripts covering core modules, modular code organization, package management, streams, directory operations, native HTTP servers, and event-driven patterns.

## Modules & Practice Areas

1. **`01-Core-Module-Basics`** — Working with built-in Node.js modules (`fs`, `http`, `path`, `os`, `url`, `crypto`, etc.)
2. **`02-Custom-Modules`** — Splitting logic into reusable, maintainable modules
3. **`03-NPM-Pacakges`** — Installing dev dependencies (`--save-dev`), updating, and uninstalling packages *(note: folder name as in repo)*
4. **`04-File-System-Streams`** — Chunked data processing with Readable, Writable, Duplex, Transform, and piped streams
5. **`05-Directories`** — Creating, reading, checking, renaming, inspecting, watching, and deleting directories, plus handling `ENOENT`
6. **`06-Handle-HTTP-Request`** — Native HTTP server setup, `req`/`res` handling, `GET`/`POST` requests, query params, headers, routing, middleware-style flow, and URL-encoded form data
7. **`07-Event-Emitters`** — Custom events with `EventEmitter`, multiple/removed listeners, and error handling

## Key Focus Areas

- **Non-blocking I/O & Streams:** Handling chunked data and asynchronous operations without blocking execution or inflating memory usage.
- **Modular Structure:** Separating concerns across core, custom, and third-party modules.
- **Request Lifecycle & Events:** Processing HTTP requests/responses and managing custom event listeners and error cases cleanly.

## Repository Structure

```text
Node.js/
├── 01-Core-Module-Basics/
├── 02-Custom-Modules/
├── 03-NPM-Pacakges/
├── 04-File-System-Streams/
├── 05-Directories/
├── 06-Handle-HTTP-Request/
├── 07-Event-Emitters/
└── README.md