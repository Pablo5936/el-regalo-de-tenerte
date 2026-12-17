/* =========================================
   EL REGALO DE TENERTE
   Navidad 2026
   ========================================= */

/* CONFIGURACIÓN */

const CONFIG = {
  anio: 2026,
  mes: 12,
  primerDia: 13,
  ultimoDia: 24,
  zonaHoraria: 'Europe/Madrid',
  modoPrueba: false,
  diaPrueba: 18
}

const CLAVE_PROGRESO = 'regalo-tenerte-2026'

/* ELEMENTOS DEL DOM */

const bienvenida = document.getElementById('bienvenida')
const calendario = document.getElementById('calendario')
const btnComenzar = document.getElementById('btn-comenzar')
const btnInicio = document.getElementById('btn-inicio')
const casillas = document.getElementById('casillas')

const ventana = document.getElementById('ventana-sorpresa')
const contenido = document.getElementById('contenido-sorpresa')
const btnCerrar = document.getElementById('btn-cerrar')

const textoProgreso = document.getElementById('texto-progreso')
const rellenoProgreso = document.getElementById('relleno-progreso')

/* ICONOS */

const ICONOS = {
  candado: `
        <svg viewBox="0 0 24 24"
             stroke-linecap="round"
             stroke-linejoin="round">
            <rect x="5" y="10" width="14"
                  height="11" rx="2"/>
            <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
            <path d="M12 14v3"/>
        </svg>
    `,

  regalo: `
        <svg viewBox="0 0 24 24"
             stroke-linecap="round"
             stroke-linejoin="round">
            <rect x="3" y="8" width="18" height="4" rx="1"/>
            <path d="M5 12v9h14v-9"/>
            <path d="M12 8v13"/>
            <path d="M12 8C3 8 5 0 9 3c2 1 3 5 3 5"/>
            <path d="M12 8c9 0 7-8 3-5-2 1-3 5-3 5"/>
        </svg>
    `,

  corazon: `
        <svg viewBox="0 0 24 24"
             stroke-linecap="round"
             stroke-linejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0
                     L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8
                     L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>
        </svg>
    `
}

/* SORPRESAS */

const SORPRESAS = {
  13: 'Si volviera a conocerte…',
  14: '¿Cuánto sabes de nosotros?',
  15: 'Nuestra historia',
  16: 'Rasca y descubre',
  17: 'Una melodía para ti',
  18: 'Reconstruye nuestro recuerdo',
  19: 'El secreto de nuestro amor',
  20: 'Nuestro universo',
  21: 'Encontrar tu otra mitad',
  22: 'Cierra los ojos y escúchame',
  23: 'Érase una vez, nosotros',
  24: 'Mi mejor regalo eres tú'
}

/* RUTAS DE LAS SORPRESAS TERMINADAS */

const RUTAS_SORPRESAS = {
  13: 'sorpresas/13/13.html',
  14: 'sorpresas/14/14.html',
  15: 'sorpresas/15/15.html',
  16: 'sorpresas/16/16.html',
  17: 'sorpresas/17/17.html',
  18: 'sorpresas/18/18.html',
  19: 'sorpresas/19/19.html',
  20: 'sorpresas/20/20.html',
  21: 'sorpresas/21/21.html'
}

/* ALMACENAMIENTO DEL PROGRESO */

let abiertas = []

try {
  const guardadas = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || '[]')

  if (Array.isArray(guardadas)) {
    abiertas = [...new Set(guardadas)].filter(
      (dia) =>
        Number.isInteger(dia) &&
        dia >= CONFIG.primerDia &&
        dia <= CONFIG.ultimoDia
    )
  }
} catch {
  abiertas = []
}

function guardarProgreso() {
  try {
    localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(abiertas))
  } catch (error) {
    console.warn('No se pudo guardar el progreso.', error)
  }
}

/* CONTROL DE FECHAS */

