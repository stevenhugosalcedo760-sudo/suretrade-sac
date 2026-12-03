document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.querySelector(".gal");

    if (!galeria || galeria.querySelector(".gal-track")) {
        return;
    }

    // Crear la cinta horizontal
    const track = document.createElement("div");
    track.className = "gal-track";

    // Crear el grupo original
    const grupo = document.createElement("div");
    grupo.className = "gal-group";

    // Mover las tarjetas originales
    while (galeria.firstElementChild) {
        grupo.appendChild(galeria.firstElementChild);
    }

    // Duplicar las tarjetas
    const copia = grupo.cloneNode(true);

    copia.setAttribute("aria-hidden", "true");

    // Insertar los grupos en la cinta
    track.appendChild(grupo);
    track.appendChild(copia);

    galeria.appendChild(track);
});
