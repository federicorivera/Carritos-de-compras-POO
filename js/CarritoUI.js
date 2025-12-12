import { Carrito } from "./Carrito.js";
import { Pelicula } from "./Pelicula.js";

export class CarritoUI {
  constructor() {
    this.botones = document.querySelectorAll(".btn-warning");
    this.lista = document.querySelector("#carrito");
    this.footer = document.querySelector("#footer");
    this.carrito = new Carrito();
  }

  iniciar() {
    // Botones Agregar
    this.botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        let peli = new Pelicula(
          btn.dataset.pelicula,
          btn.dataset.pelicula,
          btn.dataset.img,
          Number(btn.dataset.precio)
        );

        this.carrito.agregar(peli);
        this.mostrarCarrito();
      });
    });

    // Delegación para botones Agregar/Quitar del carrito
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-success")) {
        this.carrito.aumentar(e.target.dataset.id);
        this.mostrarCarrito();
      }

      if (e.target.classList.contains("btn-danger")) {
        this.carrito.disminuir(e.target.dataset.id);
        this.mostrarCarrito();
      }
    });
  }

  mostrarCarrito() {
    this.lista.innerHTML = "";

    if (this.carrito.items.length === 0) {
      this.lista.innerHTML = `
        <li class="list-group-item text-center text-warning">
          El carrito está vacío
        </li>
      `;
      this.mostrarFooter();
      return;
    }

    this.carrito.items.forEach((item) => {
      this.lista.innerHTML += `
        <!-- ITEM PRINCIPAL -->
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <img src="${item.imagen}" width="40" class="me-2">
            <strong>${item.nombre}</strong>
          </div>

          <!-- BADGE REDONDEADO -->
          <span class="badge bg-warning text-dark px-3 py-2 rounded-pill">
            ${item.cantidad}
          </span>
        </li>

        <!-- SEGUNDA LÍNEA -->
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <p class="mb-0">Total: $${item.subtotal()}</p>
          <div>
            <button class="btn btn-sm btn-success" data-id="${
              item.id
            }">Agregar</button>
            <button class="btn btn-sm btn-danger ms-2" data-id="${
              item.id
            }">Quitar</button>
          </div>
        </li>
      `;
    });

    this.mostrarFooter();
  }

  mostrarFooter() {
    this.footer.innerHTML = `
    <div class="card mb-5">
      <div class="card-body d-flex justify-content-between align-items-center">
        <p class="lead mb-0">Total: $${this.carrito.total()}</p>
        <button id="btnFin" class="btn btn-outline-primary">Finalizar compra</button>
      </div>
    </div>
  `;

    document.querySelector("#btnFin").addEventListener("click", () => {
      if (this.carrito.items.length === 0) {
        alert("El carrito está vacío.");
        return;
      }

      alert(`Gracias por su compra! Total pagado: $${this.carrito.total()}`);

      this.carrito.items = [];
      this.mostrarCarrito();
    });
  }
}
