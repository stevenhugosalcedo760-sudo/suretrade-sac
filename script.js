document.addEventListener("DOMContentLoaded", () => {
    const galeria = document.querySelector(".gal");

    if (!galeria) {
        console.error("No se encontró la galería .gal");
        return;
    }

    // Evitar crear la cinta más de una vez
    if (galeria.querySelector(".gal-track")) return;

    const tarjetas = Array.from(galeria.children).filter(
        elemento => elemento.tagName === "FIGURE"
    );

    if (tarjetas.length === 0) {
        console.error("No se encontraron tarjetas en la galería");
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

            if (i === 1) {
                copia.setAttribute("aria-hidden", "true");
            }

            grupo.appendChild(copia);
        });

        cinta.appendChild(grupo);
    }

    // Reemplazar el contenido de la galería
    galeria.replaceChildren(cinta);

    console.log("Galería infinita creada correctamente");
});
