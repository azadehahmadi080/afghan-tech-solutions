const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const team = await db.getTeamMembers();
    res.json(team);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
