const express = require('express');
const router = express.Router();
const { reserve } = require('../controllers/bus.controller');

router.post('/reserve', reserve);

module.exports = router;
