import {productos} from './data/productos.js'

import {obtenerProductos, buscarProductoPorId, filtrarProductosPorCategoria} from "./service/productoService.js";

console.log("Aplicación de inventario iniciada");


//console.log(productos); devuelve un array con tres objetos

console.log(obtenerProductos()); //devuelve un array de objetos 


// buscar producto por id
console.log(buscarProductoPorId(2)); //devuelve un objeto en especifico


// Filtrar por categoría
console.log(filtrarProductosPorCategoria("Perifericos"));