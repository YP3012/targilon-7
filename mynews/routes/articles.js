const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/articles');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/', ctrl.create);
router.patch('/:id', ctrl.patch);
router.delete('/:id', ctrl.destroy);

module.exports = router;
