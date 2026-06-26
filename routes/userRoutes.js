const express = require('express');
const User = require('../models/User')
const {generateToken,jwtAuthMiddleware} = require('../jwt');
const Candidate = require('../models/Candidate');


const route = express();

route.post('/signup', async(req,res)=>{
   const data = req.body;
    try {
    const newUser = new User(data)
    const response = await newUser.save()

    // generate token  

    const payload= {
      id :response._id,
     
    }
    
   const token = await  generateToken(payload)
    res.status(200).json({response,token})
    console.log("User signup successfully");
    
   } catch (error) {
    console.log(error);
    
    res.status(501).json({error:"Something went wrong"})
   }

})


route.post('/login', async (req,res)=>{
 try {
    const {adharCardNumber,password} = req.body;  

    const user = await User.findOne({adharCardNumber:adharCardNumber});

    if(!user || !(await user.comparePassword(password))){
      return res.status(401).json({error:"username and password does not match "})
    }

    //generate token 

    const payload = {
      id:user._id
    }
    const token = generateToken(payload)

    res.json({token})
 } catch (error) {
    console.log(error);
    
    res.status(501).json({error:"Something went wrong"})
   }

})


route.get('/profile', jwtAuthMiddleware, async (req,res)=>{
 try {
    const userData = req.user;
    const userId = userData.id;
    console.log(req.user);
console.log(userId);

    const user = await User.findById(userId);

      if (!user) {
            return res.status(404).json({
                error: "User not found"
            })
         }

    res.status(200).json({user});

} catch (error) {
    console.log(error);
   
    res.status(501).json({error:"Something went wrong"})
   }
})

route.put('/profile/password',jwtAuthMiddleware,async()=>{
   try {
      const userId = req.user.id;          //Extract the id fronm the token 
      const {currentPassword,newPassword}= req.body //Extract new and current password from the body ;

      //find the user by user id
      const user = await User.findById(userId) ;

      if(!(await user.comparePassword(currentPassword))){
         res.status(501).json({error:"Invalid  passsword"})
      }
      user.password=newPassword;
      await user.save();


      console.log("password change successfully");

      res.status(200).json({messsage: "Password change successfully"})
     } catch (error) {
        console.log(error);
        res.status(401).json({message:"Internal server error "})
        
       }
})


// route.get('/candidates', async(req,res)=>{
//     try {
//         const response = await User.find()
//         console.log("data fetched");
//         res.status(200).json(response)
//      } catch (error) {
//     console.log(error);
    
//     res.status(501).json({error:"Something went wrong"})
//    }
// })
// route.patch('/user/:id',(req,res)=>{

// })
// route.delete('/user/:id',(req,res)=>{

// })

route.get('/candidates',async (req,res)=>{
try {
       const data = await Candidate.find();
       res.status(200).json({message:"candidates fetched "})
       console.log("candidates fetched ");
       
   } catch (error) {
        console.log(error);
        res.status(501).json({error:"something went wrong"})  
   }
    
})

   


module.exports = route;