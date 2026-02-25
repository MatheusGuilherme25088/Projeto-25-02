const Cliente = require('../models/cliente');

let clientes = [];

function validarNomeCompleto(nome) {
    if (!nome || nome.trim() === '') {
        return { valido: false, mensagem: 'Nome não pode estar vazio' };
    }
    
    const nomeLimpo = nome.trim();
    
    const partes = nomeLimpo.split(' ');
    
  
    if (partes.length < 2) {
        return { valido: false, mensagem: 'Nome deve conter pelo menos duas palavras' };
    }
    
    return { valido: true, valor: nomeLimpo };
}

function validarCPF(cpf) {
    if (!cpf) {
        return { valido: false, mensagem: 'CPF não pode estar vazio' };
    }
    
    const cpfNumerico = cpf.replace(/[^0-9]/g, '');
    
    if (cpfNumerico.length !== 11) {
        return { valido: false, mensagem: 'CPF deve ter exatamente 11 números' };
    }
    
    return { valido: true, valor: cpfNumerico };
}

function validarEmail(email) {
    if (!email || email.trim() === '') {
        return { valido: false, mensagem: 'Email não pode estar vazio' };
    }
    
    const emailLimpo = email.trim();
    

    const emailMinusculo = emailLimpo.toLowerCase();
    

    if (!emailMinusculo.includes('@')) {
        return { valido: false, mensagem: 'Email deve conter @' };
    }
    
  
    if (!emailMinusculo.includes('.')) {
        return { valido: false, mensagem: 'Email deve conter .' };
    }
    
    return { valido: true, valor: emailMinusculo };
}

function validarCNH(cnh) {
    if (!cnh || cnh.trim() === '') {
        return { valido: false, mensagem: 'CNH não pode estar vazia' };
    }
    
    const cnhLimpa = cnh.trim();
    

    const caracteres = cnhLimpa.split('');
    const primeiroCaractere = caracteres[0];
    
    if (isNaN(primeiroCaractere) || primeiroCaractere === ' ') {
        return { valido: false, mensagem: 'CNH deve começar com número' };
    }
    
    return { valido: true, valor: cnhLimpa };
}

function emailExiste(email) {
    return clientes.some(cliente => cliente.email === email);
}

function cpfExiste(cpf) {
    return clientes.some(cliente => cliente.cpf === cpf);
}

const clientesController = {
    listarTodos: (req, res) => {
        res.json({
            sucesso: true,
            dados: clientes,
            total: clientes.length
        });
    },

    buscarPorEmail: (req, res) => {
        const { email } = req.params;
        const emailLower = email.toLowerCase();
        
        const cliente = clientes.find(c => c.email === emailLower);
        
        if (!cliente) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Cliente não encontrado'
            });
        }
        
        res.json({
            sucesso: true,
            dados: cliente
        });
    },

    buscarPorCPF: (req, res) => {
        const { cpf } = req.params;
        const cpfNumerico = cpf.replace(/[^0-9]/g, '');
        
        const cliente = clientes.find(c => c.cpf === cpfNumerico);
        
        if (!cliente) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Cliente não encontrado'
            });
        }
        
        res.json({
            sucesso: true,
            dados: cliente
        });
    },

    adicionar: (req, res) => {
        const { nome, cpf, email, cnh } = req.body;
        

        const nomeValidado = validarNomeCompleto(nome);
        if (!nomeValidado.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: nomeValidado.mensagem,
                campo: 'nome'
            });
        }
        
    
        const cpfValidado = validarCPF(cpf);
        if (!cpfValidado.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: cpfValidado.mensagem,
                campo: 'cpf'
            });
        }
        
   
        if (cpfExiste(cpfValidado.valor)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'CPF já cadastrado',
                campo: 'cpf'
            });
        }
        

        const emailValidado = validarEmail(email);
        if (!emailValidado.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: emailValidado.mensagem,
                campo: 'email'
            });
        }
        
        if (emailExiste(emailValidado.valor)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Email já cadastrado',
                campo: 'email'
            });
        }
        
         const cnhValidada = validarCNH(cnh);
        if (!cnhValidada.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: cnhValidada.mensagem,
                campo: 'cnh'
            });
        }
        
        const novoCliente = new Cliente(
            nomeValidado.valor,
            cpfValidado.valor,
            emailValidado.valor,
            cnhValidada.valor
        );
        
        clientes.push(novoCliente);
        
        res.status(201).json({
            sucesso: true,
            mensagem: 'Cliente adicionado com sucesso',
            dados: novoCliente
        });
    },

    atualizar: (req, res) => {
        const { email } = req.params;
        const { nome, cnh } = req.body;
        const emailLower = email.toLowerCase();
        
        const clienteIndex = clientes.findIndex(c => c.email === emailLower);
        
        if (clienteIndex === -1) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Cliente não encontrado'
            });
        }
        
        if (nome) {
            const nomeValidado = validarNomeCompleto(nome);
            if (!nomeValidado.valido) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: nomeValidado.mensagem,
                    campo: 'nome'
                });
            }
            clientes[clienteIndex].nome = nomeValidado.valor;
        }
        
        if (cnh) {
            const cnhValidada = validarCNH(cnh);
            if (!cnhValidada.valido) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: cnhValidada.mensagem,
                    campo: 'cnh'
                });
            }
            clientes[clienteIndex].cnh = cnhValidada.valor;
        }
        
        res.json({
            sucesso: true,
            mensagem: 'Cliente atualizado com sucesso',
            dados: clientes[clienteIndex]
        });
    },

    remover: (req, res) => {
        const { email } = req.params;
        const emailLower = email.toLowerCase();
        
        const clienteIndex = clientes.findIndex(c => c.email === emailLower);
        
        if (clienteIndex === -1) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Cliente não encontrado'
            });
        }
        
        clientes.splice(clienteIndex, 1);
        
        res.json({
            sucesso: true,
            mensagem: 'Cliente removido com sucesso'
        });
    }
};

module.exports = clientesController;