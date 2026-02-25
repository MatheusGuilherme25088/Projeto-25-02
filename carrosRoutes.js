const express = require('express');
const router = express.Router();
const carrosController = require('../controllers/carrosController');

router.get('/', carrosController.listarTodos);
router.get('/disponiveis', carrosController.listarDisponiveis);
router.get('/:placa', carrosController.buscarPorPlaca);
router.post('/', carrosController.adicionar);
router.put('/:placa', carrosController.atualizar);
router.delete('/:placa', carrosController.remover);

module.exports = router;