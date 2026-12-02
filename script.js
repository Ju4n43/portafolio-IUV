document.documentElement.classList.add("js");

const tarjetas = document.querySelectorAll(".tarjeta");
const enlacesNav = document.querySelectorAll("nav [data-nav]");
const seccionesNav = document.querySelectorAll("[data-seccion-nav]");
const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window) {
    const observadorAparicion = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal, .tarjeta").forEach((elemento) => observadorAparicion.observe(elemento));

    const observadorSecciones = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            enlacesNav.forEach((enlace) => {
                const activo = enlace.getAttribute("href") === "#" + entrada.target.id;
                enlace.classList.toggle("activo", activo);
                if (activo) enlace.setAttribute("aria-current", "location");
                else enlace.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-42% 0px -48% 0px" });

    seccionesNav.forEach((seccion) => observadorSecciones.observe(seccion));
} else {
    document.querySelectorAll(".reveal, .tarjeta").forEach((elemento) => elemento.classList.add("visible"));
}

const cajaEscritura = document.getElementById("escritura");
const palabras = ["reconocernos.", "organizar el tiempo.", "aprender con intención."];

if (cajaEscritura) {
    if (movimientoReducido) {
        cajaEscritura.textContent = palabras[0];
    } else {
        let indicePalabra = 0;
        let cantidadLetras = 0;
        let borrando = false;

        function escribir() {
            const palabra = palabras[indicePalabra];
            cajaEscritura.textContent = palabra.slice(0, cantidadLetras);

            if (!borrando && cantidadLetras < palabra.length) {
                cantidadLetras++;
                window.setTimeout(escribir, 85);
            } else if (!borrando) {
                borrando = true;
                window.setTimeout(escribir, 1500);
            } else if (cantidadLetras > 0) {
                cantidadLetras--;
                window.setTimeout(escribir, 42);
            } else {
                borrando = false;
                indicePalabra = (indicePalabra + 1) % palabras.length;
                window.setTimeout(escribir, 280);
            }
        }

        escribir();
    }
}

const barraProgreso = document.getElementById("progreso");
function actualizarProgreso() {
    if (!barraProgreso) return;
    const recorrido = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = recorrido > 0 ? (window.scrollY / recorrido) * 100 : 0;
    barraProgreso.style.width = Math.min(100, Math.max(0, porcentaje)) + "%";
}
window.addEventListener("scroll", actualizarProgreso, { passive: true });
window.addEventListener("resize", actualizarProgreso);
actualizarProgreso();

const ventana = document.getElementById("ventana");
const tituloVentana = document.getElementById("vTitulo");
const numeroVentana = document.getElementById("dialogNumero");
const contenidoVentana = document.getElementById("dialogContenido");
const botonCerrar = document.getElementById("cerrar");
let disparadorDialogo = null;

tarjetas.forEach((tarjeta) => {
    const botonAbrir = tarjeta.querySelector("[data-abrir-modulo]");
    const tituloTarjeta = tarjeta.querySelector("h3");
    const plantilla = tarjeta.querySelector("template");

    if (botonAbrir && tituloTarjeta && plantilla && ventana && tituloVentana && numeroVentana && contenidoVentana) {
        botonAbrir.setAttribute("aria-label", "Abrir módulo " + tarjeta.dataset.modulo + ": " + tituloTarjeta.textContent.trim());
        botonAbrir.addEventListener("click", () => {
            tituloVentana.textContent = tituloTarjeta.textContent.trim();
            numeroVentana.textContent = "Módulo " + String(tarjeta.dataset.modulo).padStart(2, "0");
            contenidoVentana.replaceChildren(plantilla.content.cloneNode(true));
            disparadorDialogo = botonAbrir;
            ventana.showModal();
        });
    }

    tarjeta.addEventListener("pointermove", (evento) => {
        if (evento.pointerType !== "mouse") return;
        const limites = tarjeta.getBoundingClientRect();
        tarjeta.style.setProperty("--x", (evento.clientX - limites.left) + "px");
        tarjeta.style.setProperty("--y", (evento.clientY - limites.top) + "px");
    });
});

if (ventana && botonCerrar) botonCerrar.addEventListener("click", () => ventana.close());
if (ventana) {
    ventana.addEventListener("close", () => {
        if (disparadorDialogo && disparadorDialogo.isConnected) disparadorDialogo.focus();
    });
}

document.querySelectorAll("[data-meta]").forEach((elemento) => {
    const meta = Number(elemento.dataset.meta);
    if (!Number.isFinite(meta)) return;
    if (movimientoReducido) {
        elemento.textContent = String(meta);
        return;
    }
    let actual = 0;
    const intervalo = window.setInterval(() => {
        actual++;
        elemento.textContent = String(actual);
        if (actual >= meta) window.clearInterval(intervalo);
    }, 220);
});

const consejos = [
    "Divide las tareas en etapas y estima el tiempo que requiere cada una.",
    "Prueba recordar lo aprendido sin mirar los apuntes y luego comprueba tu respuesta.",
    "Distribuye los repasos en el tiempo y reserva momentos para descansar.",
    "Reconoce lo que sientes antes de responder; una pausa puede ayudarte a ordenar la respuesta.",
    "Identifica las causas de la presión y considera buscar apoyo cuando lo necesites.",
    "Consulta las dependencias y recursos institucionales adecuados para cada trámite o necesidad."
];
const botonConsejo = document.getElementById("btnConsejo");
const textoConsejo = document.getElementById("consejo");

if (botonConsejo && textoConsejo) {
    botonConsejo.addEventListener("click", () => {
        const indice = Math.floor(Math.random() * consejos.length);
        textoConsejo.textContent = consejos[indice];
    });
}
