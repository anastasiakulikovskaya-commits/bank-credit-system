const express = require('express');
const router = express.Router();
const creditRequestController = require('../controllers/CreditRequestController');

router.post('/', creditRequestController.create);

router.get('/', creditRequestController.readAll);
router.get('/:id', creditRequestController.readById);
router.get('/account/:id', creditRequestController.readByAccountId);

router.put('/', creditRequestController.update);

module.exports = router;