const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ''
    },
    completed: {
        type: Boolean,
        default: false
    },
    dueDate: {
        type: Date,
        default: null
    },
    reminderTime: {
        type: Date,
        default: null
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    category: {
        type: String,
        enum: ['Work', 'Personal', 'Study', 'Shopping', 'Health', 'Other'],
        default: 'Personal'
    }
}, { timestamps: true });

module.exports = mongoose.model('Todo', todoSchema);