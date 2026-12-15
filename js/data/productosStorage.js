const CLAVE_PRODUCTOS = "productos";

export function guardarProductos(productos) {

    const datos = JSON.stringify(productos);

    localStorage.setItem(CLAVE_PRODUCTOS, datos);
}

export function cargarProductos() {

    const datos = localStorage.getItem(CLAVE_PRODUCTOS);

    if (datos === null) {
        return null;
    }

    try {

        const productos = JSON.parse(datos);

        if (!Array.isArray(productos)) {
            return null;
        }

        return productos;

    } catch (error) {

        console.error("No se pudieron recuperar los productos:", error);

        return null;
    }
}