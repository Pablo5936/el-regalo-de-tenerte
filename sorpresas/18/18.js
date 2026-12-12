/* =========================================
   SORPRESA 06 — 18 DE DICIEMBRE
   Reconstruye nuestro recuerdo
   ========================================= */

/* CONFIGURACIÓN */

const CLAVE_PROGRESO = 'regalo-tenerte-2026'

const CLAVE_MEJOR_RESULTADO = 'regalo-tenerte-mejor-rompecabezas-18'

const DIA_SORPRESA = 18

const TOTAL_PIEZAS = 9
const COLUMNAS = 3

const RUTA_FOTO = '../../assets/images/foto-rompecabezas.jpeg'

/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const inicioRompecabezas = document.getElementById('inicio-rompecabezas')

const pantallaRompecabezas = document.getElementById('pantalla-rompecabezas')

const finalRompecabezas = document.getElementById('final-rompecabezas')

const tablero = document.getElementById('tablero-rompecabezas')

const btnComenzar = document.getElementById('btn-comenzar')

const btnMezclar = document.getElementById('btn-mezclar')

const btnVistaPrevia = document.getElementById('btn-vista-previa')

const btnFinalizar = document.getElementById('btn-finalizar')

const contadorMovimientos = document.getElementById('contador-movimientos')

const mejorResultadoTexto = document.getElementById('mejor-resultado')

const estadoRompecabezas = document.getElementById('estado-rompecabezas')

const resultadoFinal = document.getElementById('resultado-final')

const visor = document.getElementById('visor-rompecabezas')

const btnCerrarVisor = document.getElementById('btn-cerrar-visor')

const btnContinuarJuego = document.getElementById('btn-continuar-juego')

/* =========================================
   ESTADO DEL JUEGO
   ========================================= */

let piezas = []

let seleccionada = null

let movimientos = 0

let resuelto = false

let mejorResultado = obtenerMejorResultado()

/* =========================================
   CARGAR FOTOGRAFÍA ORIGINAL
   ========================================= */

const fotografia = new Image()

fotografia.addEventListener('load', () => {
  tablero.style.aspectRatio = `${fotografia.naturalWidth} / ${fotografia.naturalHeight}`

  btnComenzar.disabled = false
})

fotografia.addEventListener('error', () => {
  btnComenzar.disabled = true

  btnComenzar.textContent = 'No se pudo cargar la fotografía'

  console.warn('Comprueba la ruta:', RUTA_FOTO)
})

btnComenzar.disabled = true

fotografia.src = RUTA_FOTO

/* =========================================
   CAMBIO DE PANTALLAS
   ========================================= */

function mostrarPantalla(pantalla) {
  inicioRompecabezas.hidden = true

  pantallaRompecabezas.hidden = true

  finalRompecabezas.hidden = true

  pantalla.hidden = false

  window.scrollTo(0, 0)
}

/* =========================================
   COMENZAR EL JUEGO
   ========================================= */

btnComenzar.addEventListener('click', () => {
  mostrarPantalla(pantallaRompecabezas)

  iniciarJuego()
})

/* =========================================
   MEZCLA ALEATORIA DE FISHER-YATES
   ========================================= */

function mezclarPiezas(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[array[i], array[j]] = [array[j], array[i]]
  }

  return array
}

/* =========================================
   INICIAR O REINICIAR EL ROMPECABEZAS
   ========================================= */

function iniciarJuego() {
  piezas = Array.from({ length: TOTAL_PIEZAS }, (_, indice) => indice)

  /*
       Evitar que el juego comience
       con la fotografía ya resuelta.
    */

  do {
    mezclarPiezas(piezas)
  } while (comprobarOrden())

  seleccionada = null

  movimientos = 0

  resuelto = false

  tablero.classList.remove('resuelto')

  btnFinalizar.disabled = true

  btnFinalizar.classList.remove('habilitado')

  estadoRompecabezas.textContent = 'Selecciona la primera pieza.'

  generarTablero()

  actualizarEstadisticas()
}

/* =========================================
   GENERAR LAS NUEVE PIEZAS
   ========================================= */

function generarTablero() {
  tablero.innerHTML = ''

  piezas.forEach((valor, posicion) => {
    const pieza = document.createElement('button')

    pieza.type = 'button'

    pieza.className = 'pieza-rompecabezas'

    pieza.dataset.posicion = posicion

    pieza.setAttribute(
      'aria-label',
      `Seleccionar pieza de la posición ${posicion + 1}`
    )

    pieza.setAttribute('aria-pressed', 'false')

    /*
           Cada pieza utiliza una sección
           diferente de la imagen original.
        */

    const columna = valor % COLUMNAS

    const fila = Math.floor(valor / COLUMNAS)

    pieza.style.backgroundPosition = `${columna * 50}% ${fila * 50}%`

    pieza.addEventListener('click', () => {
      seleccionarPieza(posicion)
    })

    tablero.appendChild(pieza)
  })
}

/* =========================================
   SELECCIONAR E INTERCAMBIAR PIEZAS
   ========================================= */

