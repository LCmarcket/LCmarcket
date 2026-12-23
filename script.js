
/* =================================
   LC MARKET - FUNCIONES PRINCIPALES
   ================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("LC Market iniciado correctamente.");

    // Actualizar año del pie de página
    const piePagina = document.querySelector("footer");

    if (piePagina) {
        const derechos = piePagina.querySelectorAll("p");

        if (derechos.length > 1) {
            derechos[1].textContent =
                `© ${new Date().getFullYear()} LC Market. Todos los derechos reservados.`;
        }
    }

    // Botón para volver al inicio
    const botonInicio = document.createElement("button");

    botonInicio.textContent = "↑";
    botonInicio.setAttribute("aria-label", "Volver al inicio");

    Object.assign(botonInicio.style, {
        position: "fixed",
        bottom: "25px",
        right: "20px",
        width: "48px",
        height: "48px",
        border: "none",
        borderRadius: "12px",
        background: "#8054e9",
        color: "#ffffff",
        fontSize: "25px",
        cursor: "pointer",
        display: "none",
        zIndex: "1000"
    });

    document.body.appendChild(botonInicio);

    window.addEventListener("scroll", () => {
        botonInicio.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    botonInicio.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});

// Seleccionar método de pago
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

    mensaje.textContent = metodo === "paypal"
        ? "Has seleccionado PayPal."
        : "Has seleccionado Webpay.";
}

// Continuar (modo de prueba)
function continuarPago() {
    alert("Esta función está en modo de prueba. No se realizará ningún cobro.");
}
/* =================================
   LC MARKET - SELECTOR DE MONEDA
   ================================= */

function actualizarMoneda() {

    const moneda = document.getElementById("moneda");

    if (!moneda) return;

    const seleccion = moneda.value;

    const mensaje = document.getElementById("metodo-elegido");

    if (mensaje) {
        mensaje.textContent = seleccion === "CLP"
            ? "Moneda seleccionada: Pesos chilenos (CLP)."
            : "Moneda seleccionada: Dólares estadounidenses (USD).";
    }
}
