const mongoose = require("mongoose");
const connectDB = async () => {

    try{
     await mongoose.connect(process.env.MONGODB_URL);
     console.log("MongonDB connected Successfully ");
    }
    catch (error) {
        console.error('DB Connection Failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;