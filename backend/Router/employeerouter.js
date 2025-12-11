const express=require('express')
const router=express.Router()
const employeecontroller=require('../controller/employeecontroller')
router.post('/',employeecontroller.addemployee)
router.get('/allemployee',employeecontroller.allemployee)
router.get('/oneemployee',employeecontroller.oneemployee)
router.put('/updateemployee',employeecontroller.updateemployee)
router.delete('/deleteemployee/:id',employeecontroller.deleteemployee)
module.exports=router
