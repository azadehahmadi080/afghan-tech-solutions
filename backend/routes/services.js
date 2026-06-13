const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const services = await db.getServices();
    res.json(services);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
