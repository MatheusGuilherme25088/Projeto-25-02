const Carro = require('../models/carro');


let carros = [];


function validarPlaca(placa) {
   
    if (!placa || placa.trim() === '') {
        return { valido: false, mensagem: 'Placa não pode ser vazia' };
    }
    const placaTrimmed = placa.trim();
    
    if (placaTrimmed.length !== 7) {
        return { valido: false, mensagem: 'Placa deve ter exatamente 7 caracteres' };
    }
    
    if (placaTrimmed.includes(' ')) {
        return { valido: false, mensagem: 'Placa não pode conter espaços' };
    }
    
    const placaFormatada = placaTrimmed.toUpperCase();
    
    return { valido: true, valor: placaFormatada };
}

function validarMarcaModelo(marcaModelo) {
   
    if (!marcaModelo || marcaModelo.trim() === '') {
        return { valido: false, mensagem: 'Marca/modelo não pode estar vazio' };
    }
    
    const textoLimpo = marcaModelo.trim();
    
    const partes = textoLimpo.split(' ');
    
    if (partes.length < 2) {
        return { valido: false, mensagem: 'Informe marca e modelo separados por espaço' };
    }

    const marca = partes[0].toLowerCase();     
    const modelo = partes.slice(1).join(' ').toLowerCase(); 
    
    return { 
        valido: true, 
        marca: marca,
        modelo: modelo 
    };
}

function validarAno(ano) {
    const anoStr = ano.toString();
    
    if (anoStr.length !== 4) {
        return { valido: false, mensagem: 'Ano deve ter exatamente 4 caracteres' };
    }
    
    const digitos = anoStr.split('');
    
    for (let digito of digitos) {
        if (isNaN(digito) || digito === ' ') {
            return { valido: false, mensagem: 'Ano deve conter apenas números' };
        }
    }
    
    return { valido: true, valor: anoStr };
}

function placaExiste(placa) {
    return carros.some(carro => carro.placa === placa);
}

const carrosController = {
    listarTodos: (req, res) => {
        res.json({
            sucesso: true,
            dados: carros,
            total: carros.length
        });
    },

    buscarPorPlaca: (req, res) => {
        const { placa } = req.params;
        const placaUpper = placa.toUpperCase();
        
        const carro = carros.find(c => c.placa === placaUpper);
        
        if (!carro) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Carro não encontrado'
            });
        }
        
        res.json({
            sucesso: true,
            dados: carro
        });
    },

    adicionar: (req, res) => {
        const { placa, marcaModelo, ano } = req.body;
        
        const placaValidada = validarPlaca(placa);
        if (!placaValidada.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: placaValidada.mensagem,
                campo: 'placa'
            });
        }
        
        if (placaExiste(placaValidada.valor)) {
            return res.status(400).json({
                sucesso: false,
                mensagem: 'Placa já cadastrada',
                campo: 'placa'
            });
        }
        
        const marcaModeloValidada = validarMarcaModelo(marcaModelo);
        if (!marcaModeloValidada.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: marcaModeloValidada.mensagem,
                campo: 'marcaModelo'
            });
        }
        
        const anoValidado = validarAno(ano);
        if (!anoValidado.valido) {
            return res.status(400).json({
                sucesso: false,
                mensagem: anoValidado.mensagem,
                campo: 'ano'
            });
        }
        
        const novoCarro = new Carro(
            placaValidada.valor,
            marcaModeloValidada.marca,
            marcaModeloValidada.modelo,
            anoValidado.valor
        );
        
        carros.push(novoCarro);
        
        res.status(201).json({
            sucesso: true,
            mensagem: 'Carro adicionado com sucesso',
            dados: novoCarro
        });
    },

    atualizar: (req, res) => {
        const { placa } = req.params;
        const { marcaModelo, ano, disponivel } = req.body;
        const placaUpper = placa.toUpperCase();
        
        const carroIndex = carros.findIndex(c => c.placa === placaUpper);
        
        if (carroIndex === -1) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Carro não encontrado'
            });
        }
        
        if (marcaModelo) {
            const marcaModeloValidada = validarMarcaModelo(marcaModelo);
            if (!marcaModeloValidada.valido) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: marcaModeloValidada.mensagem,
                    campo: 'marcaModelo'
                });
            }
            carros[carroIndex].marca = marcaModeloValidada.marca;
            carros[carroIndex].modelo = marcaModeloValidada.modelo;
        }
        
        if (ano) {
            const anoValidado = validarAno(ano);
            if (!anoValidado.valido) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: anoValidado.mensagem,
                    campo: 'ano'
                });
            }
            carros[carroIndex].ano = anoValidado.valor;
        }
        
        if (disponivel !== undefined) {
            carros[carroIndex].disponivel = disponivel;
        }
        
        res.json({
            sucesso: true,
            mensagem: 'Carro atualizado com sucesso',
            dados: carros[carroIndex]
        });
    },

    remover: (req, res) => {
        const { placa } = req.params;
        const placaUpper = placa.toUpperCase();
        
        const carroIndex = carros.findIndex(c => c.placa === placaUpper);
        
        if (carroIndex === -1) {
            return res.status(404).json({
                sucesso: false,
                mensagem: 'Carro não encontrado'
            });
        }
        
        carros.splice(carroIndex, 1);
        
        res.json({
            sucesso: true,
            mensagem: 'Carro removido com sucesso'
        });
    },

    listarDisponiveis: (req, res) => {
        const disponiveis = carros.filter(c => c.disponivel === true);
        
        res.json({
            sucesso: true,
            dados: disponiveis,
            total: disponiveis.length
        });
    }
};

module.exports = carrosController;