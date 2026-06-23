// ============================================
// REGISTRO.JS
// UNIVERSIDAD MAYOR DE BELGEC
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    iniciarSistema();

});

// ============================================
// INICIAR SISTEMA
// ============================================

function iniciarSistema(){

    calcularEdad();

    configurarFormulario();

    bloquearNumerosNombre();

    efectosCampos();

    relojSistema();

}

// ============================================
// CALCULAR EDAD
// ============================================

function calcularEdad(){

    const fechaNacimiento =
    document.getElementById(
        "fechaNacimiento"
    );

    const edad =
    document.getElementById(
        "edad"
    );

    if(!fechaNacimiento || !edad){
        return;
    }

    fechaNacimiento.addEventListener(
        "change",

        function(){

            const nacimiento =
            new Date(this.value);

            const hoy =
            new Date();

            let anios =
            hoy.getFullYear() -
            nacimiento.getFullYear();

            const mes =
            hoy.getMonth() -
            nacimiento.getMonth();

            if(
                mes < 0 ||
                (
                    mes === 0 &&
                    hoy.getDate() <
                    nacimiento.getDate()
                )
            ){
                anios--;
            }

            edad.value = anios;

            if(anios < 18){

                mostrarError(
                    "Solo pueden registrarse personas mayores de 18 años."
                );

                edad.value = "";
                this.value = "";

            }

        }

    );

}

// ============================================
// CONFIGURAR FORMULARIO
// ============================================

function configurarFormulario(){

    const formulario =
    document.getElementById(
        "registroForm"
    );

    if(!formulario){
        return;
    }

    formulario.addEventListener(
        "submit",

        function(e){

            e.preventDefault();

            validarFormulario();

        }

    );

}

// ============================================
// VALIDAR FORMULARIO
// ============================================

function validarFormulario(){

    const nombre =
    obtenerValor("nombre");

    const fechaNacimiento =
    obtenerValor("fechaNacimiento");

    const edad =
    obtenerValor("edad");

    const sexo =
    obtenerValor("sexo");

    const carrera =
    obtenerValor("carrera");

    const semestre =
    obtenerValor("semestre");

    const telefono =
    obtenerValor("telefono");

    const correo =
    obtenerValor("correo");

    const acepto =
    document.getElementById(
        "acepto"
    );

    if(nombre === ""){

        mostrarError(
            "Ingrese su nombre completo."
        );

        return;

    }

    if(fechaNacimiento === ""){

        mostrarError(
            "Seleccione su fecha de nacimiento."
        );

        return;

    }

    if(edad === ""){

        mostrarError(
            "Edad inválida."
        );

        return;

    }

    if(Number(edad) < 18){

        mostrarError(
            "Debe ser mayor de 18 años."
        );

        return;

    }

    if(sexo === ""){

        mostrarError(
            "Seleccione su sexo."
        );

        return;

    }

    if(carrera === ""){

        mostrarError(
            "Seleccione una carrera."
        );

        return;

    }

    if(semestre === ""){

        mostrarError(
            "Ingrese semestre o año."
        );

        return;

    }

    if(telefono === ""){

        mostrarError(
            "Ingrese teléfono."
        );

        return;

    }

    if(correo === ""){

        mostrarError(
            "Ingrese correo electrónico."
        );

        return;

    }

    if(!correo.includes("@")){

        mostrarError(
            "Correo inválido."
        );

        return;

    }

    if(!acepto.checked){

        mostrarError(
            "Debe aceptar las condiciones."
        );

        return;

    }

    enviarWhatsApp();

}

// ============================================
// OBTENER VALOR
// ============================================

function obtenerValor(id){

    const elemento =
    document.getElementById(id);

    if(!elemento){
        return "";
    }

    return elemento.value.trim();

}

// ============================================
// ENVIAR WHATSAPP
// ============================================

