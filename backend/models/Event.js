import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    fullDescription: {
        type: String
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['Fest', 'Workshop', 'Competition'],
        required: true
    },
    department: {
        type: String,
        required: true
    },
    totalSeats: {
        type: Number,
        required: true
    },
    seatsLeft: {
        type: Number,
        required: true
    },
    registrationDeadline: {
        type: Date,
        required: true
    },
    registrationOpen: {
        type: Boolean,
        default: true
    },
    organizers: [{
        name: String,
        role: String
    }],
    schedule: [{
        time: String,
        activity: String
    }],
    rules: [String],
    prizes: [{
        position: String,
        reward: String
    }],
    image: {
        type: String
    }
}, {
    timestamps: true
});

const Event = mongoose.model('Event', eventSchema);

export default Event;
