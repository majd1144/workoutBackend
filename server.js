const express =require('express')
const mongoose =require('mongoose')
const cors=require('cors')
require('dotenv').config()
const workoutRoutes= require('./routes/workout')
const userRoutes = require('./routes/user');

const  app=express()
app.use(express.json())
app.use(cors())
app.use('/api/workouts',workoutRoutes)
app.use('/api/users', userRoutes);

async function connectDB() {
try {
await mongoose.connect(process.env.MONGO_URI)
app.listen(process.env.PORT, () => {
console.log('connected to db and listening for requests on port', 
process.env.PORT)
})
} catch (error) {
console.log(error)
}
}
connectDB()
  