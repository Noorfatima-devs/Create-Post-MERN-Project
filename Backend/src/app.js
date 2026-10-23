const express = require('express');
const multer = require('multer');
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.models");
const cors = require('cors');


const app = express();


// Middleware to parse JSON requests
app.use(express.json());
const upload = multer({storage: multer.memoryStorage()});// Middleware to handle file uploads
app.use(cors()); // Enable CORS for all routes




//post create
app.post("/create-post", upload.single("image"), async(req,res)=>{

const result = await uploadFile(req.file.buffer);
const post = await postModel.create({
    image: result.url,
    Caption: req.body.caption
})
return res.status(201).json({
    message:"Post created successfully",
    post
})
})

//get all posts
app.get("/posts", async (req,res)=>{
    const posts = await postModel.find();
    return res.status(200).json({
        message:"Posts fetched successfully",
        posts
    })
})

module.exports = app;