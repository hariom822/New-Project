const User=require("../model/usermodel")
const jwt=require('jsonwebtoken')
 const secretkey="fyhfguyvyuykuyukyukyuyu"
module.exports=async (req,res,next)=>{
    try {
        
        const authheadr=req.headers.authorization
        if(!authheadr){
           return res.status(400).json({message:"token not found"})
        }
        console.log(authheadr);
        
        const token = authheadr.split(" ")[1];
        console.log(".>>>>>>",token)
        if(!token){
            return res.status(400).json({message:"token not found"})
        }
        const decode=jwt.verify(token,secretkey)

        if(!decode){
            return res.status(400).json({message:"ilvalid user"})
        }
        console.log('>>>decode',decode)
        const email=decode.email
          const user = await User.findOne({ email });
                if (!user) {
                    return res.status(400).json({ message: "Invalid email or password"});
                }
                console.log(email);
            
              next()  
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Token expired" });
        }
        return res.status(500).json({message:"server error ",error})
        
    }
}