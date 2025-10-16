const Workout = require('../models/workoutModel');
const mongoose = require('mongoose');

const getWorkouts = async (req, res) => {
    try {
        const user_id = req.user._id; // ناخد user_id من middleware
        const workouts = await Workout.find({ user_id }).sort({ createdAt: -1 });
        res.status(200).json(workouts);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getWorkout = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such workout' });
    }
    const workout = await Workout.findById(id);
    if (!workout) {
        return res.status(404).json({ error: 'No such workout' });
    }
    res.status(200).json(workout);
};

const createWorkout = async (req, res) => {
    const { title, load, reps } = req.body;

    if (!title || !load || !reps) {
        return res.status(400).json({ error: 'All fields must be filled' });
    }

    try {
        const workout = await Workout.create({
            title,
            load,
            reps,
            user_id: req.user._id, // ناخد user_id من middleware
        });
        res.status(200).json(workout);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteWorkout = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'No such workout' });
    }
    const workout = await Workout.findOneAndDelete({ _id: id });
    if (!workout) {
        return res.status(400).json({ error: 'No such workout' });
    }
    res.status(200).json(workout);
};

const updateWorkout = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'No such workout' });
    }
    const workout = await Workout.findOneAndUpdate(
        { _id: id },
        { ...req.body },
        { new: true } // ترجعلك النسخة المحدثة
    );
    if (!workout) {
        return res.status(400).json({ error: 'No such workout' });
    }
    res.status(200).json(workout);
};

// Export all functions at once
module.exports = {
    getWorkouts,
    getWorkout,
    createWorkout,
    deleteWorkout,
    updateWorkout
};
