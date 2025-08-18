const express = require('express');
const multer = require('multer');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // For serving static files

// Configure file upload storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Email transporter configuration
const transporter = nodemailer.createTransport({
    service: 'gmail', // or your email provider
    auth: {
        user: 'your.email@gmail.com',
        pass: 'your-email-password-or-app-password'
    }
});

// Route to handle form submission
app.post('/submit-quote', upload.array('files'), async (req, res) => {
    try {
        const { name, company, email, phone, product, quantity, requirements, deadline } = req.body;

        // Validate required fields
        if (!name || !email || !phone || !product || !requirements) {
            return res.status(400).json({
                success: false,
                message: 'Please fill in all required fields'
            });
        }

        // Prepare email content
        const mailOptions = {
            from: 'your.email@gmail.com',
            to: 'sales@plelectronics.com', // Your company email
            subject: `New Quote Request from ${company || name}`,
            html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Product/Service:</strong> ${product}</p>
        <p><strong>Quantity:</strong> ${quantity || 'Not specified'}</p>
        <p><strong>Requirements:</strong></p>
        <p>${requirements.replace(/\n/g, '<br>')}</p>
        <p><strong>Target Deadline:</strong> ${deadline || 'Not specified'}</p>
        ${req.files.length > 0 ? `<p><strong>Attachments:</strong> ${req.files.length} file(s)</p>` : ''}
      `,
            attachments: req.files.map(file => ({
                filename: file.originalname,
                path: file.path
            }))
        };

        // Send email notification
        await transporter.sendMail(mailOptions);

        // Here you could also save to a database if needed

        res.json({
            success: true,
            message: 'Thank you for your quote request! Our team will contact you within 24 hours.'
        });
    } catch (error) {
        console.error('Error processing quote:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your request. Please try again later.'
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});