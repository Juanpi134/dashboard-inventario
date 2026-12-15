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


export function crearProducto(producto) {
    const existeProducto = productos.some(
        productoActual => productoActual.id === producto.id
    );

    if (existeProducto) {
        return false;
    }

    productos.push(producto);

    return true;
}



export function modificarProducto(id, nuevosDatos) {
    const indice = productos.findIndex(
        producto => producto.id === id
    );

    if (indice === -1) {
        return false;
    }

    productos[indice] = {
        ...productos[indice],
        ...nuevosDatos
    };

    return true;
}



export function eliminarProducto(id) {
    const indice = productos.findIndex(
        producto => producto.id === id
    );

    if (indice === -1) {
        return false;
    }

    productos.splice(indice, 1);

    return true;
}