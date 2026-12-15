export function mostrarProductos(productos) {
    const tabla = document.querySelector("#productos-tabla");

    const mensajeSinResultados = document.querySelector("#sin-resultados");


    tabla.innerHTML = "";


    mensajeSinResultados.hidden = productos.length > 0;


    productos.forEach(producto => {
        const fila = document.createElement("tr");

        const celdaNombre = document.createElement("td");
        const celdaCategoria = document.createElement("td");
        const celdaPrecio = document.createElement("td");
        const celdaStock = document.createElement("td");
        const celdaAcciones = document.createElement("td");
        const botonEliminar = document.createElement("button");
        const botonEditar = document.createElement("button");

        celdaNombre.textContent = producto.nombre;
        celdaCategoria.textContent = producto.categoria;
        celdaPrecio.textContent = `$${producto.precio}`;
        celdaStock.textContent = producto.stock;

        botonEliminar.textContent = "Eliminar";
        botonEliminar.dataset.id = producto.id;
        botonEliminar.classList.add("btn-eliminar");

        botonEditar.textContent = "Editar";
        botonEditar.dataset.id = producto.id;
        botonEditar.classList.add("btn-editar");

        celdaAcciones.append(botonEditar, botonEliminar);

        fila.append(
            celdaNombre,
            celdaCategoria,
            celdaPrecio,
            celdaStock,
            celdaAcciones
        );

        tabla.appendChild(fila);
    });
}



export function mostrarEstadisticas(estadisticas) {

    document.querySelector("#total-productos").textContent =
        estadisticas.totalProductos;

    document.querySelector("#productos-disponibles").textContent =
        estadisticas.productosDisponibles;

    document.querySelector("#productos-agotados").textContent =
        estadisticas.productosAgotados;

    document.querySelector("#valor-inventario").textContent =
        `$${estadisticas.valorInventario.toLocaleString("es-AR")}`;
}