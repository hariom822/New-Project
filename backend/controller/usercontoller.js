const User = require('../model/usermodel');
  const bcrypt = require('bcrypt');
  const jwt = require('jsonwebtoken');
  const secretkey="fyhfguyvyuykuyukyukyuyu"
exports.signup = async (req, res) => {   
    try {
        const { firstname, password, email, phone } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        req.body.password = hashedPassword;
        console.log(hashedPassword);
        const submituser = new User(req.body);
        await submituser.save();
        res.status(201).json({ submituser })
    }
    catch (err) {
        res.status(400).json({ message: err.message })
    }
};
exports.loginuser = async (req, res) => {
    
        const { email, password } = req.body;
        if(!email || !password){
            return res.status(400).json({ message: "all requrid" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password"});
        }
        const dbpassword = user.password;
        const isMatch = await bcrypt.compare(password, dbpassword);
        if (isMatch) {
            const token = jwt.sign({ email}, secretkey,{expiresIn :'1m'});
            console.log(token);
           return res.status(200).json({ message: "Login successful" ,token:token});
        }else{
            return res.status(400).json({ message: "Invalid password" });
        }
};
exports.resetpassword= async(req,res)=>{
    const {email,oldpassword,newpassword,copassword}=req.body
    if(!email || !oldpassword || !newpassword || !copassword){
        return res.status(400).jeson({message:"all requred"})
    }
    const userdata = await User.findOne({ email });
const passwordmatch = userdata.password;
    const ismatch= await bcrypt.compare(oldpassword,passwordmatch)
    if(!ismatch){
        return res.status(400).json({message:"old passwold is not match"})
    }
    if(newpassword !== copassword){
        return res.status(400).json({message:"new password and copasswold not match"})
    }
    const salt=await bcrypt.genSalt(10)
    const handpassword=await bcrypt.hash(newpassword,salt);
    console.log(handpassword)
    const user=await User.findOneAndUpdate({email},{$set:{password:handpassword}})
    res.status(200).json({message:"password reset successfully"})
}
exports.forgetpassword=async(req,res)=>{
    const {email,newpassword,copassword}=req.body
    if(!email || !newpassword || !copassword){
        return res.status(400).json({message:"all requred"})
    }
    if(newpassword !== copassword){
        return res.status(400).json({message:"new password and copasswold not match"})
    }
    const userdata = await User.findOne({ email });
    if(!userdata){
        return res.status(400).json({message:"plese first signup"})
    }
    if(email !== userdata.email){
        return res.status(400).json({message:"invaild email"})
    }
    const salt=await bcrypt.genSalt(10)
    const handpassword=await bcrypt.hash(newpassword,salt);
    console.log(handpassword)
    const user=await User.findOneAndUpdate({email},{$set:{password:handpassword}})
    res.status(200).json({message:"password foret successfully"})

}
exports.alluser = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.allone = async (req, res) => {
    try {
        const users = await User.findOne();
        res.status(200).json(users);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.updateuser = async (req, res) => {
    try {
        const userId = req.body._id;
        const updatedData = req.body;
        const updatedUser = await User.findByIdAndUpdate(userId, updatedData,);
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(updatedUser);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.deleteuser = async (req, res) => {
    try {
        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }   
        res.status(200).json({ message: "User deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};