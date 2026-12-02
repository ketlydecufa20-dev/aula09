// let nomePokemon1= "Pikachu"
// let nomePokemon2= "Squirtle"
// let nomePokemon3= "Gengar"
// let nomePokemon4= "Snorlax"
// let nomePokemon5= "Alakazan"
// let nomePokemon6= "Ponyta"

// let tipoPokemon1="Raio"
// let tipoPokemon2="Agua"
// let tipoPokemon3="Fantasma"
// let tipoPokemon4="Normal"
// let tipoPokemon5="Psiquico"
// let tipoPokemon6="Fogo"

//dentro dos objetos eu posso ter quantas variaveis e quantas funções eu precisar !! 
//function (){} - 
//objeto/object= conjunto de valores e função
let pokemon1= {
//chave: valor (como vou chamar essa propriedade)
nome:"Pikachu",
tipo:"Raio",
habilidade:"Shock do trovão",
ataque: 100,
defesa: 120, 
apresentacao: function (){
    // comando this -> ele é uma referencia a ele mesmo
    return `Dados Pokemon \nNome: ${this.nome} \nTipo: ${this.tipo} \nHabilidade: ${this.habilidade}`
}
}

console.log(pokemon1.apresentacao());


// console.log(pokemon1.nome);
// console.log(pokemon1.habilidade);
// console.log(pokemon1.ataque);
// console.log(pokemon1.defesa);

// pokemon1.defesa = 100 //atualizar qualquer informação (mudar o valor caso necessario)
// console.log(pokemon1.defesa);

