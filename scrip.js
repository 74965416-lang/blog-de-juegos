/*====================================================
    GAMEZONE BLOG
    Archivo JavaScript
    Curso: Desarrollo Web - ISIL
====================================================*/

/*=========================
MENÚ ACTIVO
==========================*/

const enlaces = document.querySelectorAll(".navbar a");

const rutaActual = window.location.pathname.split("/").pop();

enlaces.forEach(enlace => {

    const rutaEnlace = enlace.getAttribute("href");

    if (rutaEnlace === rutaActual) {

        enlace.classList.add("activo");

    }

});

/*=========================
SCROLL SUAVE
==========================*/

document.querySelectorAll('a[href^="#"]').forEach(ancla => {

    ancla.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=========================
BOTÓN VOLVER ARRIBA
==========================*/

const botonArriba = document.createElement("a");

botonArriba.id = "volver-arriba";

botonArriba.href = "#inicio";

botonArriba.innerHTML = "⬆";

document.body.appendChild(botonArriba);

botonArriba.style.display = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 350) {

        botonArriba.style.display = "flex";

    } else {

        botonArriba.style.display = "none";

    }

});

/*=========================
ANIMACIÓN DE TARJETAS
==========================*/

const tarjetas = document.querySelectorAll(".card, .game-card");

tarjetas.forEach(tarjeta => {

    tarjeta.addEventListener("mouseenter", () => {

        tarjeta.style.transform = "translateY(-10px)";

    });

    tarjeta.addEventListener("mouseleave", () => {

        tarjeta.style.transform = "translateY(0px)";

    });

});

/*=========================
FORMULARIO DE CONTACTO
==========================*/

const formulario = document.querySelector("form");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();

        const correo = document.getElementById("correo").value.trim();

        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || correo === "" || mensaje === "") {

            alert("Por favor complete todos los campos.");

            return;

        }

        alert("¡Gracias por contactarte con GameZone Blog!");

        formulario.reset();

    });

}

/*=========================
AÑO AUTOMÁTICO
==========================*/

const anio = document.getElementById("anio");

if (anio) {

    anio.textContent = new Date().getFullYear();

}

console.log("GameZone Blog cargado correctamente.");