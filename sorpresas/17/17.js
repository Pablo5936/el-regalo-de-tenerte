/* =========================================
   SORPRESA 05 — 17 DE DICIEMBRE
   Una melodía para ti
   ========================================= */

/* CONFIGURACIÓN */

const CLAVE_PROGRESO = 'regalo-tenerte-2026'
const DIA_SORPRESA = 17

/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const inicioMelodia = document.getElementById('inicio-melodia')

const pantallaMelodia = document.getElementById('pantalla-melodia')

const btnComenzar = document.getElementById('btn-comenzar-melodia')

const audio = document.getElementById('audio-melodia')

const discoVinilo = document.getElementById('disco-vinilo')

const btnReproducir = document.getElementById('btn-reproducir')

const btnReiniciar = document.getElementById('btn-reiniciar')

const btnAdelantar = document.getElementById('btn-adelantar')

const iconoPlay = document.getElementById('icono-play')

const iconoPausa = document.getElementById('icono-pausa')

const barraMusical = document.getElementById('barra-musical')

const tiempoActual = document.getElementById('tiempo-actual')

const tiempoTotal = document.getElementById('tiempo-total')

const estadoAudio = document.getElementById('estado-audio')

/* =========================================
   COMENZAR LA EXPERIENCIA
   ========================================= */

btnComenzar.addEventListener('click', () => {
  inicioMelodia.hidden = true
  pantallaMelodia.hidden = false

  window.scrollTo(0, 0)

  /*
       La reproducción se inicia mediante
       una interacción directa del usuario.

       Esto es importante para Safari
       en el iPhone.
    */

  reproducirCancion()
})

/* =========================================
   REPRODUCIR LA CANCIÓN
   ========================================= */

async function reproducirCancion() {
  try {
    estadoAudio.hidden = true

    if (audio.ended) {
      audio.currentTime = 0
    }

    await audio.play()
  } catch (error) {
    estadoAudio.textContent =
      'No se pudo iniciar la canción. Pulsa reproducir para intentarlo nuevamente.'

    estadoAudio.hidden = false

    actualizarEstadoReproductor()

    console.warn('No se pudo reproducir el audio.', error)
  }
}

/* =========================================
   REPRODUCIR Y PAUSAR
   ========================================= */

btnReproducir.addEventListener('click', () => {
  if (audio.paused || audio.ended) {
    reproducirCancion()
  } else {
    audio.pause()
  }
})

/* =========================================
   EVENTOS DE REPRODUCCIÓN
   ========================================= */

audio.addEventListener('playing', () => {
  discoVinilo.classList.add('reproduciendo')

  estadoAudio.hidden = true

  actualizarEstadoReproductor()

  guardarSorpresa()
})

audio.addEventListener('pause', () => {
  discoVinilo.classList.remove('reproduciendo')

  actualizarEstadoReproductor()
})

/* DETENER EL VINILO SI EL AUDIO ESTÁ CARGANDO */

audio.addEventListener('waiting', () => {
  discoVinilo.classList.remove('reproduciendo')
})

audio.addEventListener('seeking', () => {
  discoVinilo.classList.remove('reproduciendo')
})

/* CUANDO TERMINA LA CANCIÓN */

audio.addEventListener('ended', () => {
  discoVinilo.classList.remove('reproduciendo')

  actualizarEstadoReproductor()

  actualizarProgresoMusical()
})

/* =========================================
   ACTUALIZAR LOS ICONOS
   ========================================= */

function actualizarEstadoReproductor() {
  const reproduciendo = !audio.paused && !audio.ended

  iconoPlay.hidden = reproduciendo

  iconoPausa.hidden = !reproduciendo

  btnReproducir.setAttribute(
    'aria-label',
    reproduciendo ? 'Pausar canción' : 'Reproducir canción'
  )
}

/* =========================================
   REINICIAR LA CANCIÓN
   ========================================= */

btnReiniciar.addEventListener('click', () => {
  if (!Number.isFinite(audio.duration)) return

  audio.currentTime = 0

  actualizarProgresoMusical()
})

/* =========================================
   ADELANTAR DIEZ SEGUNDOS
   ========================================= */

btnAdelantar.addEventListener('click', () => {
  if (!Number.isFinite(audio.duration)) return

  audio.currentTime = Math.min(audio.currentTime + 10, audio.duration)

  actualizarProgresoMusical()
})

/* =========================================
   FORMATEAR EL TIEMPO
   ========================================= */

function formatearTiempo(segundos) {
  if (!Number.isFinite(segundos)) {
    return '--:--'
  }

  const minutos = Math.floor(segundos / 60)

  const restantes = Math.floor(segundos % 60)

  return `${minutos}:${String(restantes).padStart(2, '0')}`
}

/* =========================================
   ACTUALIZAR LA DURACIÓN
   ========================================= */

function actualizarDuracion() {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return

  tiempoTotal.textContent = formatearTiempo(audio.duration)

  barraMusical.disabled = false

  actualizarProgresoMusical()
}

audio.addEventListener('loadedmetadata', actualizarDuracion)

audio.addEventListener('durationchange', actualizarDuracion)

/* =========================================
   ACTUALIZAR BARRA Y TIEMPO TRANSCURRIDO
   ========================================= */

function actualizarProgresoMusical() {
  tiempoActual.textContent = formatearTiempo(audio.currentTime)

  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return

  const porcentaje = (audio.currentTime / audio.duration) * 100

  barraMusical.value = porcentaje

  barraMusical.style.setProperty('--progreso', `${porcentaje}%`)

  barraMusical.setAttribute(
    'aria-valuetext',
    `${formatearTiempo(audio.currentTime)} de ${formatearTiempo(audio.duration)}`
  )
}

audio.addEventListener('timeupdate', actualizarProgresoMusical)

/* =========================================
   DESPLAZARSE POR LA CANCIÓN
   ========================================= */

barraMusical.addEventListener('input', () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return

  const porcentaje = Number(barraMusical.value)

  audio.currentTime = (porcentaje / 100) * audio.duration

  actualizarProgresoMusical()
})

/* REANUDAR LA ROTACIÓN DESPUÉS DE BUSCAR */

audio.addEventListener('seeked', () => {
  if (!audio.paused && !audio.ended) {
    discoVinilo.classList.add('reproduciendo')
  }
})

/* =========================================
   CONTROL DE ERRORES
   ========================================= */

audio.addEventListener('error', () => {
  discoVinilo.classList.remove('reproduciendo')

  barraMusical.disabled = true

  estadoAudio.textContent = 'No se ha podido cargar la canción.'

  estadoAudio.hidden = false

  actualizarEstadoReproductor()

  console.warn('Comprueba la ruta del archivo MP3:', audio.getAttribute('src'))
})

/* =========================================
   REGRESAR AL CALENDARIO
   ========================================= */

document
  .querySelectorAll('.boton-regreso-calendario, .volver-calendario')
  .forEach((boton) => {
    boton.addEventListener('click', () => {
      audio.pause()
    })
  })

window.addEventListener('pagehide', () => {
  audio.pause()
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

actualizarEstadoReproductor()

actualizarDuracion()
