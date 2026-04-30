const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuario.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/', verifyToken, usuarioController.getAll);
router.get('/:id', verifyToken, usuarioController.getById);
router.post('/', verifyToken, usuarioController.create);
router.put('/:id', verifyToken, usuarioController.update);
router.delete('/:id', verifyToken, usuarioController.remove);

module.exports = router;
