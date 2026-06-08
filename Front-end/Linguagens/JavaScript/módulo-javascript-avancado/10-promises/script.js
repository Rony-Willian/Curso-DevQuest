/*
    Pendente
    Realizada / Resolve
    Recusada / Reject
    Estabelecida
*/

// new Promise((resolve, reject) => {
    
// })

let ferverAgua = (chaleiraEstaNoFogo, fogaoEstaLigado) => {
    return new Promise((resolve, reject) => {
        if(chaleiraEstaNoFogo && fogaoEstaLigado){
            console.log('Começando o processo de ferver a água')
            resolve()
        }else{
            console.log('É necessário ligar o fogão e colocar a chaleira no fogão para ferver a água')
            reject()
        }
    })
}


let chaleiraEstaNoFogo = true
let fogaoEstaLigado = false
ferverAgua(chaleiraEstaNoFogo, fogaoEstaLigado)
console.log('Fazendo café')