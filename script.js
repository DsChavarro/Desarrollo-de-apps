// 1. Seleccionar elementos del DOM
const input = document.getElementById('inputProducto');
const boton = document.getElementById('btnAgregar');
const lista = document.getElementById('listaCompras');
const contador = document.getElementById('contador');

// 2. Función para actualizar el contador de productos
function actualizarContador() {
  const total = lista.children.length;
  contador.textContent = `${total} producto${total !== 1 ? 's' : ''}`;
}

// 3. Evento de clic en el botón "Agregar"
boton.addEventListener('click', function () {
  const textoProducto = input.value.trim();

  // No agregar productos vacíos
  if (textoProducto === '') {
    return;
  }

  // 4. Crear el elemento <li> del producto
  const nuevoProducto = document.createElement('li');

  const textoSpan = document.createElement('span');
  textoSpan.textContent = textoProducto;

  const botonEliminar = document.createElement('button');
  botonEliminar.textContent = '🗑️';
  botonEliminar.classList.add('btn-eliminar');

  // 5. Marcar como comprado al hacer clic en el producto
  nuevoProducto.addEventListener('click', function () {
    nuevoProducto.classList.toggle('comprado');
  });

  // 6. Eliminar producto (sin marcarlo como comprado)
  botonEliminar.addEventListener('click', function (evento) {
    evento.stopPropagation();
    nuevoProducto.remove();
    actualizarContador();
  });

  // 7. Insertar los elementos en el DOM
  nuevoProducto.appendChild(textoSpan);
  nuevoProducto.appendChild(botonEliminar);
  lista.appendChild(nuevoProducto);

  actualizarContador();

  // 8. Limpiar el input
  input.value = '';
  input.focus();
});

// 9. Permitir agregar con la tecla Enter
input.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter') {
    boton.click();
  }
});
