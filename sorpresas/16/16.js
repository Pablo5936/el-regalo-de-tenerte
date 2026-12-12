/* =========================================
   SORPRESA 04 — 16 DE DICIEMBRE
   Rasca y descubre
   ========================================= */

/* CONFIGURACIÓN */

const CLAVE_PROGRESO = 'regalo-tenerte-2026'
const DIA_SORPRESA = 16

const PORCENTAJE_DESCUBRIR = 0.65

const RUTA_TEXTURA = '../../assets/images/textura-dorada.png'

/* =========================================
   LAS SEIS RAZONES
   ========================================= */

const RAZONES = [
  'Por tu fortaleza',

  'Por tu nobleza',

  'Por tu inteligencia',

  'Por tu valentía',

  'Por tu belleza',

  'Por tu ternura'
]

/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const inicioRasca = document.getElementById('inicio-rasca')

const pantallaRasca = document.getElementById('pantalla-rasca')

const pantallaFinal = document.getElementById('pantalla-final-rasca')

const btnComenzar = document.getElementById('btn-comenzar-rasca')

const cuadriculaRasca = document.getElementById('cuadricula-rasca')

const contadorRazones = document.getElementById('contador-razones')

const barraRasca = document.getElementById('barra-rasca')

const rellenoRasca = document.getElementById('relleno-rasca')

const btnMensajeFinal = document.getElementById('btn-mensaje-final')

/* =========================================
   ESTADO DEL JUEGO
   ========================================= */

let descubiertas = 0
let juegoIniciado = false

const texturaDorada = new Image()

texturaDorada.src = RUTA_TEXTURA

/* =========================================
   CAMBIO DE PANTALLAS
   ========================================= */

function mostrarPantalla(pantalla) {
  inicioRasca.hidden = true
  pantallaRasca.hidden = true
  pantallaFinal.hidden = true

  pantalla.hidden = false

  window.scrollTo(0, 0)
}

/* =========================================
   COMENZAR LA EXPERIENCIA
   ========================================= */

btnComenzar.addEventListener('click', () => {
  mostrarPantalla(pantallaRasca)

  if (juegoIniciado) return

  juegoIniciado = true

  generarTarjetas()
})

/* =========================================
   GENERAR LAS SEIS TARJETAS
   ========================================= */

function generarTarjetas() {
  cuadriculaRasca.innerHTML = ''

  RAZONES.forEach((razon, indice) => {
    const tarjeta = document.createElement('article')

    tarjeta.className = 'tarjeta-rasca'

    tarjeta.innerHTML = `

            <span class="esquina superior-izquierda">❧</span>

            <span class="esquina superior-derecha">❧</span>

            <span class="esquina inferior-izquierda">❧</span>

            <span class="esquina inferior-derecha">❧</span>

            <div class="razon-contenido"
                 aria-hidden="true">

                <p class="texto-razon">
                    ${razon}
                </p>

                <div class="corazon-razon">
                    ♡
                </div>

            </div>

            <canvas class="canvas-rasca"
                    tabindex="0"
                    role="button"
                    aria-label="Descubrir razón ${indice + 1}. Rasca o pulsa Enter.">

            </canvas>

        `

    cuadriculaRasca.appendChild(tarjeta)

    configurarCanvas(tarjeta)
  })

  actualizarProgreso()
}

/* =========================================
   CONFIGURACIÓN DE CADA CANVAS
   ========================================= */

function configurarCanvas(tarjeta) {
  const canvas = tarjeta.querySelector('.canvas-rasca')

  const ctx = canvas.getContext('2d', {
    willReadFrequently: true
  })

  if (!ctx) {
    descubrirTarjeta(tarjeta)
    return
  }

  /*
       Resolución fija para conservar
       el rascado al cambiar el tamaño
       de la ventana.
    */

  canvas.width = 480
  canvas.height = 360

  const ancho = canvas.width
  const alto = canvas.height

  let rascando = false
  let ultimoPunto = null
  let punteroActivo = null
  let revelada = false
  let ultimoCalculo = 0

  /* DIBUJAR LA SUPERFICIE DORADA */

  pintarSuperficie(ctx, ancho, alto)

  /* =====================================
       CALCULAR POSICIÓN DEL DEDO O RATÓN
       ===================================== */

  function obtenerPosicion(evento) {
    const rect = canvas.getBoundingClientRect()

    return {
      x: ((evento.clientX - rect.left) * ancho) / rect.width,

      y: ((evento.clientY - rect.top) * alto) / rect.height
    }
  }

  /* =====================================
       BORRAR LA SUPERFICIE DORADA
       ===================================== */

  function rascar(desde, hasta) {
    ctx.save()

    ctx.globalCompositeOperation = 'destination-out'

    ctx.lineWidth = 72
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    ctx.beginPath()

    ctx.moveTo(desde.x, desde.y)
    ctx.lineTo(hasta.x, hasta.y)

    ctx.stroke()

    ctx.beginPath()

    ctx.arc(hasta.x, hasta.y, 36, 0, Math.PI * 2)

    ctx.fill()

    ctx.restore()
  }

  /* =====================================
       CALCULAR PORCENTAJE RASCADO
       ===================================== */

  function comprobarRascado() {
    if (revelada) return

    const pixeles = ctx.getImageData(0, 0, ancho, alto).data

    let transparentes = 0
    let muestras = 0

    /*
           Se analiza una muestra de píxeles
           para reducir el trabajo del móvil.
        */

    for (let i = 3; i < pixeles.length; i += 16) {
      muestras++

      if (pixeles[i] < 128) {
        transparentes++
      }
    }

    const porcentaje = transparentes / muestras

    if (porcentaje >= PORCENTAJE_DESCUBRIR) {
      completarTarjeta()
    }
  }

  /* COMPLETAR LA TARJETA */

  function completarTarjeta() {
    if (revelada) return

    revelada = true
    rascando = false
    ultimoPunto = null

    if (punteroActivo !== null && canvas.hasPointerCapture(punteroActivo)) {
      canvas.releasePointerCapture(punteroActivo)
    }

    punteroActivo = null

    descubrirTarjeta(tarjeta)
  }

  /* =====================================
       EVENTOS TÁCTILES Y DE RATÓN
       ===================================== */

  canvas.addEventListener('pointerdown', (evento) => {
    if (revelada || rascando) return

    if (evento.pointerType === 'mouse' && evento.button !== 0) return

    evento.preventDefault()

    rascando = true

    punteroActivo = evento.pointerId

    canvas.setPointerCapture(evento.pointerId)

    ultimoPunto = obtenerPosicion(evento)

    rascar(ultimoPunto, ultimoPunto)
  })

  canvas.addEventListener('pointermove', (evento) => {
    if (!rascando || revelada || evento.pointerId !== punteroActivo) return

    evento.preventDefault()

    const posicion = obtenerPosicion(evento)

    rascar(ultimoPunto, posicion)

    ultimoPunto = posicion

    /*
           Comprobar el porcentaje cada
           120 milisegundos como máximo.
        */

    const ahora = performance.now()

    if (ahora - ultimoCalculo >= 120) {
      ultimoCalculo = ahora

      comprobarRascado()
    }
  })

  function finalizarRascado(evento) {
    if (evento.pointerId !== punteroActivo) return

    rascando = false
    ultimoPunto = null
    punteroActivo = null

    if (canvas.hasPointerCapture(evento.pointerId)) {
      canvas.releasePointerCapture(evento.pointerId)
    }

    comprobarRascado()
  }

  canvas.addEventListener('pointerup', finalizarRascado)

  canvas.addEventListener('pointercancel', finalizarRascado)

  canvas.addEventListener('lostpointercapture', finalizarRascado)

  /* ACCESIBILIDAD MEDIANTE TECLADO */

  canvas.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault()

      completarTarjeta()
    }
  })
}

