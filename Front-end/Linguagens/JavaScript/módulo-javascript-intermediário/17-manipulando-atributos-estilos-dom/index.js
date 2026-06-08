function alterarCorDeFundoPrimeiroPost() {
    let posts = document.getElementsByClassName('post');

    console.log(posts)

    let primeiroPost = posts[0];

    console.log('primeiroPost', primeiroPost)
    
    primeiroPost.style.backgroundColor = 'red'
}


function aumentarFonteSegundoPost() {
    let textoPost = document.getElementsByClassName('texto-post');

    let segundoTexto = textoPost[1];

    segundoTexto.style.fontSize = '24px';
}


function marcarRadio(genero) {
    let radioMasculino = document.getElementById('genero-masculino');

    let radioFeminino = document.getElementById('genero-feminino')

    if (genero === 'M') {
        radioMasculino.checked = true;
    } else if (genero === 'F') {
        radioFeminino.checked = true;
    }
}