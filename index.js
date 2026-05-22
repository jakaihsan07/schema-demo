const mongoose = require("mongoose");

const MONGO_URI = "mongodb://127.0.0.1:27017/schemaDemoDB";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  }
});

// Membuat model User
const User = mongoose.model("User", userSchema);

// Fungsi utama
async function runApp() {
  try {
    // Connect ke MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("Database Connected");

    // Insert data
    const newUser = new User({
      name: "Ahmad Rizky",
      email: "ahmad@example.com",
      age: 21
    });

    await newUser.save();
    console.log("Data inserted successfully");

    // Retrieve data
    const users = await User.find();
    console.log("Fetched Data:");
    console.log(users);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    // Tutup koneksi database
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
}

runApp();