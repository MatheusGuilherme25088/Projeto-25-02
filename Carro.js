class Carro {
    constructor(placa, marca, modelo, ano) {
        this.placa = placa;
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.disponivel = true;
        this.dataCadastro = new Date().toISOString();
    }


    toJSON() {
        return {
            placa: this.placa,
            marca: this.marca,
            modelo: this.modelo,
            ano: this.ano,
            disponivel: this.disponivel,
            dataCadastro: this.dataCadastro
        };
    }
}

module.exports = Carro;