const mongoose = require('mongoose');
require('dotenv').config(); // 

// Connection function
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database VS Code se connect ho gaya! ✅"))
  .catch((err) => console.log("Connection fail ho gaya", err));