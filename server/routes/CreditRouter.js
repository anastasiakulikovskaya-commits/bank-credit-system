const express = require('express');
const router = express.Router();
const requireRole = require('../utils/requireRole');
const creditController = require('../controllers/CreditController');

router.post('/', requireRole("ADMIN"), creditController.create);

router.get('/', creditController.readAll);
router.get('/:id', creditController.readById);

router.put('/', requireRole("ADMIN"), creditController.update);

router.delete('/:id', requireRole("ADMIN"), creditController.delete);


module.exports = router;