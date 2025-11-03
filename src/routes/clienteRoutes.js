const express = require('express');
const clienteRoutes = express.Router();

const { clienteController } = require('../controller/clienteController');


clienteRoutes.get('/clientes', clienteController.buscaClientes);
clienteRoutes.post('/clientes', clienteController.criacaoCliente);

module.exports = { clienteRoutes };
