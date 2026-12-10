# Node.js - Notes & Practical Examples

Course notes and hands-on practice covering Node.js runtime fundamentals, event-driven architecture, core modules, streams, and native HTTP server handling.

## Topics Covered

### 1. Runtime & Architecture
- **Node.js Overview:** Running JavaScript outside the browser on Google Chrome's V8 engine for server-side and network applications.
- **Key Features & Use Cases:** Asynchronous event-driven execution, single-threaded scalability, NPM ecosystem, cross-platform support, web apps, APIs, real-time apps, microservices, and serverless workloads.
- **Single-Threaded Event-Driven Execution:** Managing concurrent operations without blocking execution.
- **Event Loop Phases:** Timers (`setTimeout`, `setInterval`), pending callbacks, poll, check (`setImmediate`), and close callbacks.
- **Non-Blocking I/O:** Moving on to other work while waiting on external operations such as database queries or file reads.
- **V8 Engine:** Translating JavaScript into machine code via Just-In-Time (JIT) compilation and handling automatic garbage collection.

### 2. Modules & NPM
- **Module Types:** Core/built-in modules, third-party packages, and custom modules for organizing code across routes, utilities, and configuration.
- **Core Modules:** `fs` (File System), `http`, `path`, `os`, `url`, `crypto`, and `events`.
- **NPM Commands & Flags:** Installing dev dependencies (`npm install <pkg> --save-dev`), updating packages (`npm update <pkg>`), and removing packages (`npm uninstall <pkg>`).

### 3. File System, Streams & Directories
- **Streams:** Processing data in chunks to reduce memory overhead across Readable, Writable, Duplex, and Transform streams, including piping streams.
- **Directory Operations:** Creating (`fs.mkdir`, `fs.mkdirSync`), reading (`fs.readdir`), checking existence (`fs.existsSync`, `fs.access`), removing (`fs.rmdir`, `fs.rmdirSync`), renaming (`fs.rename`), inspecting (`fs.stat`), and watching (`fs.watch`) directories, plus handling `ENOENT` ("No such file or directory") errors.

### 4. HTTP Server, Routing & Events
- **HTTP Requests & Responses:** Working with `req` (`method`, `url`, `headers`, `data` and `end` stream events) and `res` (`writeHead`, `write`, `end`).
- **Request Handling:** Handling `GET` and `POST` requests, parsing query parameters, setting response headers, and reading URL-encoded form data.
- **Routing & Middleware Pattern:** Basic routes, dynamic routes, and middleware-style request processing before final handlers.
- **Event Emitters (`events`):** Creating custom events, attaching multiple listeners, removing listeners, and handling event errors.

## Key Takeaways

- **Non-blocking flow beats thread-per-request for I/O:** Offloading or deferring I/O keeps the single thread responsive under concurrent requests.
- **Streaming prevents memory spikes:** Reading and piping large payloads in chunks avoids loading entire datasets into memory at once.
- **Explicit error handling is essential:** File operations (`ENOENT`), HTTP streams, and `EventEmitter` instances require deliberate error handling so failures do not go unhandled.