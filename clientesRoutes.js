const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientesController');

router.get('/', clientesController.listarTodos);
router.get('/email/:email', clientesController.buscarPorEmail);
router.get('/cpf/:cpf', clientesController.buscarPorCPF);
router.post('/', clientesController.adicionar);
router.put('/:email', clientesController.atualizar);
router.delete('/:email', clientesController.remover);

module.exports = router;