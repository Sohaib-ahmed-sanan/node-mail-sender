const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    secure: true, // For port 465
    auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD,
    },
});

/**
 * Send bulk emails asynchronously
 * @param {string} subject
 * @param {string} message
 * @param {array} recipients
 */
async function sendBulkEmails(subject, message, recipients) {
    for (const email of recipients) {
        try {
            await transporter.sendMail({
                from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_ADDRESS}>`,
                to: email,
                subject: subject,
                html: `${message}`,
            });
            console.log(`✅ Email sent to: ${email}`);
        } catch (err) {
            console.error(`❌ Failed to send to ${email}:`, err.message);
        }
    }
}

module.exports = sendBulkEmails;
