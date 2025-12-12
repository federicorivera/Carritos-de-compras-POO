export class Carrito {
  constructor() {
    this.items = [];
  }

  agregar(pelicula) {
    const existe = this.items.find((item) => item.id === pelicula.id);

    if (existe) {
      existe.aumentar();
    } else {
      this.items.push(pelicula);
    }
  }

  aumentar(id) {
    this.items = this.items.map((item) => {
      if (item.id === id) item.aumentar();
      return item;
    });
  }

  disminuir(id) {
    this.items = this.items.filter((item) => {
      if (item.id === id) {
        item.disminuir();
        if (item.cantidad === 0) return false;
      }
      return true;
    });
  }

  total() {
    return this.items.reduce((acc, item) => acc + item.subtotal(), 0);
  }
}
