const student=require('../model/studentmodel');

exports.addstudent=async(req,res)=>{
    try{
        const{studentname,studentphone,studentemail}=req.body;
        if(!(studentname,studentphone,studentemail)){
         return res.status(400).json({message:"please fill all the fields"})
          }
        const submitstudent=new student(req.body)
        await submitstudent.save()
        res.status(201).json({submitstudent})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
};
exports.allstudent=async(req,res)=>{
    try{
        const students=await student.find()
        res.status(200).json(students)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
};
exports.onestudent=async(req,res)=>{
    try{
        const {id}=req.params
        const students=await student.findById(id)
        res.status(200).json(students)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
};
exports.updatestudent=async(req,res)=>{
    try{
        const studentId=req.body._id
        const updatedData=req.body
        const updatedstudent=await student.findByIdAndUpdate(studentId,updatedData,)
        if(!updatedstudent){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json(updatedstudent)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }

};
exports.deletestudent=async(req,res)=>{
    try{
        const studentId=req.params.id
        const deletedstudent=await student.findByIdAndDelete(studentId)
        if(!deletedstudent){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json({message:"student deleted successfully"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
};
