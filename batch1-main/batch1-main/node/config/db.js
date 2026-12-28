const { default: mongoose } = require("mongoose");

async function connectDB(){
    try {
        
        const connect= await mongoose.connect(process.env.MONGO_URI)
        if(connect){
            console.log("Mongo is conencted")
        }

    } catch (error) {
        console.log(error);
        
    }
}

module.exports=connectDB
