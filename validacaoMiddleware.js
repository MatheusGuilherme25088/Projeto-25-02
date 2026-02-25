const validacaoMiddleware = {
    validarCarro: (req, res, next) => {
        const { placa, marcaModelo, ano } = req.body;
        
        if (!placa || !marcaModelo || !ano) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Todos os campos são obrigatórios: placa, marcaModelo, ano'
            });
        }
        
        next();
    },

    validarCliente: (req, res, next) => {
        const { nome, cpf, email, cnh } = req.body;
        
        if (!nome || !cpf || !email || !cnh) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Todos os campos são obrigatórios: nome, cpf, email, cnh'
            });
        }
        
        next();
    }
};

module.exports = validacaoMiddleware;