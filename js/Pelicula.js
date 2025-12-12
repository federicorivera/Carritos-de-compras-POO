export class Pelicula {
  constructor(id, nombre, imagen, precio, cantidad = 1) {
    this.id = id;
    this.nombre = nombre;
    this.imagen = imagen;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  aumentar() {
    this.cantidad++;
  }

  disminuir() {
    this.cantidad--;
  }

  subtotal() {
    return this.cantidad * this.precio;
  }
}
