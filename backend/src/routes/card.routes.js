const express = require('express');
const router = express.Router();
const { recharge } = require('../controllers/card.controller');

router.post('/recharge', recharge);

module.exports = router;
