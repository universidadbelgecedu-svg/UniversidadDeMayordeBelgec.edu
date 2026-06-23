// =========================================
// INICIO.JS
// UNIVERSIDAD MAYOR DE BELGEC
// =========================================

document.addEventListener(
"DOMContentLoaded",
function(){

    iniciarSistema();

}
);

// =========================================
// INICIAR SISTEMA
// =========================================

function iniciarSistema(){

    ocultarLoader();

    mostrarSaludo();

    animarContadores();

    animarTarjetas();

    mostrarFechaActual();

    efectoMenu();

}

// =========================================
// LOADER
// =========================================

function ocultarLoader(){

    setTimeout(()=>{

        const loader =
        document.getElementById(
        "loader"
        );

        if(loader){

            loader.style.opacity =
            "0";

            loader.style.transition =
            "1s";

            setTimeout(()=>{

                loader.style.display =
                "none";

            },1000);

        }

    },3000);

}

// =========================================
// SALUDO USUARIO
// =========================================

function mostrarSaludo(){

    const saludo =
    document.getElementById(
    "saludo"
    );

    if(!saludo) return;

    const nombre =
    localStorage.getItem(
    "nombreUsuario"
    ) || "Usuario";

    const sexo =
    localStorage.getItem(
    "sexoUsuario"
    ) || "";

    const hora =
    new Date().getHours();

    let mensaje = "";

    if(hora >= 5 && hora < 12){

        mensaje =
        "☀️ Buenos días";

    }

    else if(hora >= 12 && hora < 19){

        mensaje =
        "🌤 Buenas tardes";

    }

    else{

        mensaje =
        "🌙 Buenas noches";

    }

    if(sexo === "Masculino"){

        saludo.innerHTML =
        `${mensaje}, <br> Sr. ${nombre}`;

    }

    else if(sexo === "Femenino"){

        saludo.innerHTML =
        `${mensaje}, <br> Sra. ${nombre}`;

    }

    else{

        saludo.innerHTML =
        `${mensaje}, <br> ${nombre}`;

    }

}

// =========================================
// FECHA ACTUAL
// =========================================

function mostrarFechaActual(){

    const mensaje =
    document.getElementById(
    "mensaje"
    );

    if(!mensaje) return;

    const fecha =
    new Date();

    mensaje.innerHTML =

    "Biblioteca Universidad Mayor de Belgec<br>" +

    fecha.toLocaleDateString(
    "es-ES",
    {
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    });

}

// =========================================
// CONTADORES
// =========================================

function animarContadores(){

    animarNumero(
    "libros",
    2500
    );

    animarNumero(
    "usuarios",
    1800
    );

    animarNumero(
    "prestamos",
    950
    );

}

function animarNumero(
id,
objetivo
){

    const elemento =
    document.getElementById(
    id
    );

    if(!elemento) return;

    let contador = 0;

    const velocidad =
    objetivo / 120;

    const intervalo =
    setInterval(()=>{

        contador += velocidad;

        if(
        contador >= objetivo
        ){

            contador =
            objetivo;

            clearInterval(
            intervalo
            );

        }

        elemento.textContent =
        Math.floor(
        contador
        );

    },20);

}

// =========================================
// TARJETAS
// =========================================

function animarTarjetas(){

    const tarjetas =
    document.querySelectorAll(
    ".card,.acceso,.estadistica"
    );

    tarjetas.forEach(

    (tarjeta,index)=>{

        tarjeta.style.opacity =
        "0";

        tarjeta.style.transform =
        "translateY(50px)";

        setTimeout(()=>{

            tarjeta.style.transition =
            "1s";

            tarjeta.style.opacity =
            "1";

            tarjeta.style.transform =
            "translateY(0px)";

        },

        index * 150

        );

    });

}

// =========================================
// MENU EFECTO
// =========================================

function efectoMenu(){

    const enlaces =
    document.querySelectorAll(
    "nav a"
    );

    enlaces.forEach(

    enlace=>{

        enlace.addEventListener(
        "mouseenter",

        ()=>{

            enlace.style.transform =
            "translateY(-4px) scale(1.05)";

        });

        enlace.addEventListener(
        "mouseleave",

        ()=>{

            enlace.style.transform =
            "translateY(0px) scale(1)";

        });

    });

}

// =========================================
// RELOJ
// =========================================

setInterval(()=>{

    console.log(

    "Sistema Belgec:",
    new Date().toLocaleTimeString()

    );

},60000);

// =========================================
// TRANSICION PAGINA
// =========================================

window.addEventListener(
"load",

()=>{

    document.body.style.opacity =
    "0";

    document.body.style.transition =
    "1s";

    setTimeout(()=>{

        document.body.style.opacity =
        "1";

    },100);

});

// =========================================
// EFECTO SCROLL
// =========================================

window.addEventListener(
"scroll",

()=>{

    const scroll =
    window.scrollY;

    const header =
    document.querySelector(
    "header"
    );

    if(!header) return;

    if(scroll > 100){

        header.style.background =
        "rgba(0,0,50,.95)";

    }

    else{

        header.style.background =
        "rgba(255,255,255,.08)";

    }

});

// =========================================
// GUARDAR ULTIMO INGRESO
// =========================================

localStorage.setItem(

"ultimoIngreso",

new Date().toLocaleString()

);

// =========================================
// MOSTRAR ULTIMO INGRESO
// =========================================

console.log(

"Último ingreso:",

localStorage.getItem(
"ultimoIngreso"
)

);

// =========================================
// BIENVENIDA SONORA OPCIONAL
// =========================================

function bienvenidaConsola(){

    console.log(

    "Bienvenido a la Biblioteca Digital Belgec"

    );

}

bienvenidaConsola();

// =========================================
// CERRAR SESION
// =========================================

function cerrarSesion(){

    localStorage.removeItem(
    "nombreUsuario"
    );

    localStorage.removeItem(
    "sexoUsuario"
    );

    window.location.href =
    "index.html";

}

// =========================================
// FINAL
// =========================================

console.log(
"Inicio.js cargado correctamente"
);