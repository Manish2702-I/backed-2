const mongoose = require("mongoose")

async function connectDB(){
    await mongoose.connect("mongodb+srv://backend:lcv5rOCazGOPZya0@backend.16i7oik.mongodb.net/halley")

    console.log("connected to DB")
}

module.exports = connectDB