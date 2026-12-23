
/* =================================
   LC MARKET - FUNCIONES PRINCIPALES
   ================================= */

// Esperar a que cargue la página
document.addEventListener("DOMContentLoaded", () => {

    console.log("LC Market iniciado correctamente.");

    // Actualizar el año automáticamente
    const piePagina = document.querySelector("footer");

    if (piePagina) {
        const derechos = piePagina.querySelectorAll("p");

        if (derechos.length > 1) {
            derechos[1].textContent =
                `© ${new Date().getFullYear()} LC Market. Todos los derechos reservados.`;
        }
    }

    // Crear botón para volver al inicio
    const botonInicio = document.createElement("button");

    botonInicio.textContent = "↑";
    botonInicio.setAttribute("aria-label", "Volver al inicio");

    botonInicio.style.position = "fixed";
    botonInicio.style.bottom = "25px";
    botonInicio.style.right = "20px";
    botonInicio.style.width = "48px";
    botonInicio.style.height = "48px";
    botonInicio.style.border = "none";
    botonInicio.style.borderRadius = "12px";
    botonInicio.style.background = "#8054e9";
    botonInicio.style.color = "#ffffff";
    botonInicio.style.fontSize = "25px";
    botonInicio.style.cursor = "pointer";
    botonInicio.style.display = "none";
    botonInicio.style.zIndex = "1000";

    document.body.appendChild(botonInicio);

    // Mostrar el botón al bajar por la página
    window.addEventListener("scroll", () => {
        botonInicio.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    // Volver al principio
    botonInicio.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
function seleccionarPago(metodo) {

    const mensaje = document.getElementById("metodo-elegido");
    const boton = document.getElementById("continuar-pago");

    const tarjetas = document.querySelectorAll(".metodo-pago");

    tarjetas.forEach(tarjeta => {
        tarjeta.classList.remove("seleccionado");
    });

    const elegida = document.querySelector(
        `.metodo-pago[onclick="seleccionarPago('${metodo}')"]`
    );

    if (!elegida || !boton || !mensaje) return;

    elegida.classList.add("seleccionado");

    boton.style.display = "block";

    if (metodo === "paypal") {
        mensaje.textContent = "Has seleccionado PayPal.";
    }

    if (metodo === "webpay") {
        mensaje.textContent = "Has seleccionado Webpay.";
    }
});

    const elegida = document.querySelector(
        `.metodo-pago[onclick="seleccionarPago('${metodo}')"]`
    );

    elegida.classList.add("seleccionado");
boton.style.display = "block";

    if (metodo === "paypal") {
        mensaje.textContent = "Has seleccionado PayPal.";
    }

    if (metodo === "webpay") {
        mensaje.textContent = "Has seleccionado Webpay.";
    }
}
function continuarPago() {
    alert("Método de pago seleccionado. Estamos en modo de prueba.");
}
