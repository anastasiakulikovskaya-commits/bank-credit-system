const express = require('express');
const router = express.Router();
const requireRole = require('../utils/requireRole');
const fileController = require('../controllers/FileController');

router.post('/', requireRole("ADMIN"), fileController.create);
router.get('/:name', fileController.readByName);

module.exports = router;