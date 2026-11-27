require('dotenv').config();
const { express } = require("express");
const cors = require('cors');
const connectDB = require('./config/connectDB.js');

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors('*'));
connectDB();




app.liste(PORT, ()=>{
    console.log(`server is listening on port ${PORT}`);
});