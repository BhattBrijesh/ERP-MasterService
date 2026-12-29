const programRoutes = require('../modules/program/program.routes');
const express = require('express');
const router = express.Router();

router.use('/program', programRoutes);

module.exports = router;
