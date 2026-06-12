const { Schema, model } = require("mongoose");
const bcrypt = require('bcryptjs');

const PostSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    body : {
        type : String,
        required : true,
    },
    user : {
        type : Schema.Types.ObjectId,
        ref : 'users'
    },
    viewedBy: [{
        type: Schema.Types.ObjectId,
        ref: 'users',
        default: []
    }]
}, {
    timestamps : true
})



module.exports.PostModel = model('posts', PostSchema);