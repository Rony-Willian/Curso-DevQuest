let ferverAgua = (chaleiraEstaNoFogo, fogaoEstaLigado) => {
    return new Promise((resolve, reject) => {
        if(chaleiraEstaNoFogo && fogaoEstaLigado){
            console.log('Passo 1 finalizado: Água foi fervida')
            resolve()
        }else{
            console.log('É necessário ligar o fogão e colocar a chaleira no fogão para ferver a água')
            reject()
        }
    })
}

let passarOCafe = (aguafervida) => {
    return new Promise((resolve, reject) => {
        console.log('Passo 2 finalizado: Café foi passado')
        resolve(true)
    })
}

let tomarCafe = (cafePassado) => {
    return new Promise((resolve, reject) => {
        console.log('Passo 3 finalizado: Terminei de tomar o café')
        resolve(true)
    })
}

let lavarXicara = (cafeTomado) => {
    return new Promise((resolve, reject) => {
        console.log('Passo 4 finalizado: Terminei de lavar a xícara')
        resolve(true)
    })
}


let chaleiraEstaNoFogo = true
let fogaoEstaLigado = true

// ferverAgua(chaleiraEstaNoFogo, fogaoEstaLigado)
//     .then(() => {
//         return ferverAgua() 
//     })
//     .then(() => {
//         return passarOCafe()
//     })
//     .then(() => {
//         return tomarCafe()
//     })
//     .then(() => {
//         return lavarXicara()
//     })
//     .then(() => {
//         console.log('Finalizado ritual do café, bora trabalhar')
//     });

async function iniciarProcessoDeFazerCafe() {
    const aguaFervida = await ferverAgua(chaleiraEstaNoFogo, fogaoEstaLigado)
    const cafePassado = await passarOCafe(aguaFervida)
    const cafeTomado = await tomarCafe(cafePassado)
    const xicaraLavada = await lavarXicara(cafeTomado)
    if(xicaraLavada) console.log('Finalizado o ritual de tomar o café, bora trabalhar')
}

iniciarProcessoDeFazerCafe()