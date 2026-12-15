import { productos } from './data/productos.js'

import { obtenerProductos, buscarProductoPorId, filtrarProductosPorCategoria, crearProducto, modificarProducto, eliminarProducto, buscarProductosPorNombre, obtenerEstadisticasProductos } from "./service/productoService.js";

import { mostrarProductos , mostrarEstadisticas} from './ui/productUi.js';

const tabla = document.querySelector("#productos-tabla");

const formulario = document.querySelector("#producto-form");

const mensajeFormulario = document.querySelector("#mensaje-formulario");

const botonCancelarEdicion = document.querySelector("#cancelar-edicion");

const inputBusqueda = document.querySelector("#buscar-producto");

const filtroCategoria = document.querySelector("#filtro-categoria");

const filtroStock = document.querySelector("#filtro-stock");


const contadorProductos = document.querySelector("#contador-productos");

const mensajeSinResultados = document.querySelector("#sin-resultados");


const ordenProductos = document.querySelector("#orden-productos");

console.log(tabla)

console.log("Aplicación de inventario iniciada");


//console.log(productos); devuelve un array con tres objetos

console.log(obtenerProductos()); //devuelve un array de objetos 


// buscar producto por id
console.log(buscarProductoPorId(2)); //devuelve un objeto en especifico


// Filtrar por categoría
console.log(filtrarProductosPorCategoria("Perifericos"));


//creamos un producto
const nuevoProducto = {
    id: 5,
    nombre: "Webcam",
    categoria: "Perifericos",
    precio: 55000,
    stock: 10
};


crearProducto(nuevoProducto);

//modificamos el producto
modificarProducto(5, {
    precio: 60000,
    stock: 15
})


//obtener productos nuevamente
console.log(obtenerProductos())


//eliminar producto
eliminarProducto(2);


//obtenemos los productos nuevamente
console.log(obtenerProductos())



mostrarProductos(productos);



tabla.addEventListener("click", function (event) {

    if (event.target.classList.contains("btn-eliminar")) {

        const id = Number(event.target.dataset.id);

        eliminarProducto(id);

        mostrarProductos(obtenerProductos());
    }

});


let productoEnEdicionId = null;

// Escuchar envío del formulario
formulario.addEventListener("submit", function (event) {

    event.preventDefault();


    const datosFormulario = new FormData(formulario);

    const producto = {
        nombre: datosFormulario.get("nombre"),
        categoria: datosFormulario.get("categoria"),
        precio: Number(datosFormulario.get("precio")),
        stock: Number(datosFormulario.get("stock"))
    };


    let resultado;


    if (productoEnEdicionId !== null) {

        const exito = modificarProducto(
            productoEnEdicionId,
            producto
        );

        resultado = {
            exito,
            mensaje: exito
                ? "Producto actualizado correctamente"
                : "No se encontró el producto"
        };

    } else {

        resultado = crearProducto(producto);

    }

    mensajeFormulario.textContent = resultado.mensaje;

    if (!resultado.exito) {
        return;
    }

    actualizarInterfaz();


    mostrarProductos(obtenerProductos());

    formulario.reset();

    productoEnEdicionId = null;

    formulario.querySelector("button[type='submit']").textContent =
        "Registrar producto";

    botonCancelarEdicion.hidden = true;

});


tabla.addEventListener("click", function (event) {

    const botonEditar = event.target.closest(".btn-editar");

    if (botonEditar) {

        const id = Number(botonEditar.dataset.id);

        const producto = buscarProductoPorId(id);

        if (!producto) {
            return;
        }

        productoEnEdicionId = id;

        formulario.elements.nombre.value = producto.nombre;
        formulario.elements.categoria.value = producto.categoria;
        formulario.elements.precio.value = producto.precio;
        formulario.elements.stock.value = producto.stock;

        formulario.querySelector("button[type='submit']").textContent =
            "Guardar cambios";

        botonCancelarEdicion.hidden = false;

        return;
    }

    const botonEliminar = event.target.closest(".btn-eliminar");

    if (!botonEliminar) {
        return;
    }

    const id = Number(botonEliminar.dataset.id);

    eliminarProducto(id);

    if (productoEnEdicionId === id) {

        formulario.reset();

        productoEnEdicionId = null;

        formulario.querySelector("button[type='submit']").textContent =
            "Registrar producto";

        botonCancelarEdicion.hidden = true;
    }

    mostrarProductos(obtenerProductos());
});


botonCancelarEdicion.addEventListener("click", function () {

    formulario.reset();

    productoEnEdicionId = null;

    formulario.querySelector("button[type='submit']").textContent =
        "Registrar producto";

    botonCancelarEdicion.hidden = true;

    mensajeFormulario.textContent = "";

});



// inputBusqueda.addEventListener("input", function() {

//     const termino = inputBusqueda.value;

//     const productosFiltrados = buscarProductosPorNombre(termino);

//     mostrarProductos(productosFiltrados);

// });



// filtroCategoria.addEventListener("change", function() {

//     const categoria = filtroCategoria.value;

//     const productosFiltrados =
//         filtrarProductosPorCategoria(categoria);

//     mostrarProductos(productosFiltrados);

// });


//creamos una funcion para limitar las busquedas
function actualizarListado() {

    const termino = inputBusqueda.value.toLowerCase().trim();
    const categoria = filtroCategoria.value;
    const disponibilidad = filtroStock.value;
    const criterio = ordenProductos.value;


    let productosFiltrados = obtenerProductos();

    // Filtrar por nombre
    if (termino !== "") {
        productosFiltrados = productosFiltrados.filter(producto =>
            producto.nombre.toLowerCase().includes(termino)
        );
    }

    // Filtrar por categoría
    if (categoria !== "") {
        productosFiltrados = productosFiltrados.filter(producto =>
            producto.categoria === categoria
        );
    }

    // Filtrar por disponibilidad
    if (disponibilidad === "disponibles") {
        productosFiltrados = productosFiltrados.filter(producto =>
            producto.stock > 0
        );
    }

    if (disponibilidad === "agotados") {
        productosFiltrados = productosFiltrados.filter(producto =>
            producto.stock === 0
        );
    }

      productosFiltrados = ordenarProductos(
        productosFiltrados,
        criterio
    );


    contadorProductos.textContent =
        `Se encontraron ${productosFiltrados.length} productos`;


    mostrarProductos(productosFiltrados);
}

// Conectar los filtros
inputBusqueda.addEventListener("input", actualizarListado);

filtroCategoria.addEventListener("change", actualizarListado);

filtroStock.addEventListener("change", actualizarListado);



function actualizarInterfaz() {

    actualizarListado();

    const estadisticas = obtenerEstadisticasProductos();

    mostrarEstadisticas(estadisticas);
}



function ordenarProductos(productos, criterio) {

    const copia = [...productos];

    switch (criterio) {

        case "nombre-asc":
            return copia.sort((a, b) =>
                a.nombre.localeCompare(b.nombre)
            );

        case "nombre-desc":
            return copia.sort((a, b) =>
                b.nombre.localeCompare(a.nombre)
            );

        case "precio-asc":
            return copia.sort((a, b) =>
                a.precio - b.precio
            );

        case "precio-desc":
            return copia.sort((a, b) =>
                b.precio - a.precio
            );

        case "stock-asc":
            return copia.sort((a, b) =>
                a.stock - b.stock
            );

        case "stock-desc":
            return copia.sort((a, b) =>
                b.stock - a.stock
            );

        default:
            return copia;
    }
}


ordenProductos.addEventListener("change", actualizarListado);