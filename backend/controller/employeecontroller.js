const employee=require('../model/employeemodel')
exports.addemployee=async(req,res)=>{
    try {
        const {employeename,employeeemail,employeephone}=req.body
        // if(!(employeename,employeeemail,employeephone)){
        //    return  res.status(400).json({message:"all filed requored"})
        // }
        const submitemployee=new employee(req.body)
        await submitemployee.save()
        res.status(201).json(submitemployee)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}
exports.allemployee=async(req,res)=>{
    try {
        const employees=await employee.find()
        res.status(200).json(employees)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
exports.oneemployee=async(req,res)=>{
    try {
        const {id}=req.params
        const employees=await employee.findById(id)
        res.status(200).json(employees)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
exports.updateemployee=async(req,res)=>{
    try {
        const employeeId=req.body._id
        const updatedData=req.body

        const updatedemployee=await employee.findByIdAndUpdate(employeeId,updatedData)
        if(!updatedemployee){
            return res.status(404).json({message:"employee not found"})
        }
        res.status(200).json(updatedemployee)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
exports.deleteemployee=async(req,res)=>{
    try {
        const employeeId=req.params.id
        const deletedemployee=await employee.findByIdAndDelete(employeeId)
        if(!deletedemployee){

            return res.status(404).json({message:"employee not found"})
        }
        res.status(200).json({message:"employee deleted successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
