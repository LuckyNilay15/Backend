const express = require('express');
const router = express.Router();

const profileRouter = require('./final');
router.use('/yatri/profile', profileRouter);

module.exports = router;
