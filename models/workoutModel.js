const mongoose = require('mongoose')
const workoutSchema = new mongoose.Schema({
title: {
type: String,
required: true
},
reps: {
type: Number,
required: true
}, 
load: {
type: Number,
required: true 
},
user_id: {
    type: mongoose.Schema.Types.ObjectId, // لازم يكون ObjectId
    required: true,
    ref: 'User' // optional: يربط مع جدول الـ Users
  }
}, { timestamps: true })
module.exports = mongoose.model('Workout', 
workoutSchema)