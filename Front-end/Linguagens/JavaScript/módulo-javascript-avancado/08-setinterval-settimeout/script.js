// setTimeout(() => {
//     alert('O aviso aparece depois do tempo determinado')
// }, 3000);

// setInterval(() => {
//     console.log('Executando a cada 2 segundos')
// }, 2000)


const idDoInterval = setInterval(() => {
    console.log('Executando a cada 2 segundos')
}, 2000);

console.log(idDoInterval)
clearInterval(idDoInterval)

// clearTimeout(idDoTimeout)