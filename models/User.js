const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    contact:{
       type:String,
        required:true,
    },
    gender:{
        type:String,
        required:true
    },
    age:{
        type:Number,
    },
    NIN:{
        type:String,
    },
    recommenderName:{
        type:String
    },
    recommenderNIN:{
        type:String
    },
    role:{
        type:String,
        required:true
    }
})
userSchema.plugin(passportLocalMongoose,{
    usernameField:'email'
});

module.exports = mongoose.model('User',userSchema)