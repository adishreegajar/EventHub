import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure certificates directory exists
const certificatesDir = path.join(__dirname, '../certificates');
if (!fs.existsSync(certificatesDir)) {
    fs.mkdirSync(certificatesDir, { recursive: true });
}

export const generateCertificate = async (certificateData) => {
    const { participantName, eventName, eventDate, certificateId } = certificateData;

    return new Promise(async (resolve, reject) => {
        try {
            // Create PDF document
            const doc = new PDFDocument({
                size: 'A4',
                layout: 'landscape',
                margins: { top: 50, bottom: 50, left: 50, right: 50 }
            });

            const filename = `${certificateId}.pdf`;
            const filepath = path.join(certificatesDir, filename);

            // Pipe PDF to file
            const stream = fs.createWriteStream(filepath);
            doc.pipe(stream);

            // Add decorative border
            doc.lineWidth(3);
            doc.strokeColor('#667eea')
                .rect(30, 30, doc.page.width - 60, doc.page.height - 60)
                .stroke();

            doc.lineWidth(1);
            doc.strokeColor('#764ba2')
                .rect(40, 40, doc.page.width - 80, doc.page.height - 80)
                .stroke();

            // Add rainbow gradient effect (simulated with multiple lines)
            const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];
            for (let i = 0; i < 5; i++) {
                doc.strokeColor(colors[i])
                    .lineWidth(0.5)
                    .rect(45 + i, 45 + i, doc.page.width - 90 - (i * 2), doc.page.height - 90 - (i * 2))
                    .stroke();
            }

            // Title
            doc.fontSize(40)
                .fillColor('#667eea')
                .font('Helvetica-Bold')
                .text('CERTIFICATE', 0, 100, { align: 'center' });

            doc.fontSize(20)
                .fillColor('#333333')
                .font('Helvetica')
                .text('OF PARTICIPATION', 0, 150, { align: 'center' });

            // Decorative line
            doc.moveTo(200, 190)
                .lineTo(doc.page.width - 200, 190)
                .strokeColor('#667eea')
                .lineWidth(2)
                .stroke();

            // Body text
            doc.fontSize(16)
                .fillColor('#666666')
                .font('Helvetica')
                .text('This is to certify that', 0, 230, { align: 'center' });

            // Participant name
            doc.fontSize(36)
                .fillColor('#667eea')
                .font('Helvetica-Bold')
                .text(participantName, 0, 270, { align: 'center' });

            // Event details
            doc.fontSize(16)
                .fillColor('#666666')
                .font('Helvetica')
                .text('has successfully participated in', 0, 330, { align: 'center' });

            doc.fontSize(28)
                .fillColor('#764ba2')
                .font('Helvetica-Bold')
                .text(eventName, 0, 370, { align: 'center' });

            doc.fontSize(14)
                .fillColor('#666666')
                .font('Helvetica-Oblique')
                .text(`held on ${new Date(eventDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                })}`, 0, 420, { align: 'center' });

            // Generate QR code
            const qrCodeData = JSON.stringify({
                certificateId,
                participantName,
                eventName,
                eventDate,
                verificationUrl: `${process.env.FRONTEND_URL}/verify/${certificateId}`
            });

            const qrCodeBuffer = await QRCode.toBuffer(qrCodeData, {
                width: 100,
                margin: 1
            });

            // Add QR code
            doc.image(qrCodeBuffer, doc.page.width - 150, doc.page.height - 150, {
                width: 100,
                height: 100
            });

            // Certificate ID
            doc.fontSize(10)
                .fillColor('#999999')
                .font('Helvetica')
                .text(`Certificate ID: ${certificateId}`, 50, doc.page.height - 80);

            // Signature section
            doc.fontSize(12)
                .fillColor('#333333')
                .font('Helvetica-Bold')
                .text('Authorized Signature', 150, doc.page.height - 100);

            doc.moveTo(150, doc.page.height - 110)
                .lineTo(300, doc.page.height - 110)
                .strokeColor('#333333')
                .lineWidth(1)
                .stroke();

            // Finalize PDF
            doc.end();

            stream.on('finish', () => {
                resolve({
                    filename,
                    filepath,
                    url: `/certificates/${filename}`
                });
            });

            stream.on('error', reject);

        } catch (error) {
            reject(error);
        }
    });
};

export default generateCertificate;
