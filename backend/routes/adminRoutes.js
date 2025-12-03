import express from 'express';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import Certificate from '../models/Certificate.js';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', async (req, res) => {
    try {
        const totalParticipants = await Registration.countDocuments();
        const eventsCount = await Event.countDocuments();
        const certificatesGenerated = await Certificate.countDocuments({ generated: true });
        const pendingCertificates = await Registration.countDocuments({ attended: true }) - certificatesGenerated;

        res.json({
            success: true,
            data: {
                totalParticipants,
                eventsCount,
                certificatesGenerated,
                pendingCertificates: Math.max(0, pendingCertificates)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get recent registrations
router.get('/recent-registrations', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const registrations = await Registration.find()
            .populate('event', 'title')
            .sort({ createdAt: -1 })
            .limit(limit);

        res.json({ success: true, data: registrations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get upcoming events with registration counts
router.get('/upcoming-events', async (req, res) => {
    try {
        const events = await Event.find({ date: { $gte: new Date() } })
            .sort({ date: 1 })
            .limit(5);

        const eventsWithCounts = await Promise.all(
            events.map(async (event) => {
                const registrationCount = await Registration.countDocuments({ event: event._id });
                return {
                    ...event.toObject(),
                    registrations: registrationCount
                };
            })
        );

        res.json({ success: true, data: eventsWithCounts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Export registrations to CSV format
router.get('/export/registrations/:eventId?', async (req, res) => {
    try {
        const query = req.params.eventId ? { event: req.params.eventId } : {};
        const registrations = await Registration.find(query)
            .populate('event', 'title date');

        // Convert to CSV format
        const csvData = registrations.map(reg => ({
            Name: reg.name,
            Email: reg.email,
            Phone: reg.phone,
            College: reg.college,
            Department: reg.department,
            Year: reg.year,
            Event: reg.event?.title || 'N/A',
            'Registration ID': reg.registrationId,
            Status: reg.status,
            Attended: reg.attended ? 'Yes' : 'No',
            'Registration Date': new Date(reg.createdAt).toLocaleDateString()
        }));

        res.json({ success: true, data: csvData });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
