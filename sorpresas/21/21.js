/* =========================================
   SORPRESA 09 — 21 DE DICIEMBRE
   Encontrar tu otra mitad
   ========================================= */

;(() => {
  const DIA_SORPRESA = 21

  const CLAVE_PROGRESO = 'regalo-tenerte-2026'

  /* =====================================
       SÍMBOLOS Y DEDICATORIAS
       ===================================== */

  const PAREJAS = [
    {
      id: 'amor',

      nombre: 'Amor',

      titulo: 'Nuestro amor',

      mensaje: 'El amor más bonito es el que construimos cada día.',

      icono: `
                <path d="M24 42
                         C19 38 4 28 4 16
                         C4 5 18 2 24 13
                         C30 2 44 5 44 16
                         C44 28 29 38 24 42Z"/>
            `
    },

    {
      id: 'confianza',

      nombre: 'Confianza',

      titulo: 'Nuestra confianza',

      mensaje: 'Contigo me siento libre de ser quien realmente soy.',

      icono: `
                <circle cx="16" cy="16" r="10"/>
                <circle cx="16" cy="16" r="3"/>
                <path d="M23 23L42 42
                         M33 33L39 27
                         M37 37L43 31"/>
            `
    },

    {
      id: 'futuro',

      nombre: 'Futuro',

      titulo: 'Nuestro futuro',

      mensaje: 'Me ilusiona todo lo que aún nos queda por vivir.',

      icono: `
                <path d="M24 24
                         C18 10 5 9 4 24
                         C4 39 18 38 24 24
                         C30 10 44 9 44 24
                         C44 39 30 38 24 24Z"/>
            `
    },

    {
      id: 'pasion',

      nombre: 'Pasión',

      titulo: 'Nuestra pasión',

      mensaje:
        'Después de tantos años, sigues despertando algo especial en mí.',

      icono: `
                <path d="M24 28
                         C8 28 7 11 15 10
                         C15 1 32 1 33 10
                         C43 12 38 28 24 28Z"/>

                <path d="M24 28
                         C15 22 14 12 23 11
                         C32 10 33 20 24 22
                         C18 22 20 15 25 16"/>

                <path d="M24 28V45
                         M24 39
                         C12 40 9 33 9 33
                         C17 32 22 34 24 39
                         M24 34
                         C35 35 39 28 39 28
                         C30 27 26 30 24 34"/>
            `
    },

    {
      id: 'musica',

      nombre: 'Complicidad',

      titulo: 'Nuestra complicidad',

      mensaje: 'Eres la melodía que nunca me cansaría de escuchar.',

      icono: `
                <path d="M18 35V9L39 4V30
                         M18 16L39 11"/>

                <ellipse cx="11" cy="36"
                         rx="7" ry="5"
                         transform="rotate(-15 11 36)"
                         fill="currentColor"/>

                <ellipse cx="32" cy="31"
                         rx="7" ry="5"
                         transform="rotate(-15 32 31)"
                         fill="currentColor"/>
            `
    },

    {
      id: 'hogar',

      nombre: 'Hogar',

      titulo: 'Nuestro hogar',

      mensaje: 'Mi hogar no es un lugar, es donde estés tú.',

      icono: `
                <path d="M3 23L24 5L45 23
                         M9 20V43H39V20"/>

                <path d="M24 35
                         C11 27 21 21 24 27
                         C29 20 37 28 24 35Z"
                      fill="currentColor"
                      stroke="none"/>
            `
    }
  ]

  /* =====================================
       ELEMENTOS DEL DOM
       ===================================== */

  const inicio = document.getElementById('inicio-memoria')

  const juego = document.getElementById('juego-memoria')

  const final = document.getElementById('final-memoria')

  const btnIniciar = document.getElementById('btn-iniciar-memoria')

  const btnReiniciar = document.getElementById('btn-reiniciar-memoria')

  const btnFinal = document.getElementById('btn-final-memoria')

  const tablero = document.getElementById('tablero-memoria')

  const contadorParejas = document.getElementById('contador-parejas')

  const contadorIntentos = document.getElementById('contador-intentos')

  const tituloPareja = document.getElementById('titulo-pareja')

  const mensajePareja = document.getElementById('mensaje-pareja')

  const papelDedicatoria = document.getElementById('papel-dedicatoria')

  /* =====================================
       ESTADO DEL JUEGO
       ===================================== */

  let primeraCarta = null

  let segundaCarta = null

  let parejasEncontradas = 0

  let intentos = 0

  let bloqueado = false

  let completado = false

  let temporizador = null

  let contextoAudio = null

  /* =====================================
       CAMBIO DE PANTALLAS
       ===================================== */

  function mostrarPantalla(pantalla) {
    inicio.hidden = true
    juego.hidden = true
    final.hidden = true

    pantalla.hidden = false

    window.scrollTo(0, 0)
  }

  /* =====================================
       MEZCLAR CARTAS
       ===================================== */

  function mezclarCartas() {
    const cartas = [...PAREJAS, ...PAREJAS]

    for (let i = cartas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))

      ;[cartas[i], cartas[j]] = [cartas[j], cartas[i]]
    }

    return cartas
  }

  /* =====================================
       INICIAR JUEGO
       ===================================== */

  function iniciarJuego() {
    clearTimeout(temporizador)

    temporizador = null

    primeraCarta = null

    segundaCarta = null

    parejasEncontradas = 0

    intentos = 0

    bloqueado = false

    completado = false

    tablero.classList.remove('completado')

    btnFinal.disabled = true

    btnFinal.classList.remove('habilitado')

    actualizarContadores()

    restaurarDedicatoria()

    generarCartas()
  }

  /* =====================================
       GENERAR TABLERO
       ===================================== */

  function generarCartas() {
    tablero.replaceChildren()

    const cartas = mezclarCartas()

    cartas.forEach((pareja, indice) => {
      const carta = document.createElement('button')

      carta.type = 'button'

      carta.className = 'carta-memoria'

      carta.dataset.pareja = pareja.id

      carta.dataset.indice = indice

      carta.setAttribute(
        'aria-label',

        `Carta ${indice + 1}, boca abajo`
      )

      carta.setAttribute('aria-pressed', 'false')

      carta.innerHTML = `

                <div class="carta-interior"
                     aria-hidden="true">

                    <div class="cara-carta reverso-carta">
                    </div>

                    <div class="cara-carta anverso-carta">

                        <span class="marca-acierto">✓</span>

                        <div class="simbolo-pareja">

                            <svg viewBox="0 0 48 48"
                                 fill="none"
                                 stroke="currentColor"
                                 stroke-width="2.4"
                                 stroke-linecap="round"
                                 stroke-linejoin="round">

                                ${pareja.icono}

                            </svg>

                        </div>

                        <span class="nombre-pareja">

                            ${pareja.nombre}

                        </span>

                    </div>

                </div>

            `

      carta.addEventListener('click', () => {
        seleccionarCarta(carta, pareja)
      })

      tablero.appendChild(carta)
    })
  }

  /* =====================================
       SELECCIONAR CARTA
       ===================================== */

  function seleccionarCarta(carta, pareja) {
    if (bloqueado || completado) return

    if (carta === primeraCarta) return

    if (carta.classList.contains('encontrada')) {
      return
    }

    if (carta.classList.contains('volteada')) {
      return
    }

    voltearCarta(carta, pareja)

    reproducirNotas([659.25], 0.018)

    /* PRIMERA CARTA */

    if (!primeraCarta) {
      primeraCarta = carta

      return
    }

    /* SEGUNDA CARTA */

    segundaCarta = carta

    bloqueado = true

    intentos++

    actualizarContadores()

    /* COMPROBAR PAREJA */

    if (primeraCarta.dataset.pareja === segundaCarta.dataset.pareja) {
      temporizador = setTimeout(() => {
        confirmarPareja(pareja)
      }, 550)
    } else {
      temporizador = setTimeout(() => {
        mostrarError()
      }, 1050)
    }
  }

  /* =====================================
       VOLTEAR CARTA
       ===================================== */

  function voltearCarta(carta, pareja) {
    carta.classList.add('volteada')

    carta.setAttribute('aria-pressed', 'true')

    carta.setAttribute(
      'aria-label',

      `Carta ${Number(carta.dataset.indice) + 1}: ${pareja.nombre}`
    )
  }

  /* =====================================
       OCULTAR CARTA
       ===================================== */

  function ocultarCarta(carta) {
    carta.classList.remove('volteada', 'incorrecta')

    carta.setAttribute('aria-pressed', 'false')

    carta.setAttribute(
      'aria-label',

      `Carta ${Number(carta.dataset.indice) + 1}, boca abajo`
    )
  }

  /* =====================================
       PAREJA CORRECTA
       ===================================== */

  function confirmarPareja(pareja) {
    if (!primeraCarta || !segundaCarta) {
      return
    }

    ;[primeraCarta, segundaCarta].forEach((carta) => {
      carta.classList.add('encontrada')

      carta.disabled = true

      carta.setAttribute(
        'aria-label',

        `${pareja.nombre}, pareja encontrada`
      )
    })

    parejasEncontradas++

    actualizarContadores()

    mostrarDedicatoria(pareja)

    reproducirNotas(
      [523.25, 659.25, 783.99],

      0.025
    )

    primeraCarta = null

    segundaCarta = null

    bloqueado = false

    temporizador = null

    if (parejasEncontradas === PAREJAS.length) {
      completarJuego()
    }
  }

  /* =====================================
       PAREJA INCORRECTA
       ===================================== */

  function mostrarError() {
    if (!primeraCarta || !segundaCarta) {
      return
    }

    primeraCarta.classList.add('incorrecta')

    segundaCarta.classList.add('incorrecta')

    temporizador = setTimeout(() => {
      ocultarCarta(primeraCarta)

      ocultarCarta(segundaCarta)

      primeraCarta = null

      segundaCarta = null

      /*
               Esperamos a que termine el giro
               antes de permitir nuevas cartas.
            */

      temporizador = setTimeout(() => {
        bloqueado = false

        temporizador = null
      }, 550)
    }, 400)
  }

  /* =====================================
       ACTUALIZAR CONTADORES
       ===================================== */

  function actualizarContadores() {
    contadorParejas.textContent = `${parejasEncontradas} / ${PAREJAS.length}`

    contadorIntentos.textContent = String(intentos)
  }

  /* =====================================
       MOSTRAR DEDICATORIA
       ===================================== */

  function mostrarDedicatoria(pareja) {
    tituloPareja.hidden = false

    tituloPareja.textContent = pareja.titulo

    mensajePareja.textContent = pareja.mensaje

    papelDedicatoria.classList.remove('revelada')

    void papelDedicatoria.offsetWidth

    papelDedicatoria.classList.add('revelada')
  }

  /* =====================================
       RESTAURAR DEDICATORIA INICIAL
       ===================================== */

  function restaurarDedicatoria() {
    tituloPareja.hidden = true

    tituloPareja.textContent = ''

    mensajePareja.textContent =
      'Cada pareja es un pedacito de nuestra historia. ¿Podrás encontrarlos todos?'

    papelDedicatoria.classList.remove('revelada')
  }

  /* =====================================
       COMPLETAR JUEGO
       ===================================== */

  function completarJuego() {
    completado = true

    bloqueado = true

    tablero.classList.add('completado')

    btnFinal.disabled = false

    btnFinal.classList.add('habilitado')

    guardarSorpresa()

    /*
           Conservamos la última dedicatoria
           para que Ana pueda leerla.
        */

    reproducirNotas(
      [523.25, 659.25, 783.99, 1046.5],

      0.025
    )
  }

  /* =====================================
       BOTONES
       ===================================== */

  btnIniciar.addEventListener('click', () => {
    mostrarPantalla(juego)

    iniciarJuego()
  })

  btnReiniciar.addEventListener('click', () => {
    iniciarJuego()
  })

  btnFinal.addEventListener('click', () => {
    if (!completado) return

    mostrarPantalla(final)
  })

  /* =====================================
       EFECTOS SONOROS
       ===================================== */

  function reproducirNotas(notas, intensidad) {
    /*
           Los sonidos del juego respetan
           el control de música ambiental.
        */

    const musica = document.getElementById('musica-fondo')

    if (!musica || musica.paused) return

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext

      if (!AudioContext) return

      if (!contextoAudio) {
        contextoAudio = new AudioContext()
      }

      const contexto = contextoAudio

      const reproducir = () => {
        const ahora = contexto.currentTime

        notas.forEach((frecuencia, indice) => {
          const oscilador = contexto.createOscillator()

          const volumen = contexto.createGain()

          const comienzo = ahora + indice * 0.15

          oscilador.type = 'sine'

          oscilador.frequency.value = frecuencia

          volumen.gain.setValueAtTime(
            0,

            comienzo
          )

          volumen.gain.linearRampToValueAtTime(
            intensidad,

            comienzo + 0.025
          )

          volumen.gain.exponentialRampToValueAtTime(
            0.0001,

            comienzo + 0.65
          )

          oscilador.connect(volumen)

          volumen.connect(contexto.destination)

          oscilador.start(comienzo)

          oscilador.stop(comienzo + 0.7)
        })
      }

      if (contexto.state === 'suspended') {
        contexto
          .resume()

          .then(reproducir)

          .catch(() => {})
      } else {
        reproducir()
      }
    } catch {
      // El juego seguirá funcionando sin sonido.
    }
  }

  /* =====================================
       GUARDAR PROGRESO DEL CALENDARIO
       ===================================== */

  function guardarSorpresa() {
    try {
      let abiertas = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || '[]')

      if (!Array.isArray(abiertas)) {
        abiertas = []
      }

      if (!abiertas.includes(DIA_SORPRESA)) {
        abiertas.push(DIA_SORPRESA)

        localStorage.setItem(
          CLAVE_PROGRESO,

          JSON.stringify(abiertas)
        )
      }
    } catch (error) {
      console.warn(
        'No se pudo guardar el progreso.',

        error
      )
    }
  }

  /* =====================================
       PARTÍCULAS DORADAS
       ===================================== */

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

  /* =====================================
       INICIALIZACIÓN
       ===================================== */

  crearParticulas()
})()
