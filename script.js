/* =================================
   LC MARKET - FUNCIONES PRINCIPALES
   ================================= */

// PRODUCTOS DE LA TIENDA
const productosLC = {
    "maceta-oro": {
        nombre: "Maceta de oro",
        precio: 8,
        stock: 3,
        categoria: "Objetos"
    },

    "maceta-diamante": {
        nombre: "Maceta de diamante",
        precio: 10,
        stock: 1,
        categoria: "Objetos"
    },

    "ak47": {
        nombre: "AK-47",
        precio: 2,
        stock: 1,
        categoria: "Armas"
    },

    "rpg": {
        nombre: "RPG",
        precio: 3,
        stock: 1,
        categoria: "Armas"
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

// ESCAPAR TEXTO HTML
function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caracter]);
}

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

    if (!producto) {
        alert("Este producto no está disponible.");
        return;
    }

    const carrito = obtenerCarrito();
    const cantidadActual = Number(carrito[id]) || 0;

    if (producto.stock <= 0 || cantidadActual >= producto.stock) {
        alert("No hay más stock disponible.");
        return;
    }

    carrito[id] = cantidadActual + 1;

    guardarCarrito(carrito);
    actualizarContador();
    mostrarCarrito();
    mostrarResumenCompra();

    alert(producto.nombre + " agregado al carrito.");
}

// ACTUALIZAR CONTADOR
function actualizarContador() {
    const carrito = obtenerCarrito();

    const total = Object.values(carrito).reduce(
        (suma, cantidad) => suma + Number(cantidad || 0),
        0
    );

    document.querySelectorAll("#contador-carrito").forEach(elemento => {
        elemento.textContent = total;
    });
}

// ACTUALIZAR TARJETAS DE PRODUCTOS
function actualizarTarjetasProducto() {
    document.querySelectorAll("[onclick*='agregarAlCarrito']").forEach(boton => {
        const coincidencia = boton.getAttribute("onclick")?.match(
            /agregarAlCarrito\(['"]([^'"]+)['"]\)/
        );

        if (!coincidencia) return;

        const id = coincidencia[1];
        const producto = productosLC[id];

        if (!producto) return;

        const tarjeta = boton.closest(
            ".producto, .producto-card, .producto-item, article"
        );

        if (!tarjeta) return;

        const titulo = tarjeta.querySelector("h2, h3");

        if (titulo) {
            titulo.textContent = producto.nombre;
        }

        tarjeta.querySelectorAll("p").forEach(parrafo => {
            const texto = parrafo.textContent.toLowerCase();

            if (texto.includes("precio")) {
                parrafo.textContent =
                    "Precio: $" + producto.precio.toFixed(2) + " USD";
            }

            if (texto.includes("stock")) {
                parrafo.textContent = "Stock: " + producto.stock;
            }
        });

        boton.disabled = producto.stock <= 0;

        if (producto.stock <= 0) {
            boton.textContent = "Sin stock";
        }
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
                <h3>${escaparHTML(producto.nombre)}</h3>
                <p>Precio: $${producto.precio.toFixed(2)} USD</p>
                <p>Subtotal: $${subtotal.toFixed(2)} USD</p>
                <p>Stock disponible: ${producto.stock}</p>

                <div class="controles-cantidad">
                    <button type="button"
                        onclick="cambiarCantidad('${id}', -1)">−</button>

                    <span>${cantidad}</span>

                    <button type="button"
                        onclick="cambiarCantidad('${id}', 1)">+</button>
                </div>

                <button type="button"
                    onclick="eliminarProducto('${id}')">
                    Eliminar
                </button>
            </article>
        `;
    }

    lista.innerHTML = contenido ||
        "<p>Tu carrito está vacío. ¡Agrega algunos productos!</p>";

    totalElemento.textContent =
        "Total: $" + total.toFixed(2) + " USD";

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
    mostrarResumenCompra();
}

// ELIMINAR PRODUCTO
function eliminarProducto(id) {
    const carrito = obtenerCarrito();

    delete carrito[id];

    guardarCarrito(carrito);
    mostrarCarrito();
    mostrarResumenCompra();
}

// VACIAR CARRITO
function vaciarCarrito() {
    if (!confirm("¿Quieres vaciar todo el carrito?")) return;

    localStorage.removeItem("lc-carrito");

    mostrarCarrito();
    mostrarResumenCompra();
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
                <h3>${escaparHTML(producto.nombre)}</h3>
                <p>Precio unitario: $${producto.precio.toFixed(2)} USD</p>
                <p>Cantidad: ${cantidad}</p>
                <p>Subtotal: $${subtotal.toFixed(2)} USD</p>
            </article>
        `;
    }

    contenedor.innerHTML = contenido ||
        "<p>Tu carrito está vacío. Agrega productos antes de continuar.</p>";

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

    try {
        const usuario = await new Promise((resolve, reject) => {
            let cancelar;

            cancelar = window.lcAuth.onAuthStateChanged(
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

    } catch (error) {
        console.error("Error al verificar la sesión:", error);
        alert("No se pudo verificar tu sesión. Inténtalo nuevamente.");
    }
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
    alert(
        "Esta función está en modo de prueba. No se realizará ningún cobro."
    );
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

/* =================================
   LC MARKET - INVENTARIO FIRESTORE
   ================================= */

// ESCUCHAR CAMBIOS EN FIRESTORE EN TIEMPO REAL
function cargarInventarioFirebase() {
    if (!window.lcDB) {
        console.error("Firebase no está conectado.");
        return;
    }

    window.lcDB.collection("productos").onSnapshot(
        resultado => {

            resultado.forEach(documento => {
                const datos = documento.data();
                const id = documento.id;

                // Ignorar productos desconocidos
                if (!productosLC[id]) return;

                const producto = productosLC[id];

                if (datos.nombre !== undefined) {
                    producto.nombre = String(datos.nombre);
                }

                if (
                    datos.precio !== undefined &&
                    Number.isFinite(Number(datos.precio))
                ) {
                    producto.precio = Number(datos.precio);
                }

                if (
                    datos.stock !== undefined &&
                    Number.isFinite(Number(datos.stock))
                ) {
                    producto.stock = Math.max(0, Number(datos.stock));
                }

                if (datos.categoria !== undefined) {
                    producto.categoria = String(datos.categoria);
                }

                if (datos.nivelPesca !== undefined) {
                    producto.nivelPesca = Number(datos.nivelPesca);
                }

                if (datos.nivelTotal !== undefined) {
                    producto.nivelTotal = Number(datos.nivelTotal);
                }
            });

            console.log("Inventario actualizado desde Firestore.");

            actualizarTarjetasProducto();
            actualizarContador();
            mostrarCarrito();
            mostrarResumenCompra();

        },
        error => {
            console.error(
                "Error al escuchar el inventario de Firestore:",
                error
            );
        }
    );
}

/* =================================
   LC MARKET - INICIO
   ================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("LC MARKET iniciado correctamente.");

    // BOTÓN VOLVER ARRIBA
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

    // CARGA INICIAL
    actualizarContador();
    mostrarCarrito();
    mostrarResumenCompra();

    // BOTONES DEL CARRITO
    const botonVaciar = document.getElementById("vaciar-carrito");
    const botonFinalizar = document.getElementById("finalizar-compra");

    if (botonVaciar) {
        botonVaciar.addEventListener("click", vaciarCarrito);
    }

    if (botonFinalizar) {
        botonFinalizar.addEventListener("click", finalizarCompra);
    }

    // CONECTAR CON FIRESTORE
    cargarInventarioFirebase();

});
