/* =================================
   LC MARKET - FUNCIONES PRINCIPALES
   ================================= */

// PRODUCTOS DE LA TIENDA
const productosLC = {
    "maceta-oro": {
        nombre: "Maceta de oro",
        precio: 8,
        stock: 3
    },
    "maceta-diamante": {
        nombre: "Maceta de diamante",
        precio: 10,
        stock: 1
    },
    "ak47": {
        nombre: "AK-47",
        precio: 2,
        stock: 1
    },
        "rpg": {
        nombre: "RPG",
        precio: 3,
        stock: 1
    },

    "cuenta-especial-001": {
        nombre: "Cuenta Especial #001 - Pesca 72",
        precio: 7,
        stock: 1,
        categoria: "Especiales",
        nivelPesca: 72,
        nivelTotal: 58
    }
};

// OBTENER CARRITO
function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem("lc-carrito")) || {};
    } catch {
        return {};
    }
}

// GUARDAR CARRITO
function guardarCarrito(carrito) {
    localStorage.setItem("lc-carrito", JSON.stringify(carrito));
}

// AGREGAR PRODUCTO
function agregarAlCarrito(id) {
    const producto = productosLC[id];

    if (!producto) return;

    const carrito = obtenerCarrito();
    const cantidadActual = Number(carrito[id]) || 0;

    if (cantidadActual >= producto.stock) {
        alert("No hay más stock disponible.");
        return;
    }

    carrito[id] = cantidadActual + 1;

    guardarCarrito(carrito);
    actualizarContador();

    alert(producto.nombre + " agregado al carrito.");
}

// ACTUALIZAR CONTADOR
function actualizarContador() {
    const carrito = obtenerCarrito();

    const total = Object.values(carrito).reduce(
        (suma, cantidad) => suma + Number(cantidad || 0), 0
    );

    document.querySelectorAll("#contador-carrito").forEach(elemento => {
        elemento.textContent = total;
    });
}

// MOSTRAR CARRITO
function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total-carrito");

    if (!lista || !totalElemento) return;

    const carrito = obtenerCarrito();

    let total = 0;
    let contenido = "";

    for (const id in carrito) {
        const producto = productosLC[id];
        const cantidad = Number(carrito[id]) || 0;

        if (!producto || cantidad <= 0) continue;

        const subtotal = producto.precio * cantidad;
        total += subtotal;

        contenido += `
            <article class="producto">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio.toFixed(2)} USD</p>
                <p>Subtotal: $${subtotal.toFixed(2)} USD</p>

                <div class="controles-cantidad">
                    <button type="button" onclick="cambiarCantidad('${id}', -1)">−</button>
                    <span>${cantidad}</span>
                    <button type="button" onclick="cambiarCantidad('${id}', 1)">+</button>
                </div>

                <button type="button" onclick="eliminarProducto('${id}')">
                    Eliminar
                </button>
            </article>
        `;
    }

    lista.innerHTML = contenido ||
        "<p>Tu carrito está vacío. ¡Agrega algunos productos!</p>";

    totalElemento.textContent = "Total: $" + total.toFixed(2) + " USD";

    actualizarContador();
}

// CAMBIAR CANTIDAD
function cambiarCantidad(id, cambio) {
    const carrito = obtenerCarrito();
    const producto = productosLC[id];

    if (!producto || !carrito[id]) return;

    const nuevaCantidad = Number(carrito[id]) + cambio;

    if (nuevaCantidad <= 0) {
        delete carrito[id];
    } else if (nuevaCantidad > producto.stock) {
        alert("No hay más stock disponible.");
        return;
    } else {
        carrito[id] = nuevaCantidad;
    }

    guardarCarrito(carrito);
    mostrarCarrito();
}

// ELIMINAR PRODUCTO
function eliminarProducto(id) {
    const carrito = obtenerCarrito();

    delete carrito[id];

    guardarCarrito(carrito);
    mostrarCarrito();
}

