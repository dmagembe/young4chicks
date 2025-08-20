const mongoose=require('mongoose');
const stockSchema=new mongoose.Schema({
    quantity:{
        type:Number,
        required:true
    },
    type:{
        type:String,
        required:true
    },
     chickPeriod:{
        type:String,
        required:true
    },
    date:{
        type:String,
    },
    state:{
        type:String,
        required:true
    },
    comment:{
        type:String,
    }
});
module.exports=mongoose.model('chickStock',stockSchema)