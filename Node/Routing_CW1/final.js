const express = require('express');
const router = express.Router();

router.get('/stud/:username', (req, res) => {
  const username = req.params.username;

  if (username.toLowerCase() === 'daniel') {
    res.send(`Hello Daniel! This is your special profile.`);
  } else {
    res.send(`GET student profile for ${username}`);
  }
});

// Route: POST /prof/:username
router.post('/prof/:username', (req, res) => {
  res.send(`POST professor profile for ${req.params.username}`);
});

// Route: POST /emp
router.post('/emp', (req, res) => {
  res.send('POST employee profile');
});

module.exports = router;
