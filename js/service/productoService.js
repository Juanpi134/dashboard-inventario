import { productos } from "../data/productos.js";

export function obtenerProductos() {
    return productos;
}

export function buscarProductoPorId(id) {
    return productos.find(producto => producto.id === id) ?? null;
}

export function filtrarProductosPorCategoria(categoria) {
    return productos.filter(producto => producto.categoria === categoria);
}