function seleccionarPieza(posicion) {
  if (resuelto) return

  const elementos = tablero.querySelectorAll('.pieza-rompecabezas')

  /* PRIMERA SELECCIÓN */

  if (seleccionada === null) {
    seleccionada = posicion

    elementos[posicion].classList.add('seleccionada')

    elementos[posicion].setAttribute('aria-pressed', 'true')

    estadoRompecabezas.textContent = 'Ahora selecciona otra pieza.'

    return
  }

  /* CANCELAR SELECCIÓN */

  if (seleccionada === posicion) {
    elementos[posicion].classList.remove('seleccionada')

    elementos[posicion].setAttribute('aria-pressed', 'false')

    seleccionada = null

    estadoRompecabezas.textContent = 'Selecciona la primera pieza.'

    return
  }

  /* INTERCAMBIAR LAS DOS PIEZAS */

  const primera = seleccionada

  ;[piezas[primera], piezas[posicion]] = [piezas[posicion], piezas[primera]]

  movimientos++

  seleccionada = null

  generarTablero()

  actualizarEstadisticas()

  const nuevasPiezas = tablero.querySelectorAll('.pieza-rompecabezas')

  nuevasPiezas[primera].classList.add('intercambiada')

  nuevasPiezas[posicion].classList.add('intercambiada')

  estadoRompecabezas.textContent = 'Selecciona la siguiente pieza.'

  /* COMPROBAR SI EL JUEGO HA TERMINADO */

  if (comprobarOrden()) {
    completarRompecabezas()
  } else {
    nuevasPiezas[posicion].focus({
      preventScroll: true
    })
  }
}

/* =========================================
   COMPROBAR EL ORDEN CORRECTO
   ========================================= */

function comprobarOrden() {
  return piezas.every((valor, indice) => valor === indice)
}

/* =========================================
   ROMPECABEZAS COMPLETADO
   ========================================= */

function completarRompecabezas() {
  if (resuelto) return

  resuelto = true

  seleccionada = null

  tablero.classList.add('resuelto')

  tablero.querySelectorAll('.pieza-rompecabezas').forEach((pieza) => {
    pieza.disabled = true

    pieza.classList.remove('seleccionada')
  })

  estadoRompecabezas.textContent = '¡Lo has conseguido! ♡'

  btnFinalizar.disabled = false

  btnFinalizar.classList.add('habilitado')

  guardarMejorResultado()

  guardarSorpresa()

  actualizarEstadisticas()
}

/* =========================================
   ESTADÍSTICAS DEL JUEGO
   ========================================= */

function actualizarEstadisticas() {
  contadorMovimientos.textContent = movimientos

  mejorResultadoTexto.textContent =
    mejorResultado === null ? '—' : mejorResultado
}

/* =========================================
   OBTENER EL MEJOR RESULTADO
   ========================================= */

function obtenerMejorResultado() {
  try {
    const valor = localStorage.getItem(CLAVE_MEJOR_RESULTADO)

    if (valor === null) return null

    const numero = Number(valor)

    if (!Number.isInteger(numero) || numero <= 0) {
      return null
    }

    return numero
  } catch (error) {
    return null
  }
}

/* =========================================
   GUARDAR EL MEJOR RESULTADO
   ========================================= */

function guardarMejorResultado() {
  if (mejorResultado === null || movimientos < mejorResultado) {
    mejorResultado = movimientos

    try {
      localStorage.setItem(CLAVE_MEJOR_RESULTADO, String(mejorResultado))
    } catch (error) {
      console.warn('No se pudo guardar el mejor resultado.', error)
    }
  }
}

/* =========================================
   VOLVER A MEZCLAR
   ========================================= */

btnMezclar.addEventListener('click', () => {
  iniciarJuego()
})

/* =========================================
   VISTA PREVIA DE LA FOTOGRAFÍA
   ========================================= */

btnVistaPrevia.addEventListener('click', () => {
  visor.showModal()
})

btnCerrarVisor.addEventListener('click', () => {
  visor.close()
})

btnContinuarJuego.addEventListener('click', () => {
  visor.close()
})

/* CERRAR TOCANDO FUERA DE LA FOTOGRAFÍA */

visor.addEventListener('click', (evento) => {
  if (evento.target !== visor) return

  const rect = visor.getBoundingClientRect()

  const fuera =
    evento.clientX < rect.left ||
    evento.clientX > rect.right ||
    evento.clientY < rect.top ||
    evento.clientY > rect.bottom

  if (fuera) {
    visor.close()
  }
})

/* =========================================
   MOSTRAR EL CIERRE ROMÁNTICO
   ========================================= */

btnFinalizar.addEventListener('click', () => {
  if (!resuelto) return

  resultadoFinal.textContent = `Has reconstruido nuestro recuerdo en ${movimientos} ${
    movimientos === 1 ? 'movimiento' : 'movimientos'
  }.`

  mostrarPantalla(finalRompecabezas)
})

/* =========================================
   GUARDAR PROGRESO DEL CALENDARIO
   ========================================= */

function guardarSorpresa() {
  try {
    let abiertas = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || '[]')

    if (!Array.isArray(abiertas)) {
      abiertas = []
    }

    if (!abiertas.includes(DIA_SORPRESA)) {
      abiertas.push(DIA_SORPRESA)

      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(abiertas))
    }
  } catch (error) {
    console.warn('No se pudo guardar el progreso.', error)
  }
}

/* =========================================
   PARTÍCULAS DORADAS
   ========================================= */

function crearParticulas() {
  const contenedor = document.getElementById('particulas')

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  for (let i = 0; i < 22; i++) {
    const particula = document.createElement('span')

    particula.className = 'particula'

    particula.style.left = `${Math.random() * 100}%`

    particula.style.animationDuration = `${8 + Math.random() * 12}s`

    particula.style.animationDelay = `${Math.random() * -15}s`

    const tamano = 2 + Math.random() * 2

    particula.style.width = `${tamano}px`

    particula.style.height = `${tamano}px`

    contenedor.appendChild(particula)
  }
}

/* =========================================
   INICIALIZACIÓN
   ========================================= */

crearParticulas()

actualizarEstadisticas()
