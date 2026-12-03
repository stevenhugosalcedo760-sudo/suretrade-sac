document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.querySelector(".gal");

    if (!galeria) {
        console.error("No se encontró la galería");
        return;
    }

    // Obtener las tarjetas que genera el HTML original
    const tarjetas = Array.from(
        galeria.querySelectorAll("figure")
    );

    if (tarjetas.length === 0) {
        console.error("No se encontraron imágenes");
        return;
    }

    // Crear la cinta horizontal
    const cinta = document.createElement("div");
    cinta.className = "gal-track";

    // Crear dos grupos idénticos
    for (let i = 0; i < 2; i++) {
        const grupo = document.createElement("div");
        grupo.className = "gal-group";

        tarjetas.forEach(tarjeta => {
            const copia = tarjeta.cloneNode(true);

            // Evitar que los lectores de pantalla
            // repitan las imágenes duplicadas
            if (i === 1) {
                copia.setAttribute("aria-hidden", "true");
            }

            grupo.appendChild(copia);
        });

        cinta.appendChild(grupo);
    }

    // Reemplazar las tarjetas por la cinta infinita
    galeria.replaceChildren(cinta);

    console.log("Galería infinita activada");
});
