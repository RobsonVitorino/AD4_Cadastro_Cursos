const express = require('express');
const router = express.Router();
const cursosController = require('../controllers/cursosController');

router.get('/', cursosController.listarCursos);
router.get('/:id', cursosController.buscarCursoPorId);
router.post('/', cursosController.criarCurso);
router.put('/:id', cursosController.atualizarCurso);
router.delete('/:id', cursosController.excluirCurso);

module.exports = router;
