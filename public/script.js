document.getElementById('sendBtn').addEventListener('click', async () => {
    const subject = document.getElementById('subject').value.trim();
    const recipients = document.getElementById('recipients').value.trim();
    const message = document.getElementById('message').value.trim();
    const statusText = document.getElementById('status');

    if (!subject || !recipients || !message) {
        statusText.textContent = 'All fields are required!';
        statusText.style.color = 'red';
        return;
    }

    statusText.textContent = 'Sending in background...';
    statusText.style.color = 'blue';

    try {
        const response = await fetch('/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ subject, recipients, message })
        });

        const result = await response.json();

        if (result.success) {
            statusText.textContent = 'Emails are being sent!';
            statusText.style.color = 'green';
        } else {
            statusText.textContent = result.message;
            statusText.style.color = 'red';
        }
    } catch (error) {
        statusText.textContent = 'Error sending emails!';
        statusText.style.color = 'red';
    }
});
