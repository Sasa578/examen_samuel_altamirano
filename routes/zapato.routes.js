const express = require('express');
const router = express.Router();
const zapatoController = require('../controllers/zapato.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/', verifyToken, zapatoController.getAll);
router.get('/:id', verifyToken, zapatoController.getById);
router.post('/', verifyToken, zapatoController.create);
router.put('/:id', verifyToken, zapatoController.update);
router.delete('/:id', verifyToken, zapatoController.remove);

module.exports = router;
