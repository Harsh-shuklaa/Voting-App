const jwt = require('jsonwebtoken')
require('dotenv').config();


//middleware of jwt verify

const jwtAuthMiddleware = async(req,res,next)=>{
    let token = req.headers.authorization ;
    if(!token ) return res.status(401).json({message:"token not found"})
       token = token.split(" ")[1];
       try {
         //verify
         const decoded = jwt.verify(token ,process.env.JWT_SECRET_KEY)
         if(!decoded){
         return res.status(501).json({error:"token invalid"})
         }
         //attach user information to the request object 
         req.user=decoded;
         next()
       } catch (error) {
        console.log(error);
        res.status(401).json({message:"Internal server error "})
        
       }

}

//token generate 

const generateToken = (payload)=>{
     return jwt.sign(payload,process.env.JWT_SECRET_KEY)
}
module.exports = {generateToken,jwtAuthMiddleware}