const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const projects = await db.getProjects();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
