// criando classes 

class Pessoa {
    constructor(nomePessoa, idadePessoa, profissaoPessoa) {
        this.nome = nomePessoa
        this.idade = idadePessoa
        this.profissao = profissaoPessoa
    
    } 
    quemSouEu() {
        return `oi, eu sou a ${this.nome}, tenho ${this.idade} anos e trabalho como ${this.profissao}` 

    }
    atualizarProfissao(novaProfissao) {

        if (novaProfissao == "") {
            console.log("Por favor informe uma profissão valida!")
            return false;
        }

        this.profissaoPessoa = novaProfissao
    }

    atualizarEndereco(lougradouro, nCasa) {
        if (lougradouro != " && >=0") {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revise!");

        }
    }
     
    novoEndereco (lougradouro, nCasa){
         if (lougradouro != " && >=0") {
            this.lougradouro = lougradouro
            this.nCasa = nCasa
        } else {
            console.log("Endereço não cadastrado, por favor revise!");

     }
     
    }

} 

let pessoa1 = new Pessoa("Ketly", 23, "ASB")
let pessoa2 = new Pessoa("Guto", 40, "Programador")

console.log(pessoa1.nome);
console.log(pessoa1.quemSouEu());

pessoa1.profissao = "programador"
console.log(pessoa1.quemSouEu());



pessoa1.atualizarEndereco("Rua Padre Manoel, 10")
console.log(pessoa2.quemSouEu());
pessoa2.atualizarEndereco("Rua Angelino", -5)
























//variavel-define o que guarda
//class - define o que vai criar
//objeto - define

// escrita
// canelCase -variavel , função e objeto
// snake_case -  variavel
// PascalCase - class
// kebab-case - arquivos, pastas

//variavel - não pode ter número no começo