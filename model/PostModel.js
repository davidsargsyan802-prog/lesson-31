const { Schema, model } = require("mongoose");
const bcrypt = require('bcryptjs');

const PostSchema = new Schema({
    
}, {
    timestamps : true
})



module.exports = model('posts', PostSchema);