import { cargarProductos } from "./productosStorage.js";

const productosIniciales = [
    { id: 1, nombre: "Teclado mecánico", categoria: "Perifericos", precio: 45000, stock: 12 },
    { id: 2, nombre: "Monitor Samsung", categoria: "Monitores", precio: 180000, stock: 5 },
    { id: 3, nombre: "Mouse Logitech", categoria: "Perifericos", precio: 25000, stock: 0 },
    { id: 4, nombre: "Auriculares", categoria: "Audio", precio: 35000, stock: 8 }
];

const productosGuardados = cargarProductos();

export const productos = productosGuardados ?? productosIniciales;