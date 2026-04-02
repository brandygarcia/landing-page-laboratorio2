// Esperamos a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Seleccionamos los elementos clave
    const formulario = document.getElementById("form-suscripcion");
    const botonSubmit = document.getElementById("btn-submit");
    const mensajeExito = document.getElementById("mensaje-exito");

    // 2. Escuchamos el evento 'submit' del formulario
    formulario.addEventListener("submit", (evento) => {
        
        // Evitamos que la página se recargue por defecto
        evento.preventDefault();

        // Extraemos los datos (listos para enviarlos a una base de datos o API)
        const datosFormulario = new FormData(formulario);
        const nombre = datosFormulario.get("nombre");
        // Puedes ver los datos capturados en la consola
        console.log(`Enviando suscripción para: ${nombre}`);

        // 3. Cambiamos el estado de la UI (Feedback de carga)
        botonSubmit.textContent = "Enviando...";
        botonSubmit.classList.add("boton-cargando");
        botonSubmit.disabled = true;

        // 4. Simulamos una petición a un servidor con setTimeout (2 segundos)
        setTimeout(() => {
            // Restauramos el botón a su estado original
            botonSubmit.textContent = "Enviar";
            botonSubmit.classList.remove("boton-cargando");
            botonSubmit.disabled = false;

            // Limpiamos los campos del formulario
            formulario.reset();

            // Mostramos el mensaje de éxito
            mensajeExito.classList.remove("oculto");
            // Un pequeño retraso para que la transición de opacidad funcione
            setTimeout(() => mensajeExito.classList.add("mostrar"), 10);

            // Ocultamos el mensaje automáticamente después de 4 segundos
            setTimeout(() => {
                mensajeExito.classList.remove("mostrar");
                setTimeout(() => mensajeExito.classList.add("oculto"), 500); // Espera a que termine la transición
            }, 4000);

        }, 2000); // Simula 2000 milisegundos (2 segundos) de espera del servidor
    });
});