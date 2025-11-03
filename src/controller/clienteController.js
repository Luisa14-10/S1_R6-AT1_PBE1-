const {clienteModel} = require('../model/clienteModel');

const clienteController ={


    
    buscaClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarCliente();

            if (clientes.length > 0) {
                res.status(200).json({ message: 'Clientes encontrados', data: clientes });
            } else {
                res.status(404).json({ message: 'Nenhum cliente encontrado' });
            }

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    
    criacaoCliente: async (req, res) => {
        try {
            const { nome, cpf } = req.body;

            console.log(nome, cpf)
            
            if (!nome || nome.length < 3 || !cpf || cpf.length < 11) {
                return res.status(400).json({ message: 'Dados inválidos. Verifique o nome e o CPF.' });
            }

            
            const clienteExistente = await clienteModel.verificarCpf(cpf);
            if (clienteExistente.length >0) {
                return res.status(409).json({ message: 'CPF já cadastrado, tente novamente' });
            }

            
            const resultado = await clienteModel.criarCliente(nome, cpf);

            if (resultado && resultado !== 0) {
              return  res.status(201).json({message: 'Cliente criado com sucesso!', data: resultado});

            } else {
                throw new Error('Ocorreu um erro na criação do cliente');
            }

        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ocorreu um erro no servidor.', errorMessage: error.message});

        }
    }
};
module.exports = { clienteController};