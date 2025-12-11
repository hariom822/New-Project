const express=require('express');
const router=express.Router();
const studentcontroller=require('../controller/studentcontoller')
router.post('/',studentcontroller.addstudent)
router.get('/allstudent',studentcontroller.allstudent)
router.get('/onestudent',studentcontroller.onestudent)
router.put('/updatestudent',studentcontroller.updatestudent)
router.delete('/deletestudent/:id',studentcontroller.deletestudent) 
module.exports=router;
