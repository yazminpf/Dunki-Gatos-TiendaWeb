// --- Manejo de cantidades en el menú ---
document.querySelectorAll('.card').forEach(card => {
  let cantidadEl = card.querySelector('.num');
  let menosBtn = card.querySelector('.menos');
  let masBtn = card.querySelector('.mas');

  if (menosBtn && masBtn) {
    menosBtn.addEventListener('click', () => {
      let valor = parseInt(cantidadEl.textContent);
      if (valor > 1) cantidadEl.textContent = valor - 1;
    });

    masBtn.addEventListener('click', () => {
      let valor = parseInt(cantidadEl.textContent);
      cantidadEl.textContent = valor + 1;
    });
  }
});

// --- Guardar en el carrito ---
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

document.querySelectorAll('.btn-agregar').forEach(btn => {
  btn.addEventListener('click', () => {
    let nombre = btn.dataset.nombre;
    let precio = parseInt(btn.dataset.precio);
    let cantidad = parseInt(btn.parentElement.querySelector('.num').textContent);

    let producto = carrito.find(p => p.nombre === nombre);

    if (producto) {
      producto.cantidad += cantidad;
    } else {
      carrito.push({ nombre, precio, cantidad });
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`${cantidad} ${nombre}(s) agregado(s) al carrito`);
  });
});

// --- Mostrar carrito en comprar.html ---
function formatoPesos(valor) {
  return valor.toLocaleString('es-CO', { style: 'currency', currency: 'COP' });
}

if (document.querySelector('.carrito-items')) {
  let carritoItems = document.querySelector('.carrito-items');
  let totalEl = document.getElementById('total');

  function renderCarrito() {
    carritoItems.innerHTML = "";
    let total = 0;

    carrito.forEach((p, index) => {
      let item = document.createElement('div');
      item.classList.add('item-carrito');
      item.innerHTML = `
        <p>${p.nombre}</p>
        <div class="cantidad">
          <button class="menos" data-index="${index}">-</button>
          <span>${p.cantidad}</span>
          <button class="mas" data-index="${index}">+</button>
        </div>
        <p>${formatoPesos(p.precio * p.cantidad)}</p>
        <button class="eliminar" data-index="${index}">❌</button>
      `;
      carritoItems.appendChild(item);
      total += p.precio * p.cantidad;
    });

    totalEl.textContent = formatoPesos(total);

    // Botón eliminar
    document.querySelectorAll('.eliminar').forEach(btn => {
      btn.addEventListener('click', () => {
        let i = btn.dataset.index;
        carrito.splice(i, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        renderCarrito(); // vuelve a dibujar
      });
    });

    // Botón menos
    document.querySelectorAll('.menos').forEach(btn => {
      btn.addEventListener('click', () => {
        let i = btn.dataset.index;
        if (carrito[i].cantidad > 1) {
          carrito[i].cantidad -= 1;
        }
        localStorage.setItem('carrito', JSON.stringify(carrito));
        renderCarrito();
      });
    });

    // Botón más
    document.querySelectorAll('.mas').forEach(btn => {
      btn.addEventListener('click', () => {
        let i = btn.dataset.index;
        carrito[i].cantidad += 1;
        localStorage.setItem('carrito', JSON.stringify(carrito));
        renderCarrito();
      });
    });
  }
   renderCarrito();
}
 // --- Menú hamburguesa ---
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
          nav.classList.toggle('nav-activo');
        });
}