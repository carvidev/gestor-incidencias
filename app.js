const lista = document.querySelector("section");

function pintarIncidencia(incidencia) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add(`prioridad-${incidencia.prioridad}`);

  const titulo = document.createElement("h3");
  titulo.textContent = incidencia.titulo;

  const detalle = document.createElement("p");
  detalle.textContent = `${incidencia.categoria} · Prioridad ${incidencia.prioridad}`;

  tarjeta.append(titulo, detalle);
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
    formulario.reset();
});