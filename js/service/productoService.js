import { productos } from "../data/productos.js";
import { guardarProductos } from "../data/productosStorage.js";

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

    // Validar nombre
    if (typeof producto.nombre !== "string" || producto.nombre.trim() === "") {
        return {
            exito: false,
            mensaje: "El nombre es obligatorio"
        };
    }

    // Validar categoría
    const categoriasPermitidas = [
        "Perifericos",
        "Monitores",
        "Audio"
    ];

    if (!categoriasPermitidas.includes(producto.categoria)) {
        return {
            exito: false,
            mensaje: "La categoría no es válida"
        };
    }

    // Validar precio
    if (!Number.isFinite(producto.precio) || producto.precio <= 0) {
        return {
            exito: false,
            mensaje: "El precio debe ser mayor que cero"
        };
    }

    // Validar stock
    if (!Number.isInteger(producto.stock) || producto.stock < 0) {
        return {
            exito: false,
            mensaje: "El stock debe ser un número entero igual o mayor que cero"
        };
    }

    // Generar identificador
    const siguienteId = Math.max(
        ...productos.map(productoActual => productoActual.id),
        0
    ) + 1;

    const nuevoProducto = {
        ...producto,
        id: siguienteId,
        nombre: producto.nombre.trim()
    };

    productos.push(nuevoProducto);
    guardarProductos(productos);

    return {
        exito: true,
        mensaje: "Producto registrado correctamente",
        producto: nuevoProducto
    };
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
        ...nuevosDatos,
        id: productos[indice].id
    };

    guardarProductos(productos);


    return true;
}


export function eliminarProducto(id) {

    const indice = productos.findIndex(
        producto => producto.id === id
    );

    if (indice === -1) {
        return {
            exito: false,
            mensaje: "No se encontró el producto"
        };
    }

    const productoEliminado = productos[indice];

    productos.splice(indice, 1);

    const guardado = guardarProductos(productos);

    if (!guardado) {

        productos.splice(indice, 0, productoEliminado);

        return {
            exito: false,
            mensaje: "No se pudo guardar la eliminación"
        };
    }

    return {
        exito: true,
        mensaje: "Producto eliminado correctamente"
    };
}


export function filtrarProductosPorStock() {
    return productos.filter(producto => producto.stock > 0);
}


export function filtrarProductosSinStock() {
    return productos.filter(producto => producto.stock === 0);
}



export function buscarProductosPorNombre(nombre) {

    const termino = nombre.toLowerCase().trim();

    return productos.filter(producto =>
        producto.nombre.toLowerCase().includes(termino)
    );

}



export function obtenerEstadisticasProductos() {

    const totalProductos = productos.length;

    const productosDisponibles = productos.filter(producto =>
        producto.stock > 0
    ).length;

    const productosAgotados = productos.filter(producto =>
        producto.stock === 0
    ).length;

    const valorInventario = productos.reduce((total, producto) => {
        return total + (producto.precio * producto.stock);
    }, 0);

    return {
        totalProductos,
        productosDisponibles,
        productosAgotados,
        valorInventario
    };
}