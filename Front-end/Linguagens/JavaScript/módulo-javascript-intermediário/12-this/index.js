// console.log(this)
// console.log(window === this)

// this.name = 'Rony'

// function saudar() {
//     console.log('this no contexto da função', this)
//     console.log('Olá ', this.name)
// }

// saudar()


let comida = {
    nome: 'Brócolis',
    temperatura: 0
}

comida.cozinhar = function(temperaturaDeCozimento) {
    this.temperatura = temperaturaDeCozimento;
}

comida.cozinhar(100)

console.log(comida)

