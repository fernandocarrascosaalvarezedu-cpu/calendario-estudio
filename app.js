const ANIO = 2026;
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
               "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// ---------- Datos ----------
let eventos = JSON.parse(localStorage.getItem("eventos"));

if (!eventos) {
  const viejos = JSON.parse(localStorage.getItem("examenes")) || [];
  eventos = viejos.map(e => ({
    id: Date.now() + Math.random(),
    fecha: e.fecha,
    titulo: e.asignatura,
    tipo: "examen",
    hora: ""
  }));
  guardar();
}

function guardar() {
  localStorage.setItem("eventos", JSON.stringify(eventos));
}

// ---------- Utilidades ----------
function dosCifras(n) {
  return String(n).padStart(2, "0");
}

function fechaTexto(anio, mes, dia) {
  return anio + "-" + dosCifras(mes + 1) + "-" + dosCifras(dia);
}

function eventosDelDia(fecha) {
  return eventos
    .filter(e => e.fecha === fecha)
    .sort((a, b) => (a.hora || "99:99").localeCompare(b.hora || "99:99"));
}

// Festivo y/o día sin clase de una fecha (datos en festivos.js)
function infoDia(fecha) {
  const festivo = FESTIVOS[fecha] || null;
  const noLectivo = SIN_CLASES.find(r => fecha >= r.desde && fecha <= r.hasta) || null;
  return { festivo, noLectivo };
}

