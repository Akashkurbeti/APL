// app.js

// 1. Import the 'events' module
const EventEmitter = require('events');

// 2. Create a new class that *is* an EventEmitter (optional, but good practice)
class MyEmitter extends EventEmitter {}

// 3. Create an instance of your new emitter
const myEmitter = new MyEmitter();

// --- Let's set up our "Listeners" ---
// These are the callback functions that will run when
// the corresponding event is emitted.

// Listener for a 'greet' event
myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! This 'greet' event was triggered.`);
});

// You can have multiple listeners for the same event
myEmitter.on('greet', () => {
  console.log("Someone just got greeted!");
});

// Listener for a 'calculate' event that takes two arguments
myEmitter.on('calculate', (a, b) => {
  console.log(`Calculation Event: The sum of ${a} and ${b} is ${a + b}`);
});


// --- Now, let's "Emit" the Events ---
// This is what "triggers" the listeners.

console.log("Script is running...");

// Emitting 'greet' event with "Sajid" as the data
myEmitter.emit('greet', 'Sajid');

console.log("--------------------");

// Emitting 'calculate' event with 10 and 20 as data
myEmitter.emit('calculate', 10, 20);

console.log("--------------------");

// Emitting an event that has no listeners
// This will not cause an error; it just does nothing.
myEmitter.emit('someOtherEvent');

console.log("Script has finished.");