// VACIAR CARRITO
function vaciarCarrito() {
    if (!confirm("¿Quieres vaciar todo el carrito?")) return;

    localStorage.removeItem("lc-carrito");
    mostrarCarrito();
}

// MOSTRAR RESUMEN DE COMPRA
function mostrarResumenCompra() {
    const contenedor = document.getElementById("resumen-productos");
    const totalElemento = document.getElementById("total-producto");

    if (!contenedor || !totalElemento) return;

    const carrito = obtenerCarrito();

    let total = 0;
    let contenido = "";

    for (const id in carrito) {
        const producto = productosLC[id];
        const cantidad = Number(carrito[id]) || 0;

        if (!producto || cantidad <= 0) continue;

        const subtotal = producto.precio * cantidad;
        total += subtotal;

        contenido += `
            <article class="producto">
                <h3>${producto.nombre}</h3>
                <p>Precio unitario: $${producto.precio.toFixed(2)} USD</p>
                <p>Cantidad: ${cantidad}</p>
                <p>Subtotal: $${subtotal.toFixed(2)} USD</p>
            </article>
        `;
    }

    if (contenido === "") {
        contenedor.innerHTML =
            "<p>Tu carrito está vacío. Agrega productos antes de continuar.</p>";
    } else {
        contenedor.innerHTML = contenido;
    }

    totalElemento.textContent =
        "Total: $" + total.toFixed(2) + " USD";
}

// FINALIZAR COMPRA

async function finalizarCompra() {
    const carrito = obtenerCarrito();

    if (Object.keys(carrito).length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    if (!window.lcAuth) {
        window.location.href = "login.html?redirect=pago.html";
        return;
    }

    const usuario = await new Promise((resolve, reject) => {
        const cancelar = window.lcAuth.onAuthStateChanged(
            usuario => {
                cancelar();
                resolve(usuario);
            },
            error => reject(error)
        );
    });

    if (!usuario) {
        window.location.href = "login.html?redirect=pago.html";
        return;
    }

    window.location.href = "pago.html";
}


// SELECCIONAR MÉTODO DE PAGO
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

// CONTINUAR PAGO - DEMOSTRACIÓN
function continuarPago() {
    alert("Esta función está en modo de prueba. No se realizará ningún cobro.");
}

// ACTUALIZAR MONEDA
function actualizarMoneda() {
    const moneda = document.getElementById("moneda");

    if (!moneda) return;

    const mensaje = document.getElementById("metodo-elegido");

    if (mensaje) {
        mensaje.textContent = moneda.value === "CLP"
            ? "Moneda seleccionada: Pesos chilenos (CLP)."
            : "Moneda seleccionada: Dólares estadounidenses (USD).";
    }
}

// BOTÓN VOLVER ARRIBA
document.addEventListener("DOMContentLoaded", () => {

    console.log("LC MARKET iniciado correctamente.");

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

    actualizarContador();
    mostrarCarrito();
    mostrarResumenCompra();

    const botonVaciar = document.getElementById("vaciar-carrito");
    const botonFinalizar = document.getElementById("finalizar-compra");

    if (botonVaciar) {
        botonVaciar.addEventListener("click", vaciarCarrito);
    }

    if (botonFinalizar) {
        botonFinalizar.addEventListener("click", finalizarCompra);
    }
});

/* =================================
   LC MARKET - INVENTARIO FIRESTORE
   ================================= */

async function cargarInventarioFirebase() {
    if (!window.lcDB) {
        console.error("Firebase no está conectado.");
        return;
    }

    try {
        const resultado = await window.lcDB
            .collection("productos")
            .get();

        resultado.forEach((documento) => {
            const productoFirebase = documento.data();

            if (productosLC[documento.id]) {
                productosLC[documento.id].stock =
                    productoFirebase.stock;
            }
        });

        console.log("Inventario cargado desde Firebase.");
    } catch (error) {
        console.error("Error al cargar inventario:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    cargarInventarioFirebase();
});