// ---------- Estado ----------
const hoy = new Date();
const hoyTexto = fechaTexto(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
let mesActual = hoy.getFullYear() === ANIO ? hoy.getMonth() : 0;
let diaSeleccionado = null;

// ---------- Elementos ----------
const rejilla = document.getElementById("rejilla");
const selMes = document.getElementById("selMes");
const btnPrev = document.getElementById("prev");
const btnNext = document.getElementById("next");
const fondo = document.getElementById("fondo");

document.getElementById("anio").textContent = ANIO;

MESES.forEach((nombre, i) => {
  const opcion = document.createElement("option");
  opcion.value = i;
  opcion.textContent = nombre;
  selMes.appendChild(opcion);
});

// ---------- Calendario ----------
function dibujarMes() {
  selMes.value = mesActual;
  btnPrev.disabled = mesActual === 0;
  btnNext.disabled = mesActual === 11;
  rejilla.innerHTML = "";

  const primerDia = new Date(ANIO, mesActual, 1).getDay();
  const huecos = (primerDia + 6) % 7;
  const diasMes = new Date(ANIO, mesActual + 1, 0).getDate();

  for (let i = 0; i < huecos; i++) {
    const vacio = document.createElement("div");
    vacio.className = "dia vacio";
    rejilla.appendChild(vacio);
  }

  for (let dia = 1; dia <= diasMes; dia++) {
    const fecha = fechaTexto(ANIO, mesActual, dia);
    const info = infoDia(fecha);

    let clases = "dia";
    if (fecha === hoyTexto) clases += " hoy";
    if (info.festivo) clases += " festivo-" + info.festivo.tipo;
    if (info.noLectivo) clases += info.noLectivo.verano ? " verano" : " nolectivo";

    const celda = document.createElement("button");
    celda.className = clases;

    const num = document.createElement("span");
    num.className = "num";
    num.textContent = dia;
    celda.appendChild(num);

    if (info.festivo) {
      const etiqueta = document.createElement("div");
      etiqueta.className = "etiqueta " + info.festivo.tipo;
      etiqueta.textContent = info.festivo.nombre;
      celda.appendChild(etiqueta);
    }

    const marcas = document.createElement("div");
    marcas.className = "marcas";
    eventosDelDia(fecha).forEach(e => {
      const m = document.createElement("div");
      m.className = "marca " + e.tipo;
      m.textContent = e.titulo;
      marcas.appendChild(m);
    });
    celda.appendChild(marcas);

    celda.onclick = () => abrirDia(fecha);
    rejilla.appendChild(celda);
  }
}

btnPrev.onclick = () => { if (mesActual > 0) { mesActual--; dibujarMes(); } };
btnNext.onclick = () => { if (mesActual < 11) { mesActual++; dibujarMes(); } };
selMes.onchange = () => { mesActual = Number(selMes.value); dibujarMes(); };

document.getElementById("btnHoy").onclick = () => {
  mesActual = hoy.getFullYear() === ANIO ? hoy.getMonth() : 0;
  dibujarMes();
};

// ---------- Panel del día ----------
function anadirAviso(contenedor, clase, texto) {
  const aviso = document.createElement("div");
  aviso.className = "aviso " + clase;
  aviso.textContent = texto;
  contenedor.appendChild(aviso);
}

function mostrarAvisos(fecha) {
  const contenedor = document.getElementById("infoDia");
  contenedor.innerHTML = "";
  const info = infoDia(fecha);

  if (info.festivo) {
    const f = info.festivo;
    const etiqueta = f.tipo === "nacional" ? "Festivo nacional: " : "Festivo en Castilla-La Mancha: ";
    const nota = f.nota ? " (" + f.nota + ")" : "";
    anadirAviso(contenedor, f.tipo, etiqueta + f.nombre + nota);
  }

  if (info.noLectivo) {
    anadirAviso(contenedor, info.noLectivo.verano ? "verano" : "nolectivo",
      "Sin clases en institutos: " + info.noLectivo.nombre);
  } else if (info.festivo) {
    anadirAviso(contenedor, "nolectivo", "Sin clases en institutos por ser festivo");
  }
}

function abrirDia(fecha) {
  diaSeleccionado = fecha;
  const [a, m, d] = fecha.split("-").map(Number);
  const nombreDia = new Date(a, m - 1, d).toLocaleDateString("es-ES", {
    weekday: "long", day: "numeric", month: "long"
  });
  document.getElementById("tituloDia").textContent = nombreDia;
  mostrarAvisos(fecha);
  dibujarLista();
  fondo.classList.add("abierto");
}

function cerrarDia() {
  fondo.classList.remove("abierto");
  diaSeleccionado = null;
}

function dibujarLista() {
  const lista = document.getElementById("listaDia");
  lista.innerHTML = "";
  const delDia = eventosDelDia(diaSeleccionado);

  if (delDia.length === 0) {
    const vacio = document.createElement("li");
    vacio.className = "sin-eventos";
    vacio.textContent = "No tienes nada anotado este día";
    lista.appendChild(vacio);
    return;
  }

  delDia.forEach(e => {
    const li = document.createElement("li");
    li.className = "item";

    const punto = document.createElement("span");
    punto.className = "punto " + e.tipo;

    const texto = document.createElement("div");
    texto.className = "texto";
    texto.textContent = e.titulo;
    if (e.hora) {
      const hora = document.createElement("div");
      hora.className = "hora";
      hora.textContent = e.hora;
      texto.appendChild(hora);
    }

    const borrar = document.createElement("button");
    borrar.className = "borrar";
    borrar.textContent = "🗑";
    borrar.setAttribute("aria-label", "Borrar");
    borrar.onclick = () => {
      eventos = eventos.filter(x => x.id !== e.id);
      guardar();
      dibujarLista();
      dibujarMes();
    };

    li.appendChild(punto);
    li.appendChild(texto);
    li.appendChild(borrar);
    lista.appendChild(li);
  });
}

document.getElementById("btnAnadir").onclick = () => {
  const campoTitulo = document.getElementById("titulo");
  const titulo = campoTitulo.value.trim();
  if (titulo === "") return;

  eventos.push({
    id: Date.now() + Math.random(),
    fecha: diaSeleccionado,
    titulo: titulo,
    tipo: document.getElementById("tipo").value,
    hora: document.getElementById("hora").value
  });

  guardar();
  campoTitulo.value = "";
  document.getElementById("hora").value = "";
  dibujarLista();
  dibujarMes();
};

document.getElementById("btnCerrar").onclick = cerrarDia;
fondo.onclick = (ev) => { if (ev.target === fondo) cerrarDia(); };

// ---------- Arranque ----------
dibujarMes();
// Solo en la versión web; en la app Android (Capacitor) no se usa
if ("serviceWorker" in navigator && !window.Capacitor) {
  navigator.serviceWorker.register("sw.js");
}