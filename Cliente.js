class Cliente {
    constructor(nome, cpf, email, cnh) {
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.cnh = cnh;
        this.dataCadastro = new Date().toISOString();
    }

    toJSON() {
        return {
            nome: this.nome,
            cpf: this.cpf,
            email: this.email,
            cnh: this.cnh,
            dataCadastro: this.dataCadastro
        };
    }
}

module.exports = Cliente;