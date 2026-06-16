
const mongoose = require('mongoose');
require('dotenv').config();
const Mongo_URL_LOCAL = process.env.Mongo_URL_LOCAL;

mongoose.connect(Mongo_URL_LOCAL);
const db = mongoose.connection;

db.on('connected',()=>{
     console.log("Mongodb connected");
     
})
db.on('disconnected',()=>{
console.log("Mongodb disconnected");

})
db.on('error',()=>{
  console.log(`mongodb connection error: ${error}`);
  
})

module.exports=db;

