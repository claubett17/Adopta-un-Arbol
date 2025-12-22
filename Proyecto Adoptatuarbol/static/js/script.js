document.addEventListener("DOMContentLoaded", () => {

    // --------- Selector de árboles ---------
    const selector = document.querySelector(".selector-arboles");
    const opciones = document.getElementById("opcionesSelector");
    const textoSelector = selector.querySelector("span");
    const textoMostrando = document.querySelector(".texto-mostrando");

    selector.addEventListener("click", (e) => {
        e.stopPropagation();
        opciones.style.display = opciones.style.display === "block" ? "none" : "block";
    });

    opciones.querySelectorAll("div").forEach(op => {
        op.addEventListener("click", (e) => {
            e.stopPropagation();
            const categoria = op.dataset.cat;
            textoSelector.textContent = categoria;
            textoMostrando.textContent = "Mostrando: " + categoria;
            opciones.style.display = "none";
        });
    });

    document.addEventListener("click", () => {
        opciones.style.display = "none";
    });

    // --------- Botones de adoptar ---------
    document.querySelectorAll(".btn-adoptar-tarjeta").forEach(boton => {
        boton.addEventListener("click", () => {
            boton.textContent = "Adoptado";
            boton.classList.add("btn-adoptado");
            boton.disabled = true;
        });
    });

    // --------- Modal de Donación ---------
    const botonDonar = document.querySelector("#boton-donar");
    const modal = document.getElementById("modal-donar");
    const btnOk = document.getElementById("btn-modal-ok");

    botonDonar.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    btnOk.addEventListener("click", () => {
        modal.style.display = "none";
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

});