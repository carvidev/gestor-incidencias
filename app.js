const lista = document.querySelector("section");

function pintarIncidencia(incidencia) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add(`prioridad-${incidencia.prioridad}`);

  const titulo = document.createElement("h3");
  titulo.textContent = incidencia.titulo;

  const detalle = document.createElement("p");
  detalle.textContent = `${incidencia.categoria} · Prioridad ${incidencia.prioridad}`;

  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = 'cerrar';

  boton.addEventListener('click', () => {
    const posicion = incidencias.indexOf(incidencia);
    incidencias.splice(posicion, 1);
    localStorage.setItem(CLAVE, JSON.stringify(incidencias));
    tarjeta.remove();
  });
  
  tarjeta.append(titulo, detalle, boton);
  lista.append(tarjeta);
}

//Fomulario
const formulario = document.querySelector('form');
const CLAVE = 'incidencias';
const incidencias = JSON.parse(localStorage.getItem(CLAVE)) ?? [];

incidencias.forEach(pintarIncidencia);

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const datos = new FormData(formulario);
    const incidencia = Object.fromEntries(datos);

    incidencias.push(incidencia);
    localStorage.setItem(CLAVE, JSON.stringify(incidencias));
    pintarIncidencia(incidencia);
    aplicarFiltro();
    formulario.reset();
});

// Filtro
const filtro = document.querySelector('#filtro');

function aplicarFiltro() {
  const tarjetas = document.querySelectorAll('article');

  tarjetas.forEach((tarjeta) => {
    const coincide = tarjeta.classList.contains(`prioridad-${filtro.value}`);
    tarjeta.hidden = filtro.value !== 'todas' && !coincide;
  });
}

filtro.addEventListener('change', aplicarFiltro);