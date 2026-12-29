const { default: mongoose } = require("mongoose");

const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    edition:{
        type:String,required:true
    },
    author:{
        type:mongoose.Types.ObjectId,
        ref:"Author"
    }
})


const Book = mongoose.model("Book",bookSchema)
module.exports=Book