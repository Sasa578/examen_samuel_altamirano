const express = require('express');
const router = express.Router();
const mediaController = require('../controllers/media.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/', verifyToken, mediaController.getAll);
router.get('/:id', verifyToken, mediaController.getById);
router.post('/', verifyToken, mediaController.create);
router.put('/:id', verifyToken, mediaController.update);
router.delete('/:id', verifyToken, mediaController.remove);

module.exports = router;
