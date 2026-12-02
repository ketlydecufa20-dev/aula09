let carro = {
    nome: "corsa",
    modelo: "Vauxhall",
    ano: 1982,
    apresentacao:function() {
        return `Dados do carro\nNome: ${this.nome} \nModelo: ${this.modelo} \nAno: ${this.ano}`
    }

}

console.log(carro1.apresentacao());