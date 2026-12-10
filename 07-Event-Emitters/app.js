const EventEmitter = require("events")

const emitter = new EventEmitter()

/*
// Registering an Event Listener
emitter.on("test1", () => {
    console.log('An event has occured')
})

// Call Event
emitter.emit("test1")
*/

/*
// Adding Multiple Event Listeners on Single Event
emitter.on("test", () => {
    console.log('An event has occured in Test 1')
})
emitter.on("test", () => {
    console.log('An event has occured in Test 2')
})

emitter.emit("test")
*/

/*
// Remove The Event Listener
const testListener = () => {
    console.log("An event has occured in Test 1");
}

// Registering Event
emitter.on("test", testListener)

// Calling Event
emitter.emit("test")

// Removing Event
emitter.removeListener("test", testListener)
console.log("Event Removed Successfully")

// Try to call Again
emitter.emit("test")
*/


// Error Handling in Events
const testListener = () => {
    console.log("An event has occured in Test 1");
};

const faultyListener = () => {
    try {
        throw new Error("Something broke inside testEvent");
    } catch (err) {
        emitter.emit("error", err);
    }
};

emitter.on("testEvent", testListener);
emitter.on("testEvent", faultyListener);

emitter.on("error", (err) => {
    console.error("Error event:", err.message);
});

// 1. Both listeners run; faultyListener triggers the "error" event
emitter.emit("testEvent");

// 2. Remove testListener and emit again; only faultyListener runs
emitter.removeListener("testEvent", testListener);
emitter.emit("testEvent");