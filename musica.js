/* =========================================
   EL REGALO DE TENERTE
   Sistema de música ambiental
   ========================================= */

;(() => {
  const CLAVE_ACTIVA = 'regalo-musica-activa'

  const CLAVE_POSICION = 'regalo-musica-posicion'

  const VOLUMEN = 0.25

  const rutaScript = document.currentScript.src

  const RUTA_AUDIO = new URL('assets/audio/musica-ambiental.mp3', rutaScript)
    .href

  /* PREFERENCIAS GUARDADAS */

  function leerPreferencia(clave, valorInicial) {
    try {
      return localStorage.getItem(clave) ?? valorInicial
    } catch {
      return valorInicial
    }
  }

  function guardarPreferencia(clave, valor) {
    try {
      localStorage.setItem(clave, valor)
    } catch {
      // El reproductor seguirá funcionando.
    }
  }

  let musicaActiva = leerPreferencia(CLAVE_ACTIVA, 'false') === 'true'

  let posicionGuardada = Number(leerPreferencia(CLAVE_POSICION, '0')) || 0

  /* EXCLUIR SORPRESAS CON AUDIO PROPIO */

  const musicaSuspendida = document.body.dataset.musica === 'suspendida'

  if (musicaSuspendida) return

  /* REPRODUCTOR */

  let audio = document.getElementById('musica-fondo')

  if (!audio) {
    audio = document.createElement('audio')

    audio.id = 'musica-fondo'

    document.body.appendChild(audio)
  }

  audio.src = RUTA_AUDIO

  audio.loop = true

  audio.preload = 'metadata'

  audio.volume = VOLUMEN

  /* BOTÓN DE MÚSICA */

  let boton = document.getElementById('btn-musica')

  if (!boton) {
    boton = document.createElement('button')

    boton.id = 'btn-musica'

    boton.className = 'boton-musica'
  }

  boton.type = 'button'

  document.body.appendChild(boton)

  /* ICONOS */

  const iconoActivo = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M3 9v6h4l5 4V5L7 9H3"/>

            <path d="M16 9a4 4 0 0 1 0 6"/>

            <path d="M19 6a8 8 0 0 1 0 12"/>

        </svg>
    `

  const iconoPausa = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.5"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="M3 9v6h4l5 4V5L7 9H3"/>

            <path d="m16 9 6 6"/>

            <path d="m22 9-6 6"/>

        </svg>
    `

  /* ACTUALIZAR EL BOTÓN */

  function actualizarBoton() {
    const reproduciendo = !audio.paused

    boton.innerHTML = reproduciendo ? iconoActivo : iconoPausa

    boton.classList.toggle('reproduciendo', reproduciendo)

    boton.setAttribute(
      'aria-label',
      reproduciendo ? 'Pausar música' : 'Activar música'
    )

    boton.setAttribute('aria-pressed', String(reproduciendo))

    boton.title = reproduciendo ? 'Pausar música' : 'Activar música'
  }

  /* RECUPERAR POSICIÓN */

  audio.addEventListener('loadedmetadata', () => {
    if (
      Number.isFinite(posicionGuardada) &&
      posicionGuardada > 0 &&
      posicionGuardada < audio.duration
    ) {
      audio.currentTime = posicionGuardada
    }
  })

  /* GUARDAR POSICIÓN */

  function guardarPosicion() {
    if (audio.readyState > 0 && Number.isFinite(audio.currentTime)) {
      guardarPreferencia(CLAVE_POSICION, String(audio.currentTime))
    }
  }

  /* REPRODUCIR MÚSICA */

  async function reproducirMusica() {
    musicaActiva = true

    guardarPreferencia(CLAVE_ACTIVA, 'true')

    try {
      await audio.play()
    } catch (error) {
      console.info(
        'El navegador requiere una interacción para reproducir música.'
      )
    }

    actualizarBoton()
  }

  /* PAUSAR MÚSICA */

  function pausarMusica() {
    musicaActiva = false

    guardarPreferencia(CLAVE_ACTIVA, 'false')

    guardarPosicion()

    audio.pause()

    actualizarBoton()
  }

  /* CONTROL MANUAL */

  boton.addEventListener('click', () => {
    if (audio.paused) {
      reproducirMusica()
    } else {
      pausarMusica()
    }
  })

  /* SINCRONIZAR ESTADO DEL REPRODUCTOR */

  audio.addEventListener('play', actualizarBoton)

  audio.addEventListener('pause', actualizarBoton)

  audio.addEventListener('error', actualizarBoton)

  /* GUARDAR PROGRESO MUSICAL */

  setInterval(() => {
    if (!audio.paused) {
      guardarPosicion()
    }
  }, 1000)

  window.addEventListener('pagehide', guardarPosicion)

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      guardarPosicion()
    }
  })

  /* RECUPERAR REPRODUCCIÓN TRAS NAVEGAR */

  document.addEventListener('click', (evento) => {
    if (boton.contains(evento.target)) return

    if (musicaActiva && audio.paused) {
      reproducirMusica()
    }
  })

  /* INICIALIZACIÓN */

  actualizarBoton()

  if (musicaActiva) {
    reproducirMusica()
  }
})()
