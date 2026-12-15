export function mostrarProductos(productos) {
    const tabla = document.querySelector("#productos-tabla");

    tabla.innerHTML = "";

    productos.forEach(producto => {
        const fila = document.createElement("tr");

        const celdaNombre = document.createElement("td");
        const celdaCategoria = document.createElement("td");
        const celdaPrecio = document.createElement("td");
        const celdaStock = document.createElement("td");

        celdaNombre.textContent = producto.nombre;
        celdaCategoria.textContent = producto.categoria;
        celdaPrecio.textContent = `$${producto.precio}`;
        celdaStock.textContent = producto.stock;

        fila.append(
            celdaNombre,
            celdaCategoria,
            celdaPrecio,
            celdaStock
        );

        tabla.appendChild(fila);
    });
}