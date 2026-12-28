const { default: mongoose } = require("mongoose");

const userSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    gender:{
        type:String
    },
    age:{
        type:Number
    },
    address:{
        type:Array,
        default:[]
    }
})

const User = mongoose.model("User",userSchema);
module.exports = User
