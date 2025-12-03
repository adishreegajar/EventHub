import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create transporter
const createTransporter = () => {
    return nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send registration confirmation email with QR code
export const sendRegistrationEmail = async (registrationData) => {
    const { name, email, event, registrationId, qrCode } = registrationData;

    const transporter = createTransporter();

    // Convert base64 QR code to buffer
    const qrBuffer = Buffer.from(qrCode.split(',')[1], 'base64');

    const mailOptions = {
        from: `"EventHub" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Registration Confirmed - ${event.title}`,
        html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .qr-container {
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            background: white;
            border-radius: 10px;
          }
          .event-details {
            background: white;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #eee;
          }
          .label {
            font-weight: bold;
            color: #667eea;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            color: #666;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🎉 Registration Successful!</h1>
        </div>
        <div class="content">
          <p>Dear ${name},</p>
          <p>Thank you for registering for <strong>${event.title}</strong>. Your registration has been confirmed!</p>
          
          <div class="event-details">
            <h3>Event Details</h3>
            <div class="detail-row">
              <span class="label">Event:</span>
              <span>${event.title}</span>
            </div>
            <div class="detail-row">
              <span class="label">Date:</span>
              <span>${new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div class="detail-row">
              <span class="label">Time:</span>
              <span>${event.time}</span>
            </div>
            <div class="detail-row">
              <span class="label">Location:</span>
              <span>${event.location}</span>
            </div>
            <div class="detail-row">
              <span class="label">Registration ID:</span>
              <span><strong>${registrationId}</strong></span>
            </div>
          </div>

          <div class="qr-container">
            <h3>Your Entry QR Code</h3>
            <p>Show this QR code at the event entrance:</p>
            <img src="cid:qrcode" alt="QR Code" style="max-width: 250px; margin: 20px auto; display: block;" />
            <p style="color: #666; font-size: 14px;">Please save this email or download the QR code</p>
          </div>

          <p><strong>Important Notes:</strong></p>
          <ul>
            <li>Please arrive 30 minutes before the event starts</li>
            <li>Bring a valid ID for verification</li>
            <li>Keep this QR code handy for quick entry</li>
          </ul>

          <p>If you have any questions, please don't hesitate to contact us.</p>
          <p>See you at the event!</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} EventHub. All rights reserved.</p>
          <p>This is an automated email. Please do not reply.</p>
        </div>
      </body>
      </html>
    `,
        attachments: [
            {
                filename: 'qr-code.png',
                content: qrBuffer,
                cid: 'qrcode'
            }
        ]
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true, message: 'Email sent successfully' };
    } catch (error) {
        console.error('Email error:', error);
        return { success: false, message: error.message };
    }
};

// Send certificate notification email
export const sendCertificateEmail = async (certificateData) => {
    const { name, email, event, certificateId, pdfPath } = certificateData;

    const transporter = createTransporter();

    const mailOptions = {
        from: `"EventHub" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Your Certificate is Ready - ${event.title}`,
        html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .button {
            display: inline-block;
            padding: 15px 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            color: #666;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🏆 Certificate Ready!</h1>
        </div>
        <div class="content">
          <p>Dear ${name},</p>
          <p>Congratulations! Your certificate of participation for <strong>${event.title}</strong> is now ready.</p>
          
          <p>Your certificate has been attached to this email. You can also download it anytime from your dashboard.</p>
          
          <p><strong>Certificate ID:</strong> ${certificateId}</p>
          
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/certificate" class="button">View Certificate</a>
          </p>

          <p>Thank you for participating in our event!</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} EventHub. All rights reserved.</p>
        </div>
      </body>
      </html>
    `,
        attachments: pdfPath ? [
            {
                filename: `certificate-${certificateId}.pdf`,
                path: pdfPath
            }
        ] : []
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true, message: 'Certificate email sent successfully' };
    } catch (error) {
        console.error('Email error:', error);
        return { success: false, message: error.message };
    }
};

export default {
    sendRegistrationEmail,
    sendCertificateEmail
};
