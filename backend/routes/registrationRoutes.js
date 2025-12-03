import express from 'express';
import QRCode from 'qrcode';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import { sendRegistrationEmail } from '../utils/emailService.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create new registration
router.post('/', async (req, res) => {
    try {
        const { eventId, name, email, phone, college, department, year, paymentMode } = req.body;

        // Check if event exists
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ success: false, message: 'Event not found' });
        }

        // Check if seats are available
        if (event.seatsLeft <= 0) {
            return res.status(400).json({ success: false, message: 'No seats available' });
        }

        // Check if registration is open
        if (!event.registrationOpen) {
            return res.status(400).json({ success: false, message: 'Registration is closed' });
        }

        // Generate unique registration ID
        const registrationId = `REG${Date.now()}${Math.floor(Math.random() * 1000)}`;

        // Create registration data for QR code
        const qrData = JSON.stringify({
            regId: registrationId,
            name,
            email,
            event: event.title,
            eventId: event._id,
            date: new Date().toISOString()
        });

        // Generate QR code
        const qrCode = await QRCode.toDataURL(qrData);

        // Create registration
        const registration = new Registration({
            event: eventId,
            name,
            email,
            phone,
            college,
            department,
            year,
            paymentMode,
            registrationId,
            qrCode
        });

        await registration.save();

        // Update event seats
        event.seatsLeft -= 1;
        await event.save();

        // Send confirmation email
        try {
            await sendRegistrationEmail({
                name,
                email,
                event,
                registrationId,
                qrCode
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Continue even if email fails
        }

        res.status(201).json({
            success: true,
            data: {
                registration,
                qrCode,
                message: 'Registration successful! Check your email for confirmation.'
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// Get all registrations (Admin only)
router.get('/', protect, async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate('event', 'title date location')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: registrations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get registration by ID
router.get('/:id', protect, async (req, res) => {
    try {
        const registration = await Registration.findById(req.params.id)
            .populate('event');
        if (!registration) {
            return res.status(404).json({ success: false, message: 'Registration not found' });
        }
        res.json({ success: true, data: registration });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Verify QR code and mark attendance
router.post('/verify', protect, async (req, res) => {
    try {
        const { registrationId } = req.body;

        const registration = await Registration.findOne({ registrationId })
            .populate('event');

        if (!registration) {
            return res.status(404).json({ success: false, message: 'Invalid QR code' });
        }

        if (registration.attended) {
            return res.json({
                success: true,
                message: 'Already checked in',
                data: registration
            });
        }

        registration.attended = true;
        registration.attendedAt = new Date();
        registration.status = 'Attended';
        await registration.save();

        res.json({
            success: true,
            message: 'Check-in successful',
            data: registration
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
