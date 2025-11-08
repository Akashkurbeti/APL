// app.js

// 1. Import the 'fs' module
const fs = require('fs');

// Define some content to write
const fileContent = "This is a demo file created by Node.js for Experiment 7.";
const newContent = "\nThis is appended content.";

console.log("--- Starting File System Demo ---");

// --- 1. Asynchronous File Write (Non-Blocking) ---
// fs.writeFile(filename, data, callback)
fs.writeFile('async-file.txt', fileContent, (err) => {
  if (err) {
    console.error("Error writing async file:", err);
    return;
  }
  
  console.log("1. Async file has been created successfully!");

  // --- 2. Asynchronous File Read (Non-Blocking) ---
  // This is nested inside the write's callback to ensure 
  // we only read *after* the file is written.
  fs.readFile('async-file.txt', 'utf8', (err, data) => {
    if (err) {
      console.error("Error reading async file:", err);
      return;
    }
    console.log("2. Async file contents:\n", data);
  });
});

// This line will run *before* the file operations above are complete
// because they are asynchronous.
console.log("3. This message appears *before* async read/write is finished.");


// --- 3. Synchronous File Write (Blocking) ---
// fs.writeFileSync(filename, data)
// We wrap this in a try...catch block to handle errors.
console.log("\n--- Starting Sync Demo ---");
try {
  fs.writeFileSync('sync-file.txt', fileContent);
  console.log("4. Sync file has been created successfully!");

  // --- 4. Synchronous File Read (Blocking) ---
  const data = fs.readFileSync('sync-file.txt', 'utf8');
  console.log("5. Sync file contents:\n", data);

} catch (err) {
  console.error("Error during sync operation:", err);
}

// This line will only run *after* the sync operations are 100% complete.
console.log("6. Sync demo finished.");