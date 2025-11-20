const lista = document.getElementById("lista-compras");

// Agregar receta a la lista y guardarla en localStorage
function agregarALista(receta) {
    let recetas = JSON.parse(localStorage.getItem("recetas")) || [];
    recetas.push(receta);
    localStorage.setItem("recetas", JSON.stringify(recetas));

    alert(`${receta} se ha agregado a tu lista de compras.`);

    mostrarLista(); // solo actualizar si estamos en index.html
}

// Mostrar recetas guardadas en la lista
function mostrarLista() {
    if (lista) {
        lista.innerHTML = "";
        const recetas = JSON.parse(localStorage.getItem("recetas")) || [];
        recetas.forEach(receta => {
            const item = document.createElement("li");
            item.textContent = receta;
            lista.appendChild(item);
        });
    }
}

// Limpiar lista
function limpiarLista() {
    if (lista) {
        localStorage.removeItem("recetas");
        lista.innerHTML = "";
    }
}

// Formulario de contacto
function enviarMensaje(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    alert(`Gracias, ${nombre}. Tu mensaje ha sido enviado correctamente.`);
    document.querySelector("form").reset();
}

// Mostrar lista al cargar index.html
mostrarLista();
