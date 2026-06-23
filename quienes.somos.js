// =========================================
// NOSOTROS.JS
// UNIVERSIDAD MAYOR DE BELGEC
// VERSION DINAMICA PREMIUM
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

    saludoDinamico();

    cargarUsuario();

    relojTiempoReal();

    contadorVisitas();

    animacionMiembros();

    transicionesPaginas();

    efectoScroll();

}

// =========================================
// LOADER
// =========================================

function ocultarLoader(){

    const loader =
    document.getElementById(
    "loader"
    );

    if(!loader) return;

    setTimeout(()=>{

        loader.style.opacity =
        "0";

        loader.style.transition =
        "1.2s";

        setTimeout(()=>{

            loader.style.display =
            "none";

        },1200);

    },2500);

}

// =========================================
// SALUDO DINAMICO
// =========================================

function saludoDinamico(){

    const mensaje =
    document.getElementById(
    "mensajeSaludo"
    );

    if(!mensaje) return;

    const hora =
    new Date().getHours();

    let saludo =
    "";

    if(hora >= 5 && hora < 12){

        saludo =
        "🌞 Buenos Días";

    }

    else if(hora >= 12 && hora < 19){

        saludo =
        "☀ Buenas Tardes";

    }

    else{

        saludo =
        "🌙 Buenas Noches";

    }

    mensaje.innerHTML =
    saludo;

}

// =========================================
// CARGAR USUARIO REGISTRADO
// =========================================

function cargarUsuario(){

    const nombre =
    localStorage.getItem(
    "nombreBelgec"
    );

    const sexo =
    localStorage.getItem(
    "sexoBelgec"
    );

    const mensaje =
    document.getElementById(
    "mensajeSaludo"
    );

    if(!mensaje) return;

    if(nombre){

        if(sexo === "Femenino"){

            mensaje.innerHTML +=
            "<br>👩 Bienvenida " +
            nombre;

        }

        else{

            mensaje.innerHTML +=
            "<br>👨 Bienvenido " +
            nombre;

        }

    }

}

// =========================================
// RELOJ EN TIEMPO REAL
// =========================================

function relojTiempoReal(){

    const reloj =
    document.getElementById(
    "reloj"
    );

    if(!reloj) return;

    setInterval(()=>{

        const ahora =
        new Date();

        reloj.innerHTML =

        "🕒 " +

        ahora.toLocaleTimeString(
        "es-ES"
        );

    },1000);

}

// =========================================
// CONTADOR VISITAS
// =========================================

function contadorVisitas(){

    let visitas =
    localStorage.getItem(
    "visitasBelgec"
    );

    if(!visitas){

        visitas = 1;

    }

    else{

        visitas =
        parseInt(visitas) + 1;

    }

    localStorage.setItem(
    "visitasBelgec",
    visitas
    );

    const contador =
    document.getElementById(
    "contadorVisitas"
    );

    if(contador){

        contador.innerHTML =

        "👥 Visitas: " +
        visitas;

    }

}

// =========================================
// ANIMAR EQUIPO
// =========================================

function animacionMiembros(){

    const miembros =
    document.querySelectorAll(
    ".miembro"
    );

    miembros.forEach(

    (miembro,index)=>{

        miembro.style.opacity =
        "0";

        miembro.style.transform =
        "translateY(100px)";

        setTimeout(()=>{

            miembro.style.transition =
            "1s";

            miembro.style.opacity =
            "1";

            miembro.style.transform =
            "translateY(0px)";

        },

        index * 250

        );

    });

}

// =========================================
// EFECTO DESTACADO JEFE
// =========================================

const jefe =
document.querySelector(
".tarjeta-director"
);

if(jefe){

    setInterval(()=>{

        jefe.style.boxShadow =
        "0 0 50px gold";

        setTimeout(()=>{

            jefe.style.boxShadow =
            "0 0 20px gold";

        },1000);

    },2000);

}

// =========================================
// TRANSICIONES
// =========================================

function transicionesPaginas(){

    const enlaces =
    document.querySelectorAll(
    "a"
    );

    enlaces.forEach(

    enlace=>{

        enlace.addEventListener(
        "click",

        function(e){

            const destino =
            this.getAttribute(
            "href"
            );

            if(destino){

                e.preventDefault();

                const cortina =
                document.getElementById(
                "cortina"
                );

                if(cortina){

                    cortina.style.transform =
                    "translateY(0%)";

                    cortina.style.transition =
                    "1s";

                }

                setTimeout(()=>{

                    window.location.href =
                    destino;

                },1000);

            }

        });

    });

}

// =========================================
// SCROLL
// =========================================

function efectoScroll(){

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
            "rgba(0,0,90,.95)";

        }

        else{

            header.style.background =
            "rgba(255,255,255,.08)";

        }

    });

}

// =========================================
// EFECTO FOTOS
// =========================================

const fotos =
document.querySelectorAll(
".miembro img"
);

fotos.forEach(

foto=>{

    foto.addEventListener(
    "mouseenter",

    ()=>{

        foto.style.transform =
        "scale(1.1) rotate(3deg)";

        foto.style.transition =
        ".5s";

    });

    foto.addEventListener(
    "mouseleave",

    ()=>{

        foto.style.transform =
        "scale(1) rotate(0deg)";

    });

});

// =========================================
// MENSAJE ESPECIAL DIRECTOR
// =========================================

setTimeout(()=>{

    const director =
    document.querySelector(
    ".tarjeta-director h3"
    );

    if(director){

        console.log(

        "Director General cargado correctamente"

        );

    }

},3000);

// =========================================
// FECHA ACTUAL
// =========================================

const fecha =
document.getElementById(
"fechaActual"
);

if(fecha){

    fecha.innerHTML =

    "📅 " +

    new Date()
    .toLocaleDateString(
    "es-ES"
    );

}

// =========================================
// EFECTO ENTRADA PAGINA
// =========================================

window.addEventListener(

"load",

()=>{

    document.body.style.opacity =
    "0";

    document.body.style.transition =
    "1.5s";

    setTimeout(()=>{

        document.body.style.opacity =
        "1";

    },100);

});

// =========================================
// FINAL
// =========================================

console.log(
"NOSOTROS.JS PREMIUM CARGADO"
);