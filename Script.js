// 1. Cambiar color de un párrafo al hacer clic en un botón
const parrafo = document.getElementById('parrafo');
const btnColor = document.getElementById('btnColor');

btnColor.addEventListener('click', () => {
  parrafo.style.color = parrafo.style.color === 'red' ? 'blue' : 'red';
});

// 2. Crear un párrafo nuevo dentro de un div
const contenedor = document.getElementById('contenedor');
const btnCrear = document.getElementById('btnCrear');

btnCrear.addEventListener('click', () => {
  const nuevoParrafo = document.createElement('p');
  nuevoParrafo.textContent = 'Nuevo párrafo.';
  contenedor.appendChild(nuevoParrafo);
});

// 3. Eliminar el último elemento de una lista con un botón
const lista = document.getElementById('lista');
const btnEliminar = document.getElementById('btnEliminar');

btnEliminar.addEventListener('click', () => {
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
});

// 4. Cambiar el texto de un título (h1) cuando el ratón pase por encima
const titulo = document.getElementById('titulo');
const textoOriginal = titulo.textContent;

titulo.addEventListener('mouseover', () => {
  titulo.textContent = 'El raton esta encima del titulo';
});

titulo.addEventListener('mouseout', () => {
  titulo.textContent = textoOriginal;
});

// 5. Ocultar y mostrar un div con un botón
const divOculto = document.getElementById('divOculto');
const btnToggle = document.getElementById('btnToggle');

btnToggle.addEventListener('click', () => {
  if (divOculto.style.display === 'none') {
    divOculto.style.display = 'block';
  } else {
    divOculto.style.display = 'none';
  }
});