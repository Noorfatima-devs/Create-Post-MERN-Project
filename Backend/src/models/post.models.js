const mongoose = require("mongoose");

//create schema for posts

const postSchema = new mongoose.Schema({
    image: String,
    Caption: String
})

const Model = mongoose.model("post", postSchema);
module.exports = Model;