/* =========================================
   PINTAR LA SUPERFICIE DORADA
   ========================================= */

function pintarSuperficie(ctx, ancho, alto) {
  ctx.globalCompositeOperation = 'source-over'

  /*
       Base metálica opaca.

       Evita que las zonas transparentes
       de la textura dejen ver el mensaje
       antes de comenzar a rascar.
    */

  const degradado = ctx.createLinearGradient(0, 0, ancho, alto)

  degradado.addColorStop(0, '#B78524')
  degradado.addColorStop(0.25, '#E4B84D')
  degradado.addColorStop(0.5, '#FFD980')
  degradado.addColorStop(0.75, '#B8892B')
  degradado.addColorStop(1, '#D9A83C')

  ctx.fillStyle = degradado

  ctx.fillRect(0, 0, ancho, alto)

  /* TEXTURA METÁLICA */

  if (texturaDorada.complete && texturaDorada.naturalWidth > 0) {
    ctx.drawImage(texturaDorada, 0, 0, ancho, alto)
  } else {
    /* Textura alternativa si no carga el PNG */

    for (let i = 0; i < 3500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? '#FFFFFF18' : '#6F420018'

      ctx.fillRect(
        Math.random() * ancho,
        Math.random() * alto,
        1 + Math.random() * 3,
        1 + Math.random() * 3
      )
    }
  }

  /* CORAZÓN CENTRAL */

  const centroX = ancho / 2
  const centroY = alto / 2

  ctx.save()

  ctx.translate(centroX, centroY)

  ctx.beginPath()

  ctx.moveTo(0, 45)

  ctx.bezierCurveTo(-110, -30, -45, -90, 0, -35)

  ctx.bezierCurveTo(45, -90, 110, -30, 0, 45)

  ctx.strokeStyle = '#FFE5A3'
  ctx.lineWidth = 7

  ctx.shadowColor = '#FFE5A3'
  ctx.shadowBlur = 7

  ctx.stroke()

  ctx.restore()
}

/* =========================================
   DESCUBRIR UNA TARJETA
   ========================================= */

function descubrirTarjeta(tarjeta) {
  if (tarjeta.classList.contains('descubierta')) return

  tarjeta.classList.add('descubierta')

  const canvas = tarjeta.querySelector('.canvas-rasca')

  const contenido = tarjeta.querySelector('.razon-contenido')

  canvas.tabIndex = -1

  if (document.activeElement === canvas) {
    canvas.blur()
  }

  canvas.setAttribute('aria-hidden', 'true')

  contenido.removeAttribute('aria-hidden')

  descubiertas++

  actualizarProgreso()
}

/* =========================================
   ACTUALIZAR CONTADOR Y PROGRESO
   ========================================= */

function actualizarProgreso() {
  const total = RAZONES.length

  const porcentaje = (descubiertas / total) * 100

  contadorRazones.textContent = `${descubiertas} de ${total} razones descubiertas`

  rellenoRasca.style.width = `${porcentaje}%`

  barraRasca.setAttribute('aria-valuenow', descubiertas)

  if (descubiertas === total) {
    btnMensajeFinal.disabled = false

    btnMensajeFinal.classList.add('habilitado')
  }
}

/* =========================================
   MOSTRAR EL MENSAJE FINAL
   ========================================= */

btnMensajeFinal.addEventListener('click', () => {
  if (descubiertas !== RAZONES.length) return

  mostrarPantalla(pantallaFinal)

  guardarSorpresa()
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
