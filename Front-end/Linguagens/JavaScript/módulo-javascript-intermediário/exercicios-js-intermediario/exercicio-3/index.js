// function mudarDeCor() {
//     let quadrado = document.querySelector('.quadrado');
//     let corPreto = document.querySelector('.preto');
//     let corAzul = document.querySelector('.azul');

//     if (quadrado === corPreto) {
//         quadrado.classList.remove('preto')
//         quadrado.classList.add('azul')
//     } else if(quadrado === corAzul) {
//         quadrado.classList.remove('azul')
//         quadrado.classList.add('preto')
//     }
// }

function mudarDeCor() {
    const quadrado = document.querySelector(".quadrado");
    const classeAzulExiste = quadrado.classList.contains('azul');

    if (classeAzulExiste) {
        quadrado.classList.remove("azul");
    } else {
        quadrado.classList.add("azul");
    }
}