function obtenerFechaActual() {
  if (CONFIG.modoPrueba) {
    return CONFIG.anio * 10000 + CONFIG.mes * 100 + CONFIG.diaPrueba
  }

  const partes = new Intl.DateTimeFormat('es-ES', {
    timeZone: CONFIG.zonaHoraria,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(new Date())

  const obtener = (tipo) => Number(partes.find((p) => p.type === tipo).value)

  return obtener('year') * 10000 + obtener('month') * 100 + obtener('day')
}

function estaDisponible(dia) {
  const fechaApertura = CONFIG.anio * 10000 + CONFIG.mes * 100 + dia

  return obtenerFechaActual() >= fechaApertura
}

/* TRANSICIÓN ENTRE PANTALLAS */

function mostrarCalendario() {
  bienvenida.hidden = true
  bienvenida.classList.remove('activa')

  calendario.hidden = false
  calendario.classList.add('activa')

  window.scrollTo(0, 0)

  generarCalendario()
  actualizarProgreso()
}

btnComenzar.addEventListener('click', mostrarCalendario)

/* VOLVER A LA PORTADA */

function mostrarBienvenida() {
  calendario.hidden = true
  calendario.classList.remove('activa')

  bienvenida.hidden = false
  bienvenida.classList.add('activa')

  window.scrollTo(0, 0)

  // Limpiar el parámetro de regreso al calendario.

  const url = new URL(window.location.href)

  url.searchParams.delete('calendario')

  window.history.replaceState(null, '', url)
}

btnInicio.addEventListener('click', mostrarBienvenida)

/* REGRESO DIRECTO AL CALENDARIO */

const parametros = new URLSearchParams(window.location.search)

if (parametros.get('calendario') === '1') {
  mostrarCalendario()
}

/* GENERAR LAS DOCE CASILLAS */

function generarCalendario() {
  casillas.innerHTML = ''

  for (let dia = CONFIG.primerDia; dia <= CONFIG.ultimoDia; dia++) {
    const disponible = estaDisponible(dia)
    const abierta = disponible && abiertas.includes(dia)

    const boton = document.createElement('button')

    boton.type = 'button'
    boton.classList.add('casilla')

    if (abierta) {
      boton.classList.add('abierta')
    } else if (disponible) {
      boton.classList.add('disponible')
    } else {
      boton.classList.add('bloqueada')
    }

    if (dia === 24) {
      boton.classList.add('especial')
    }

    let icono = ICONOS.candado

    if (disponible) {
      icono = ICONOS.regalo
    }

    if (abierta) {
      icono = ICONOS.corazon
    }

    boton.setAttribute(
      'aria-label',
      `${dia} de diciembre, ${
        abierta ? 'descubierta' : disponible ? 'disponible' : 'bloqueada'
      }`
    )

    boton.innerHTML = `
            <span class="cinta"></span>

            <div class="interior-casilla">
                <span class="numero-dia">${dia}</span>
                <span class="mes-dia">Diciembre</span>

                <span class="icono-casilla">
                    ${icono}
                </span>
            </div>
        `

    boton.addEventListener('click', () => {
      abrirSorpresa(dia)
    })

    casillas.appendChild(boton)
  }
}

/* ABRIR SORPRESAS */

function abrirSorpresa(dia) {
  // Comprobar si la fecha permite abrir la sorpresa.

  if (!estaDisponible(dia)) {
    contenido.innerHTML = `
            <div style="font-size: 40px; color: #FFD58A;">
                ♡
            </div>

            <h2>${dia} de diciembre</h2>

            <br>

            <p>
                Los mejores regalos merecen
                un poquito de espera.
            </p>

            <br>

            <p>
                Vuelve el ${dia} de diciembre
                para descubrir tu sorpresa.
            </p>
        `

    ventana.showModal()
    return
  }

  // Abrir la página de la sorpresa terminada.

  if (RUTAS_SORPRESAS[dia]) {
    window.location.href = RUTAS_SORPRESAS[dia]
    return
  }

  // Contenido provisional para sorpresas pendientes.

  contenido.innerHTML = `
        <p style="color: #C5A46D;">
            ${dia} DE DICIEMBRE
        </p>

        <br>

        <h2>${SORPRESAS[dia]}</h2>

        <br>

        <div style="font-size: 45px; color: #FFD58A;">
            ♡
        </div>

        <br>

        <p>
            Aquí aparecerá tu sorpresa especial.
        </p>
    `

  ventana.showModal()
}

/* CERRAR VENTANA */

btnCerrar.addEventListener('click', () => {
  ventana.close()
})

ventana.addEventListener('click', (evento) => {
  if (evento.target !== ventana) return

  const rect = ventana.getBoundingClientRect()

  const fuera =
    evento.clientX < rect.left ||
    evento.clientX > rect.right ||
    evento.clientY < rect.top ||
    evento.clientY > rect.bottom

  if (fuera) {
    ventana.close()
  }
})

/* BARRA DE PROGRESO */

function actualizarProgreso() {
  const total = CONFIG.ultimoDia - CONFIG.primerDia + 1

  const cantidad = abiertas.filter((dia) => estaDisponible(dia)).length

  const porcentaje = (cantidad / total) * 100

  textoProgreso.textContent = `${cantidad} de ${total} sorpresas descubiertas`

  rellenoProgreso.style.width = `${porcentaje}%`

  document
    .querySelector('.barra-progreso')
    .setAttribute('aria-valuenow', cantidad)
}

/* PARTÍCULAS DORADAS */

function crearParticulas() {
  const contenedor = document.getElementById('particulas')

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  for (let i = 0; i < 22; i++) {
    const particula = document.createElement('span')

    particula.classList.add('particula')

    particula.style.left = `${Math.random() * 100}%`

    particula.style.animationDuration = `${8 + Math.random() * 12}s`

    particula.style.animationDelay = `${Math.random() * -15}s`

    const tamano = 2 + Math.random() * 2

    particula.style.width = `${tamano}px`
    particula.style.height = `${tamano}px`

    contenedor.appendChild(particula)
  }
}

/* ACTUALIZACIÓN AUTOMÁTICA DE FECHA */

let ultimaFecha = obtenerFechaActual()

setInterval(() => {
  const fechaActual = obtenerFechaActual()

  if (fechaActual !== ultimaFecha) {
    ultimaFecha = fechaActual

    generarCalendario()
    actualizarProgreso()
  }
}, 1000)

/* INICIALIZACIÓN */

generarCalendario()
actualizarProgreso()
crearParticulas()
