const express = require("express");
const User = require("../models/User");
const { generateToken, jwtAuthMiddleware } = require("../jwt");
const Candidate = require("../models/Candidate");

const route = express();

const checkAdminRole = async (userId) => {
  try {
    const user = await User.findById(userId);
    return user.role == "admin";
  } catch (error) {
    return false;
  }
};

//post route to add a candidate ;
route.post("/", jwtAuthMiddleware,async (req, res) => {
  try {
    if ( await  !checkAdminRole(req.user.id))
      return res.status(401).json({ messages: "user does not have  admin role"  });

    const data = req.body; //Assume that request  body cantains the candidate data

    // create a new Candidate document using mongoose  model
    const newCandidate = new Candidate(data);
    const response = await newCandidate.save();
    console.log("save candidate ");

    res.status(200).json(response);
  } catch (error) {
    console.log(error);

    res.status(501).json({ error: "Something went wrong" });
  }
});





route.put("/:candidateID" ,jwtAuthMiddleware, async () => {
  try {

     if (await !checkAdminRole(req.user.id))
      return res.status(403).json({ messages: "user does not have  admin role" });

    const candidateID = req.params.id; //Extract the id from the parameter 
   const updateCandidateData = req.body;


const response = await Candidate.findByIdAndUpdate(candidateID,updateCandidateData)


if(!response){
   return res.status(403).json({error : "Candidate not found "})
}
    res.status(200).json({ messsage: " Candidate update successfully" },response);
  } catch (error) {
    console.log(error);
    res.status(401).json({ message: "Internal server error " });
  }
});


route.delete('/:candidateID',jwtAuthMiddleware, async (req,res)=>{
  try {
     if (await !checkAdminRole(req.user.id))
      return res.status(403).json({ messages:"user does not have  admin role" });
   const candiateID = req.paramsms.id;
   const response = await Candidate.findByIdAndDelete(candidateID);

   if(!response){
      res.status(404).json({error: "candidate not found"})
   }
   res.status(200).json({messages:"candidate delete sucessfully"})
  } catch (error) {
   
  }
})

route.get("/candidates",jwtAuthMiddleware, async (req, res) => {
  try {
    const data = await Candidate.find();
    res.status(200).json({ message: "candidates fetched " });
    console.log("candidates fetched ");
  } catch (error) {
    console.log(error);
    res.status(501).json({ error: "something went wrong" });
  }
});



route.post('/vote/:CandidateID',async(req,res)=>{
try {
   const userID = req.user.id ;
     const candiateID = req.params.id ;
     
     const candidate = await Candidate.findById(candidateID);

     if(!candiate){
      res.status(401).json({error: "candidate not found"});
     }
    const user = await User.findById(userID);
     if(!user){
      res.status(401).json({error: "user not found"});
     }
     if(user.role=="admin"){
      res.status(403).json({message:"admin does not give vote "})
     }
     if(user.isVoted==true){
      res.status(403).json({message:" already voted "})
     }

     candidate.votes.push({userID:userID});
     candidate.voteCount++;
     await candiate.save();

     user.isVoted=true;
     await user.save();

     res.status(200).json({message:"vote recorded sucessfully"})

  } catch (error) {
    console.log(error);
    res.status(501).json({ error: "something went wrong" });
  }
});

//vote count 
route.get('/vote/count',jwtAuthMiddleware,async(req,res)=>{
 try {
   const candidate = await Candidate.find().sort({voteCount: 'desc'});

   //Map the candidate to only return their name and voteCount

   const voteRecorde = candidate.map((data)=>{
     return {
      party: data.party,
      count:data.voteCount
     }
   });
 } catch (error) {
   
 }
})

module.exports = route;
