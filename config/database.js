const mongoose =require('mongoose')

const connectDatabase=async()=>{
    try{
        const connection =await mongoose.connect(
            "mongodb://localhost:27017/myFileStorage"
        )

        console.log(`MongoDB Connected : ${connection.connection.host}`)
    }catch(err){
        console.log(`Error: ${err.message}`);
    }
}

module.exports=connectDatabase