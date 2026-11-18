const tarjetas = document.querySelectorAll(".tarjeta");

const observador = new IntersectionObserver ((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            setTimeout(() => {
                entrada.target.classList.add("listo");
            }, 2500);
        }
    });
});

tarjetas.forEach((t) => observador.observe(t));
document.querySelectorAll(".reveal").forEach((el) => observador.observe(el));

const palabras = ["Programar.", "Resolver problemas", "Crear cosas nuevas"];
const caja = document.getElementById("escritura");
let indicePalabra = 0;
let letras = 0;
let borrando = false;

function escribir() {
    const palabra = palabras[indicePalabra];
    caja.textContent = palabra.slice(0, letras);

    if (!borrando && letras < palabra.length) {
        letras++;
        setTimeout(escribir, 90);
    } else if (!borrando) {
        borrando = true;
        setTimeout(escribir, 1400);
    } else if (letras > 0) {
        letras--;
        setTimeout(escribir, 45);
    } else {
        borrando = false;
        indicePalabra = (indicePalabra + 1) % palabras.length;
        setTimeout(escribir, 300);
    }
}
escribir();

const barra = document.getElementById("progreso");

addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (scrollY / total * 100) + "%";
});

const enlaces = document.querySelectorAll("nav a");
const secciones = document.querySelectorAll("#inicio, #temas, #sobremi, #contacto");

const obsSecciones = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            console.log("entro", entrada.target.id);
            enlaces.forEach((a) => {
                a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id);
            });
        }
    });
}, {rootMargin: "-45% 0px -50% 0px" });

secciones.forEach((s) => obsSecciones.observe(s));

const ventana = document.getElementById("ventana");

tarjetas.forEach((t) => {
    t.addEventListener("click", () => {
        document.getElementById("vTitulo").textContent = t.querySelector("h2").textContent;
        document.getElementById("vTexto").textContent = t.dataset.detalle;
        ventana.showModal();
    });
});

document.getElementById("cerrar").addEventListener("click", () => ventana.close())

ventana.addEventListener("click", (e) => {
    if(e.target === ventana) {
        ventana.close();
    }
});

tarjetas.forEach((t) => {
    t.addEventListener("mousemove", (e) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--x", (e.clientX - r.left) + "px");
        t.style.setProperty("--y", (e.clientY - r.top) + "px");
    });
});

document.querySelectorAll("[data-meta]").forEach((el) => {
    const meta = +el.dataset.meta;
    let n = 0;
    const t = setInterval(() => {
        n++;
        el.textContent = n;
        if (n >= meta) clearInterval(t);
    }, 220);
});

const consejos = [
    "Organiza tu semana el domingo: verlo todo junto reduce el estrés.👌",
    "Pregunta sin pena: casi siempre alguien más tiene la misma duda.🤨",
    "Descansar bien rinde más que estudiar de madrugada.😴",
    "Guarda los contactos de tus compañeros desde la primera semana: un grupo de estudio cambia todo.🫸🫷",
    "Si no entiendes un tema, intenta explicárselo a alguien más: así descubres qué te falta.🤷‍♂️",
    "Aprovecha las horas de atención de los profesores: casi nadie las usa y sirven muchísimo.😁",
    "Empieza los trabajos temprano, aunque sea con un borrador malo: arreglarlo es más fácil que empezarlo.💯",
    "No te compares con los demás: cada quien llega a la universidad con una base distinta.😺"
];
const btnConsejo = document.getElementById("btnConsejo");
const textoConsejo = document.getElementById("consejo");

btnConsejo.addEventListener("click", () => {
    const i = Math.floor(Math.random() * consejos.length);
    textoConsejo.textContent = consejos[i];
});