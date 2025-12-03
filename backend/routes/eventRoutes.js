import express from 'express';
import Event from '../models/Event.js';
import upload from '../middleware/uploadMiddleware.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
    try {
        const { category, department, status } = req.query;
        let query = {};

        if (category && category !== 'All') {
            query.category = category;
        }

        if (department && department !== 'All') {
            query.department = department;
        }

        if (status === 'Open') {
            query.registrationOpen = true;
        } else if (status === 'Closed') {
            query.registrationOpen = false;
        }

        const events = await Event.find(query).sort({ date: 1 });
        res.json({ success: true, data: events });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get single event by ID
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ success: false, message: 'Event not found' });
        }
        res.json({ success: true, data: event });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Create new event with image upload (Admin only)
router.post('/', protect, admin, upload.single('image'), async (req, res) => {
    try {
        const eventData = req.body;

        // Add image URL if file was uploaded
        if (req.file) {
            eventData.image = `/uploads/events/${req.file.filename}`;
        }

        const event = new Event(eventData);
        await event.save();
        res.status(201).json({ success: true, data: event });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// Update event (Admin only)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!event) {
            return res.status(404).json({ success: false, message: 'Event not found' });
        }
        res.json({ success: true, data: event });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// Delete event (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.status(404).json({ success: false, message: 'Event not found' });
        }
        res.json({ success: true, message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
