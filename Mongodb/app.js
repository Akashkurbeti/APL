const mongoose = require('mongoose');

// *** IMPORTANT ***
// Replace this with your own MongoDB Atlas connection string
// from the previous experiment.
const db_uri = "mongodb+srv://<username>:<password>@mycluster.12345.mongodb.net/mySimpleDB?retryWrites=true&w=majority";

// 1. Define a simple Schema
const taskSchema = new mongoose.Schema({
  description: String,
  isDone: Boolean
});

// 2. Create a Model from the Schema
const Task = mongoose.model('Task', taskSchema);

// 3. Create an async function to run our DB operations
async function runDatabaseDemo() {
  try {
    // 4. Connect to the database
    await mongoose.connect(db_uri);
    console.log("✅ Connected to MongoDB!");

    // 5. CREATE a new task
    console.log("Creating a new task...");
    const newTask = new Task({
      description: "Learn Mongoose",
      isDone: false
    });
    
    // Save the task to the database
    const savedTask = await newTask.save();
    console.log("Task saved:", savedTask);

    // 6. READ (find) all tasks
    console.log("Finding all tasks...");
    const allTasks = await Task.find();
    console.log("All tasks found:", allTasks);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    // 7. Disconnect when done
    console.log("Disconnecting from MongoDB...");
    await mongoose.disconnect();
  }
}

// 8. Run the function
runDatabaseDemo();