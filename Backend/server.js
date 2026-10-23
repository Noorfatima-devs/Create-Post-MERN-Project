require("dotenv").config();
const app = require('./src/app');
const connectDb = require("./src/db/db");
const Model = require("./src/models/post.models");


connectDb();

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})