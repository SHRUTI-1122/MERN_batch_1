const { default: mongoose } = require("mongoose");

const authorSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    dob:{
        type:String,
        required:true
    },
    ethinicity:{
        type:String,
        required:true
    }
})


const Author = mongoose.model("Author",authorSchema)
module.exports=Author