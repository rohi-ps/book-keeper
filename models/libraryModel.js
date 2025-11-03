const mongoose=require('mongoose')

const libBooks=mongoose.Schema({
    book:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Books',
        required:true
    },
    fine:{
        type:Number,
        default:0
    },
    borrowedBy:{
        type:String,
        required:true
    },
    borrowedOn:{
        type:Date,
        default:Date.now
    },
    // returnBy:{
    //     type:Date,
    //     required:true
    // },
    returnedOn:{
        type:Date
    }
})

module.exports=mongoose.model('Library',libBooks)