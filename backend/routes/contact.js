const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res, next) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required: name, email, subject, and message.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  try {
    const id = await db.createContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    console.log('Contact form submission saved:', {
      id,
      name,
      email,
      subject,
    });

    res.status(200).json({
      success: true,
      id,
      message: 'Thank you for reaching out! We will get back to you within 24 hours.',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
