const express = require('express');
const router = express.Router();
const usercontroller=require('../controller/usercontoller')
const auth = require("../middlewarer/auth")
router.post('/',usercontroller.signup)
router.post('/loginuser',usercontroller.loginuser)
router.post('/reset',usercontroller.resetpassword)
router.post('/forget',usercontroller.forgetpassword)
router.get('/alluser',auth,usercontroller.alluser)
router.get('/oneuser',usercontroller.allone)
router.put('/update',usercontroller.updateuser)
router.delete('/delete/:id',usercontroller.deleteuser)

module.exports=router;
