const mongoose = require("mongoose");
const bcrypt= require("bcrypt");
require('dotenv').config();

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    mobile: {
      type: String,
      required:true
    },
    email: {
      type: String,
    },
    adharCardNumber: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },
    role: {
      type:String,
      enum: ["voter", "admin"],
      default:"voter"
    },
    isVoted:{
        type:Boolean,
        default:false
    }
  },
  { timestamps: true },
);


//bcrypt the password 

 userSchema.pre('save',async function(){
   const User = this;

   if(!(User.isModified('password'))) return 
   try {
    const password = await User.password;
     const salt =  await bcrypt.genSalt(Number(process.env.SALT_ROUNDS))
    const hashedPassword = await bcrypt.hash(password,salt)

    User.password=hashedPassword;
   } catch (error) {
    console.log(error);
   }
  
})

userSchema.methods.comparePassword= async function(userPassword){
try {
  const isMatch =  await bcrypt.compare(userPassword,this.password)
  return isMatch;
} catch (error) {
  throw error ;
}
}

const User = mongoose.model("User", userSchema);

module.exports = User;
