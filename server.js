const expres = require("express");

const userRouter= require('./routes/userRoutes')
const candidateRouter= require('./routes/CandidateRoutes')

const {jwtAuthMiddleware} = require('./jwt');

const db = require('./db')

const app = expres();
const bodyParser = require('body-parser')

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("welcome to my voting app");
});

app.use('/user',userRouter)
app.use('/candidate',candidateRouter)

app.listen(3000, () => {
  console.log("server is runnning at port 3000 ");
});
