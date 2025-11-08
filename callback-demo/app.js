// app.js

// --- Example 1: Synchronous Callback ---
// This shows the basic pattern. The function runs immediately.

function mainFunction(arg1, arg2, myCallback) {
  console.log("Main function is processing:", arg1, arg2);
  
  // The 'myCallback' function is "called back" (executed) here
  const result = myCallback(arg1, arg2);
  
  console.log("Result from callback:", result);
}

// These are our callback functions
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

console.log("--- Starting Synchronous Demo ---");
mainFunction(10, 5, add);      // We pass the 'add' function as an argument
mainFunction(10, 5, multiply); // We pass the 'multiply' function as an argument
console.log("--- Synchronous Demo Finished --- \n");


// --- Example 2: Asynchronous Callback ---
// This is the real power of callbacks. We simulate a
// time-consuming task (like a network request) using setTimeout.

function fetchData(callback) {
  console.log("Fetching user data... (this will take 2 seconds)");
  
  // setTimeout simulates an asynchronous operation
  setTimeout(() => {
    // This code runs AFTER 2000 milliseconds (2 seconds)
    const data = { id: 1, name: "Sajid" };
    console.log("Data has arrived!");
    
    // Now we execute the callback with the data we "fetched"
    callback(data);
  }, 2000);
}

console.log("--- Starting Asynchronous Demo ---");

// We call fetchData and pass it an anonymous function as the callback.
// This function defines what to do *once* the data is ready.
fetchData((user) => {
  console.log("Callback executed!");
  console.log("The user's name is:", user.name);
});

console.log("This line will run immediately, BEFORE the data arrives.");
console.log("Node.js is not blocked and can do other work.");