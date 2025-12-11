const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    studentname:{
        type:String,
        required:true
    },
    studentemail:{
        type:String,
        required:true,
        unique:true
    },
    studentphone:{
        type:String,
        required:true,
        unique:true
    },
    studentaddress:{
        type:String,
        required:false
    }
})
module.exports=mongoose.model('student',userSchema);            


    