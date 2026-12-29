const { default: mongoose } = require("mongoose");
const { addressSchema } = require("./address");


const studentSchema = mongoose.Schema({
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
        type:[addressSchema]

    },
    books:[
        {
            type:mongoose.Types.ObjectId,
            ref:"Book"
        }
    ]
})

const Student = mongoose.model("Student",studentSchema);
module.exports = Student
