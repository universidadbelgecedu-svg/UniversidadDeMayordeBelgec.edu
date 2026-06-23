const input = document.getElementById("inputBusqueda");
const sugerencias = document.getElementById("sugerencias");

input.addEventListener("input", async () => {

    const texto = input.value.trim();

    if(texto.length < 2){
        sugerencias.innerHTML = "";
        return;
    }

    const url =
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(texto)}&maxResults=10`;

    const respuesta = await fetch(url);

    const datos = await respuesta.json();

    sugerencias.innerHTML = "";

    if(!datos.items) return;

    datos.items.forEach(libro => {

        const div = document.createElement("div");

        div.className = "sugerencia";

        div.textContent =
        libro.volumeInfo.title;

        div.onclick = () => {

            input.value =
            libro.volumeInfo.title;

            sugerencias.innerHTML = "";

            buscarLibros();
        };

        sugerencias.appendChild(div);

    });

});

async function buscarLibros(){

    sugerencias.innerHTML = "";

    const texto = input.value.trim();

    const respuesta =
    await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(texto)}&maxResults=40`
    );

    const datos =
    await respuesta.json();

    mostrarResultados(datos.items);

}

card.onclick = () => {

    window.open(
        libro.volumeInfo.infoLink,
        "_blank"
    );

};