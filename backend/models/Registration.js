import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true
    },
    college: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: true
    },
    paymentMode: {
        type: String,
        enum: ['free', 'online', 'offline'],
        default: 'free'
    },
    registrationId: {
        type: String,
        unique: true,
        required: true
    },
    qrCode: {
        type: String
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled', 'Attended'],
        default: 'Confirmed'
    },
    attended: {
        type: Boolean,
        default: false
    },
    attendedAt: {
        type: Date
    }
}, {
    timestamps: true
});

const Registration = mongoose.model('Registration', registrationSchema);

export default Registration;
