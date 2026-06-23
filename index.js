// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.transition = "1s";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }, 1500);

});

// ==============================
// TRANSICIÓN REGISTRO
// ==============================

const botonRegistro =
document.getElementById("btnRegistro");

if(botonRegistro){

    botonRegistro.addEventListener("click",(e)=>{

        e.preventDefault();

        document.body.style.opacity="0";

        document.body.style.transform=
        "scale(1.05)";

        document.body.style.transition=
        "1s";

        setTimeout(()=>{

            window.location.href=
            "registro.html";

        },1000);

    });

}

// ==============================
// PARALLAX LOGO
// ==============================

const logo =
document.querySelector(
".logo-container img"
);

document.addEventListener(
"mousemove",
(e)=>{

    if(!logo) return;

    const x =
    (window.innerWidth/2
    -e.clientX)/40;

    const y =
    (window.innerHeight/2
    -e.clientY)/40;

    logo.style.transform=
    `translate(${x}px,${y}px)`;

});

// ==============================
// ANIMACIÓN HERO
// ==============================

const heroTitulo =
document.querySelector(
".hero-content h1"
);

const heroSubtitulo =
document.querySelector(
".hero-content h2"
);

const heroTexto =
document.querySelector(
".hero-content p"
);

if(heroTitulo){

    heroTitulo.style.opacity="0";
    heroTitulo.style.transform=
    "translateY(50px)";

    setTimeout(()=>{

        heroTitulo.style.opacity="1";
        heroTitulo.style.transform=
        "translateY(0)";

        heroTitulo.style.transition=
        "1s";

    },1700);

}

if(heroSubtitulo){

    heroSubtitulo.style.opacity="0";

    setTimeout(()=>{

        heroSubtitulo.style.opacity="1";
        heroSubtitulo.style.transition=
        "1s";

    },2200);

}

if(heroTexto){

    heroTexto.style.opacity="0";

    setTimeout(()=>{

        heroTexto.style.opacity="1";
        heroTexto.style.transition=
        "1s";

    },2600);

}

// ==============================
// BOTÓN EFECTO HOVER
// ==============================

if(botonRegistro){

    botonRegistro.addEventListener(
    "mouseenter",()=>{

        botonRegistro.style.transform=
        "translateY(-8px) scale(1.05)";

    });

    botonRegistro.addEventListener(
    "mouseleave",()=>{

        botonRegistro.style.transform=
        "translateY(0) scale(1)";

    });

}

// ==============================
// EFECTO BRILLO
// ==============================

if(botonRegistro){

    botonRegistro.addEventListener(
    "mousemove",
    (e)=>{

        const rect =
        botonRegistro.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        botonRegistro.style.background =
        `radial-gradient(
        circle at ${x}px ${y}px,
        #fff9c4,
        gold 60%
        )`;

    });

    botonRegistro.addEventListener(
    "mouseleave",
    ()=>{

        botonRegistro.style.background=
        "gold";

    });

}

// ==============================
// EFECTO SCROLL
// ==============================

const cajas =
document.querySelectorAll(
".valor,.frase-box,.destacado-box"
);

function mostrarElementos(){

    cajas.forEach(caja=>{

        const top =
        caja.getBoundingClientRect().top;

        if(
            top <
            window.innerHeight - 100
        ){

            caja.style.opacity="1";

            caja.style.transform=
            "translateY(0)";

        }

    });

}

cajas.forEach(caja=>{

    caja.style.opacity="0";

    caja.style.transform=
    "translateY(60px)";

    caja.style.transition=
    ".8s";

});

window.addEventListener(
"scroll",
mostrarElementos
);

mostrarElementos();

// ==============================
// EFECTO MAQUINA ESCRIBIR
// ==============================

const tituloPrincipal =
document.querySelector(
".hero-content h1"
);

if(tituloPrincipal){

    const textoOriginal =
    tituloPrincipal.innerText;

    tituloPrincipal.innerText = "";

    let i = 0;

    function escribir(){

        if(i < textoOriginal.length){

            tituloPrincipal.innerHTML +=
            textoOriginal.charAt(i);

            i++;

            setTimeout(
            escribir,
            80
            );

        }

    }

    setTimeout(
    escribir,
    1800
    );

}

// ==============================
// RELOJ CONSOLA
// ==============================

function relojSistema(){

    const fecha =
    new Date();

    console.log(
    "Biblioteca Belgec: "
    +
    fecha.toLocaleTimeString()
    );

}

setInterval(
relojSistema,
60000
);

// ==============================
// MENSAJE DESARROLLADOR
// ==============================

console.log(
"================================="
);

console.log(
"UNIVERSIDAD MAYOR DE BELGEC"
);

console.log(
"Biblioteca Universitaria Digital"
);

console.log(
"Sistema cargado correctamente"
);

console.log(
"================================="
);

// ==============================
// EFECTO RESPIRO LOGO
// ==============================

setInterval(()=>{

    if(!logo) return;

    logo.animate(

        [

            {
                transform:"scale(1)"
            },

            {
                transform:"scale(1.05)"
            },

            {
                transform:"scale(1)"
            }

        ],

        {

            duration:3000

        }

    );

},3000);

// ==============================
// FECHA ACTUAL
// ==============================

const fechaActual =
new Date();

console.log(
fechaActual.toLocaleDateString()
);

// ==============================
// FIN
// ==============================

console.log(
"Index.js ejecutado correctamente."
);