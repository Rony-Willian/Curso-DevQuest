const setores = document.querySelectorAll(".item")

setores.forEach (function (item)  {
    item.addEventListener("click", function revelarTexto() {
        const itemAtivoAtual = document.querySelector(".ativo");

        if (itemAtivoAtual) {
            itemAtivoAtual.classList.remove("ativo");
        }

        item.classList.add("ativo")
    })
});