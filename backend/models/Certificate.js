import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
    registration: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Registration',
        required: true
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    participantName: {
        type: String,
        required: true
    },
    participantEmail: {
        type: String,
        required: true
    },
    certificateId: {
        type: String,
        unique: true,
        required: true
    },
    eventName: {
        type: String,
        required: true
    },
    eventDate: {
        type: Date,
        required: true
    },
    pdfPath: {
        type: String
    },
    generated: {
        type: Boolean,
        default: false
    },
    generatedAt: {
        type: Date
    },
    downloaded: {
        type: Boolean,
        default: false
    },
    downloadedAt: {
        type: Date
    }
}, {
    timestamps: true
});

const Certificate = mongoose.model('Certificate', certificateSchema);

export default Certificate;
