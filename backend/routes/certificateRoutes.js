import express from 'express';
import Certificate from '../models/Certificate.js';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import generateCertificate from '../utils/certificateGenerator.js';
import { sendCertificateEmail } from '../utils/emailService.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Generate certificate for a registration
router.post('/generate', protect, admin, async (req, res) => {
    try {
        const { registrationId } = req.body;

        const registration = await Registration.findOne({ registrationId })
            .populate('event');

        if (!registration) {
            return res.status(404).json({ success: false, message: 'Registration not found' });
        }

        if (!registration.attended) {
            return res.status(400).json({
                success: false,
                message: 'Certificate can only be generated for attended events'
            });
        }

        // Check if certificate already exists
        let certificate = await Certificate.findOne({ registration: registration._id });

        if (!certificate) {
            const certificateId = `CERT${Date.now()}${Math.floor(Math.random() * 1000)}`;

            // Generate PDF certificate
            const pdfResult = await generateCertificate({
                participantName: registration.name,
                eventName: registration.event.title,
                eventDate: registration.event.date,
                certificateId
            });

            certificate = new Certificate({
                registration: registration._id,
                event: registration.event._id,
                participantName: registration.name,
                participantEmail: registration.email,
                certificateId,
                pdfPath: pdfResult.filepath,
                generated: true,
                generatedAt: new Date()
            });

            await certificate.save();

            // Send certificate email
            try {
                await sendCertificateEmail({
                    name: registration.name,
                    email: registration.email,
                    event: registration.event,
                    certificateId,
                    pdfPath: pdfResult.filepath
                });
            } catch (emailError) {
                console.error('Certificate email failed:', emailError);
            }
        }

        res.json({
            success: true,
            data: certificate,
            message: 'Certificate generated successfully and sent via email'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get certificate by email and registration ID
router.post('/find', async (req, res) => {
    try {
        const { email, regId } = req.body;

        const registration = await Registration.findOne({
            email: email.toLowerCase(),
            registrationId: regId
        }).populate('event');

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: 'No registration found with these details'
            });
        }

        // Check if user attended the event
        if (!registration.attended) {
            return res.status(400).json({
                success: false,
                message: 'Certificate is only available for attended events. Please attend the event first.'
            });
        }

        // Check if certificate exists
        let certificate = await Certificate.findOne({ registration: registration._id })
            .populate('event');

        // Auto-generate certificate if it doesn't exist
        if (!certificate) {
            const certificateId = `CERT${Date.now()}${Math.floor(Math.random() * 1000)}`;

            // Generate PDF certificate
            try {
                const pdfResult = await generateCertificate({
                    participantName: registration.name,
                    eventName: registration.event.title,
                    eventDate: registration.event.date,
                    certificateId
                });

                certificate = new Certificate({
                    registration: registration._id,
                    event: registration.event._id,
                    participantName: registration.name,
                    participantEmail: registration.email,
                    eventName: registration.event.title,
                    eventDate: registration.event.date,
                    certificateId,
                    pdfPath: pdfResult?.filepath || null,
                    generated: true,
                    generatedAt: new Date()
                });

                await certificate.save();

                // Send certificate email
                try {
                    await sendCertificateEmail({
                        name: registration.name,
                        email: registration.email,
                        event: registration.event,
                        certificateId,
                        pdfPath: pdfResult?.filepath
                    });
                } catch (emailError) {
                    console.error('Certificate email failed:', emailError);
                }
            } catch (genError) {
                console.error('Certificate generation error:', genError);
                // Still create certificate record even if PDF generation fails
                certificate = new Certificate({
                    registration: registration._id,
                    event: registration.event._id,
                    participantName: registration.name,
                    participantEmail: registration.email,
                    eventName: registration.event.title,
                    eventDate: registration.event.date,
                    certificateId,
                    generated: true,
                    generatedAt: new Date()
                });
                await certificate.save();
            }
        }

        // Mark as downloaded
        if (!certificate.downloaded) {
            certificate.downloaded = true;
            certificate.downloadedAt = new Date();
            await certificate.save();
        }

        res.json({
            success: true,
            data: {
                certificate,
                registration
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get all certificates (Admin only)
router.get('/', protect, admin, async (req, res) => {
    try {
        const certificates = await Certificate.find()
            .populate('event', 'title date')
            .populate('registration', 'name email registrationId')
            .sort({ createdAt: -1 });
        res.json({ success: true, data: certificates });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Bulk generate certificates for an event (Admin only)
router.post('/bulk-generate/:eventId', protect, admin, async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) {
            return res.status(404).json({ success: false, message: 'Event not found' });
        }

        const attendedRegistrations = await Registration.find({
            event: req.params.eventId,
            attended: true
        });

        const certificates = [];

        for (const registration of attendedRegistrations) {
            let certificate = await Certificate.findOne({ registration: registration._id });

            if (!certificate) {
                const certificateId = `CERT${Date.now()}${Math.floor(Math.random() * 1000)}`;

                // Generate PDF
                const pdfResult = await generateCertificate({
                    participantName: registration.name,
                    eventName: event.title,
                    eventDate: event.date,
                    certificateId
                });

                certificate = new Certificate({
                    registration: registration._id,
                    event: registration.event,
                    participantName: registration.name,
                    participantEmail: registration.email,
                    certificateId,
                    pdfPath: pdfResult.filepath,
                    generated: true,
                    generatedAt: new Date()
                });

                await certificate.save();
                certificates.push(certificate);

                // Send email
                try {
                    await sendCertificateEmail({
                        name: registration.name,
                        email: registration.email,
                        event: event,
                        certificateId,
                        pdfPath: pdfResult.filepath
                    });
                } catch (emailError) {
                    console.error('Email failed for', registration.email);
                }
            }
        }

        res.json({
            success: true,
            message: `Generated ${certificates.length} certificates`,
            data: certificates
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
