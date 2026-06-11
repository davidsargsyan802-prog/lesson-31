const { Schema, model } = require("mongoose");
const bcrypt = require('bcryptjs');

const UserSchema = new Schema({
    name : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        unique : true,
        required : true,
    },
    password : {
        type : String,
        required : true,
    }
}, {
    timestamps : true
})

UserSchema.pre('save', async function() {
    try {
        if (this.isModified('password')) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    } catch (error) {
        throw error;
    }
});

module.exports = model('users', UserSchema);