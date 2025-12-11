const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    employeename:{
        type:String,
        required:true
    },
    employeemail:{
        type:String,
        required:true,
        unique:true
    },
    employephone:{
        type:String,
        required:true,
        unique:true
    },
    employeaddress:{
        type:String,
        required:false
    },
})
module.exports=mongoose.model('employee',userSchema);


