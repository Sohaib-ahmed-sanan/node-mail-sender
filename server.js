const express = require('express');
const path = require('path');
require('dotenv').config();
const sendBulkEmails = require('./emailService');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/send-email', async (req, res) => {
    const { subject, message, recipients } = req.body;

    if (!subject || !message || !recipients) {
        return res.status(400).json({ success: false, message: 'All fields are required!' });
    }

    const emailList = recipients.split(',').map(email => email.trim()).filter(e => e);

    if (emailList.length === 0) {
        return res.status(400).json({ success: false, message: 'Please provide at least one email.' });
    }

    if (emailList.length > 60) {
        return res.status(400).json({ success: false, message: 'You can only send to a maximum of 60 emails.' });
    }

    sendBulkEmails(subject, message, emailList)
        .then(() => console.log('Emails sent in background!'))
        .catch(err => console.error('Error sending emails:', err));

    return res.json({ success: true, message: 'Emails are being sent in the background.' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
