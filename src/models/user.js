const mongoose = require('mongoose');
const validator = require('validator');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: { type: String },
    emailId: {
        type: String,
        lowercase: true,
        unique: true,
        required: true,
        trim: true,
        validate(value) {
            if(!validator.isEmail(value)){
                throw new Error("EmailId Not Valid");
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if(!validator.isStrongPassword(value)){
                throw new Error("Password Not Strong");
            }
        }
    },
    age: { type: String },
    gender: { type: String,
        lowercase:true,
    validate(value) {
        if(!["male","female","others"].includes(value)){
            throw new Error("Gender Data Not Valid");
        }
    }}

},{timestamps : true});

userSchema.methods.getJwt = async function(){
    const user = this;
    const token = await jwt.sign({_id:user._id}, "Qwerty@123" ,{ expiresIn : "7d"});
    return token;
};
userSchema.methods.validatePassword = async function(passwordInputByUser){
    const user = this;
    const passwordHash = user.password;
    const isPasswordValid = await bcrypt.compare(passwordInputByUser, passwordHash);
    return isPasswordValid;
};
const userModel = mongoose.model('User', userSchema);
module.exports = userModel;