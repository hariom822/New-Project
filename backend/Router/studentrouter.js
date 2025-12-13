const express=require('express');
const router=express.Router();
const studentcontroller=require('../controller/studentcontoller')
const auth = require("../middlewarer/auth")
router.post('/',auth,studentcontroller.addstudent)
router.get('/allstudent',auth,studentcontroller.allstudent)
router.get('/onestudent/:id',auth,studentcontroller.onestudent)
router.put('/updatestudent',auth,studentcontroller.updatestudent)
router.delete('/deletestudent/:id',auth,studentcontroller.deletestudent) 
module.exports=router;
