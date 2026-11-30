document.addEventListener("DOMContentLoaded", () => {
  // 1. Botones para copiar comandos al portapapeles
  const botonesCopiar = document.querySelectorAll(".copy-btn");

  botonesCopiar.forEach((boton) => {
    boton.addEventListener("click", async () => {
      const comando = boton.getAttribute("data-cmd");
      if (!comando) return;

      try {
        await navigator.clipboard.writeText(comando);
        const textoOriginal = boton.textContent;
        boton.textContent = "¡Copiado!";
        boton.classList.add("copied");

        setTimeout(() => {
          boton.textContent = textoOriginal;
          boton.classList.remove("copied");
        }, 1500);
      } catch (err) {
        console.error("No se pudo copiar el comando:", err);
      }
    });
  });

  // 2. Buscador en tiempo real y filtro por fase (solo en index.html)
  const buscador = document.getElementById("buscador");
  const botonesFiltro = document.querySelectorAll(".filter-btn");
  const tarjetas = document.querySelectorAll("#contenedor-tarjetas .card");
  const mensajeVacio = document.getElementById("mensaje-vacio");

  if (!buscador || tarjetas.length === 0) return;

  let faseActiva = "todas";

  function aplicarFiltros() {
    const texto = buscador.value.trim().toLowerCase();
    let tarjetasVisibles = 0;

    tarjetas.forEach((tarjeta) => {
      const categoria = tarjeta.getAttribute("data-categoria");
      const coincideFase = faseActiva === "todas" || categoria === faseActiva;

      if (!coincideFase) {
        tarjeta.hidden = true;
        return;
      }

      const items = tarjeta.querySelectorAll(".command-list li");
      let itemsVisibles = 0;

      items.forEach((item) => {
        const contenido = item.textContent.toLowerCase();
        const coincideTexto = texto === "" || contenido.includes(texto);
        item.hidden = !coincideTexto;
        if (coincideTexto) itemsVisibles++;
      });

      tarjeta.hidden = itemsVisibles === 0;
      if (itemsVisibles > 0) tarjetasVisibles++;
    });

    if (mensajeVacio) {
      mensajeVacio.hidden = tarjetasVisibles > 0;
    }
  }

  buscador.addEventListener("input", aplicarFiltros);

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("active"));
      boton.classList.add("active");
      faseActiva = boton.getAttribute("data-fase") || "todas";
      aplicarFiltros();
    });
  });
});
