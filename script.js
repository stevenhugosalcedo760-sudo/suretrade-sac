document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.querySelector(".gal");

    if (!galeria) return;

    // Evitar duplicar la galería si el script se ejecuta otra vez
    if (galeria.querySelector(".gal-track")) return;

    // Crear la cinta que contiene las imágenes
    const track = document.createElement("div");
    track.className = "gal-track";

    // Crear el primer grupo con las tarjetas originales
    const grupo = document.createElement("div");
    grupo.className = "gal-group";

    // Mover las tarjetas originales al grupo
    while (galeria.firstElementChild) {
        grupo.appendChild(galeria.firstElementChild);
    }

    // Crear una copia idéntica de las tarjetas
    const copia = grupo.cloneNode(true);
    copia.classList.add("gal-group-clone");
    copia.setAttribute("aria-hidden", "true");

    // Colocar los dos grupos dentro de la cinta
    track.appendChild(grupo);
    track.appendChild(copia);

    // Insertar la cinta en la galería
    galeria.appendChild(track);
});