function enviarWhatsApp(){

    const mensaje =

`📚 REGISTRO BIBLIOTECA BELGEC

👤 Nombre:
${obtenerValor("nombre")}

🎂 Fecha de Nacimiento:
${obtenerValor("fechaNacimiento")}

📅 Edad:
${obtenerValor("edad")}

⚧ Sexo:
${obtenerValor("sexo")}

🎓 Carrera:
${obtenerValor("carrera")}

📖 Semestre/Año:
${obtenerValor("semestre")}

📱 Teléfono:
${obtenerValor("telefono")}

📧 Correo:
${obtenerValor("correo")}

📚 Uso Biblioteca:
${obtenerValor("usoBiblioteca")}

📝 Información Adicional:
${obtenerValor("informacion")}

✅ Registro realizado correctamente.
`;

    const numero = "59175107011";

    const url =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    // GUARDAR NOMBRE Y SEXO
    localStorage.setItem(
        "nombreUsuario",
        obtenerValor("nombre")
    );

    localStorage.setItem(
        "sexoUsuario",
        obtenerValor("sexo")
    );

    mostrarExito();

    window.open(
        url,
        "_blank"
    );

    setTimeout(() => {

        window.location.href =
        "inicio.html";

    },3000);

}

// ============================================
// MENSAJE EXITO
// ============================================

function mostrarExito(){

    const mensaje =
    document.createElement("div");

    mensaje.className =
    "mensaje-exito";

    mensaje.innerHTML =

    `
    <h2>✅ Registro Exitoso</h2>

    <br>

    <p>
    WhatsApp abierto correctamente.
    </p>

    <br>

    <p>
    Redirigiendo al sistema...
    </p>
    `;

    document.body.appendChild(
        mensaje
    );

    setTimeout(() => {

        mensaje.remove();

    },3000);

}

// ============================================
// MENSAJE ERROR
// ============================================

function mostrarError(texto){

    const error =
    document.createElement("div");

    error.className =
    "mensaje-error";

    error.innerHTML =

    `
    <strong>⚠ Atención</strong>

    <br><br>

    ${texto}
    `;

    document.body.appendChild(
        error
    );

    setTimeout(() => {

        error.remove();

    },3000);

}

// ============================================
// BLOQUEAR NUMEROS EN NOMBRE
// ============================================

function bloquearNumerosNombre(){

    const nombre =
    document.getElementById(
        "nombre"
    );

    if(!nombre){
        return;
    }

    nombre.addEventListener(
        "keypress",

        function(e){

            const letra =
            String.fromCharCode(
                e.which
            );

            if(/[0-9]/.test(letra)){

                e.preventDefault();

            }

        }

    );

}

// ============================================
// EFECTOS VISUALES
// ============================================

function efectosCampos(){

    const campos =
    document.querySelectorAll(
        "input, select, textarea"
    );

    campos.forEach(campo => {

        campo.addEventListener(
            "focus",

            function(){

                this.style.transform =
                "scale(1.02)";

            }

        );

        campo.addEventListener(
            "blur",

            function(){

                this.style.transform =
                "scale(1)";

            }

        );

    });

}

// ============================================
// RELOJ DEL SISTEMA
// ============================================

function relojSistema(){

    setInterval(() => {

        console.log(
            "Biblioteca Belgec:",
            new Date().toLocaleTimeString()
        );

    },60000);

}

// ============================================
// ANIMACION DE ENTRADA
// ============================================

window.addEventListener(
    "load",

    () => {

        document.body.style.opacity =
        "0";

        document.body.style.transition =
        "1s";

        setTimeout(() => {

            document.body.style.opacity =
            "1";

        },100);

    }

);

// ============================================
// DETECTAR TECLA ENTER
// ============================================

document.addEventListener(
    "keydown",

    function(e){

        if(e.key === "Enter"){

            console.log(
                "Formulario activo"
            );

        }

    }

);

// ============================================
// VERIFICAR CONEXION
// ============================================

window.addEventListener(
    "online",

    () => {

        console.log(
            "Conexión restaurada"
        );

    }

);

window.addEventListener(
    "offline",

    () => {

        mostrarError(
            "Sin conexión a internet."
        );

    }

);

// ============================================
// GUARDAR BORRADOR LOCAL
// ============================================

const formulario =
document.getElementById(
    "registroForm"
);

if(formulario){

    formulario.addEventListener(
        "input",

        () => {

            localStorage.setItem(
                "nombreBelgec",
                obtenerValor("nombre")
            );

        }

    );

}

// ============================================
// CARGAR BORRADOR
// ============================================

window.addEventListener(
    "load",

    () => {

        const nombreGuardado =
        localStorage.getItem(
            "nombreBelgec"
        );

        if(
            nombreGuardado &&
            document.getElementById("nombre")
        ){

            document.getElementById(
                "nombre"
            ).value =
            nombreGuardado;

        }

    }

);

// ============================================
// FINAL
// ============================================

console.log(
    "Sistema de Registro Belgec cargado correctamente."
);