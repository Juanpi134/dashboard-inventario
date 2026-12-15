import {productos} from './data/productos.js'

import {obtenerProductos, buscarProductoPorId, filtrarProductosPorCategoria, crearProducto, modificarProducto, eliminarProducto} from "./service/productoService.js";

import { mostrarProductos } from './ui/productUi.js';

const tabla = document.querySelector("#productos-tabla");

const formulario = document.querySelector("#producto-form");

const mensajeFormulario = document.querySelector("#mensaje-formulario");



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
    precio:60000,
    stock:15
})


//obtener productos nuevamente
console.log(obtenerProductos())


//eliminar producto
eliminarProducto(2);


//obtenemos los productos nuevamente
console.log(obtenerProductos())



mostrarProductos(productos);



tabla.addEventListener("click", function(event) {

    if (event.target.classList.contains("btn-eliminar")) {

        const id = Number(event.target.dataset.id);

        eliminarProducto(id);

        mostrarProductos(obtenerProductos());
    }

});



// Escuchar envío del formulario
formulario.addEventListener("submit", function(event) {

    event.preventDefault();
 

    const datosFormulario = new FormData(formulario);

    const producto = {
        nombre: datosFormulario.get("nombre"),
        categoria: datosFormulario.get("categoria"),
        precio: Number(datosFormulario.get("precio")),
        stock: Number(datosFormulario.get("stock"))
    };

    const resultado = crearProducto(producto);

    mensajeFormulario.textContent = resultado.mensaje;

    if (!resultado.exito) {
        return;
    }

    mostrarProductos(obtenerProductos());

    formulario.reset();


});



