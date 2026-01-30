const mongoose  = require("mongoose");

const connectDB = async () => {

    try { console.log("connecting to MongoDB...")
await mongoose.connect(process.env.MONGO_URI)
console.log("MongoDB connected")
        
    } catch (error) {
       console.error("MongoDB connection failed ❌")
        console.error(error.message)
    process.exit(1)
    console.log('MONGO_URI:', process.env.MONGO_URI)
    
    }
    
}
module.exports = connectDB