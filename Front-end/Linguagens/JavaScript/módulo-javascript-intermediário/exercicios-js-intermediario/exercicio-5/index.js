const slides = document.querySelectorAll(".slide");
const setaVoltar = document.getElementById("seta-voltar")
const setaAvancar = document.getElementById("seta-avancar")

let slideAtual = 0;

setaAvancar.addEventListener("click", function () {
    if (slideAtual === slides.length - 1) {
        return;
    }
    
    esconderImagemAberta();

    slideAtual++;

    mostrarSlide();
});

function esconderImagemAberta() {
    const slideAberto = document.querySelector(".aberto")
    slideAberto.classList.remove("aberto")
}

function mostrarSlide() {
    slides[slideAtual].classList.add("aberto")
}

setaVoltar.addEventListener("click", function () {
    if (slideAtual === 0) {
        return;
    }
    
    esconderImagemAberta();

    slideAtual--;
    
    slides[slideAtual].classList.add("aberto")
});

console.log(slides)