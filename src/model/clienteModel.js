
const pool = require('../config/db');

const clienteModel = {

    buscarCliente: async () => {
        const sql = 'SELECT * FROM clientes;';
        const [rows] = await pool.query(sql);
        return rows;
    },

    criarCliente: async (nome, cpf) => {
        const sql = 'INSERT INTO clientes (nome, cpf) VALUES (?,?)';
        const values = [nome, cpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    verificarCpf: async (cpf) => {
        const sql = 'SELECT * FROM clientes WHERE cpf = ?;';
        const [rows] = await pool.query(sql, cpf);
        return rows;
    }


};

module.exports = { clienteModel }