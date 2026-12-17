/* =========================================
   SORPRESA 08 — 20 DE DICIEMBRE
   Nuestro universo
   ========================================= */

;(() => {
  const DIA_SORPRESA = 20

  const CLAVE_PROGRESO = 'regalo-tenerte-2026'

  const TOTAL_ESTRELLAS = 12

  const SVG_NS = 'http://www.w3.org/2000/svg'

  /* =====================================
       MENSAJE SECRETO
       ===================================== */

  const PALABRAS = [
    'En',
    'todas',
    'las',
    'vidas',
    'y',
    'en',
    'todos',
    'los',
    'universos,',
    'siempre',
    'te',
    'elegiría.'
  ]

  /* =====================================
       POSICIONES DEL CORAZÓN
       ===================================== */

  /*
       Las posiciones están ordenadas
       según el contorno del corazón.

       La numeración del juego será aleatoria.
    */

  const PUNTOS = [
    { x: 180, y: 82 },
    { x: 128, y: 36 },
    { x: 75, y: 30 },
    { x: 34, y: 68 },
    { x: 40, y: 129 },
    { x: 101, y: 194 },
    { x: 180, y: 251 },
    { x: 259, y: 194 },
    { x: 320, y: 129 },
    { x: 326, y: 68 },
    { x: 285, y: 30 },
    { x: 232, y: 36 }
  ]

  /* ESTRELLAS SEÑUELO */

  const SENUELOS = [
    { x: 180, y: 25 },
    { x: 115, y: 113 },
    { x: 245, y: 113 },
    { x: 180, y: 158 },
    { x: 40, y: 230 },
    { x: 320, y: 230 }
  ]

  /* =====================================
       ELEMENTOS DEL DOM
       ===================================== */

  const inicio = document.getElementById('inicio-universo')

  const juego = document.getElementById('juego-universo')

  const final = document.getElementById('final-universo')

  const btnConectar = document.getElementById('btn-conectar')

  const btnReiniciar = document.getElementById('btn-reiniciar-universo')

  const btnDescubrir = document.getElementById('btn-descubrir-universo')

  const tablero = document.getElementById('tablero-universo')

  const contenedorEstrellas = document.getElementById('estrellas-interactivas')

  const svgLineas = document.getElementById('lineas-constelacion')

  const svgBienvenida = document.getElementById('constelacion-bienvenida')

  const svgFinal = document.getElementById('constelacion-final')

  const contador = document.getElementById('contador-estrellas')

  const barra = document.getElementById('relleno-universo')

  const progreso = document.getElementById('progreso-universo')

  const estado = document.getElementById('estado-universo')

  const contenedorPalabras = document.getElementById('palabras-secretas')

  /* =====================================
       ESTADO DEL JUEGO
       ===================================== */

  let numeracion = []

  let encontradas = new Set()

  let lineasDibujadas = new Set()

  let siguienteNumero = 1

  let completado = false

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
       CREAR ELEMENTOS SVG
       ===================================== */

  function crearSVG(tipo, atributos = {}) {
    const elemento = document.createElementNS(SVG_NS, tipo)

    Object.entries(atributos).forEach(([clave, valor]) => {
      elemento.setAttribute(clave, String(valor))
    })

    return elemento
  }

  /* =====================================
       FILTRO DE RESPLANDOR DORADO
       ===================================== */

  function prepararSVG(svg) {
    svg.replaceChildren()

    const defs = crearSVG('defs')

    const filtro = crearSVG('filter', {
      id: `brillo-${svg.id}`,

      x: '-150%',
      y: '-150%',

      width: '400%',
      height: '400%',

      filterUnits: 'objectBoundingBox'
    })

    /*
           Usamos una región de filtro amplia
           para evitar recortes del resplandor.
        */

    filtro.setAttribute('filterUnits', 'userSpaceOnUse')

    filtro.setAttribute('x', '-30')
    filtro.setAttribute('y', '-30')
    filtro.setAttribute('width', '420')
    filtro.setAttribute('height', '340')

    const desenfoque = crearSVG('feGaussianBlur', { stdDeviation: 3.5 })

    filtro.appendChild(desenfoque)

    defs.appendChild(filtro)

    svg.appendChild(defs)
  }

  /* =====================================
       DIBUJAR CONEXIÓN ENTRE DOS ESTRELLAS
       ===================================== */

  function dibujarLinea(svg, puntoA, puntoB, animada) {
    const atributos = {
      x1: puntoA.x,
      y1: puntoA.y,

      x2: puntoB.x,
      y2: puntoB.y
    }

    const resplandor = crearSVG('line', {
      ...atributos,

      stroke: '#FFB648',
      'stroke-width': 6,
      'stroke-linecap': 'round',

      opacity: 0.65,

      filter: `url(#brillo-${svg.id})`
    })

    const linea = crearSVG('line', {
      ...atributos,

      stroke: '#FFE6A0',
      'stroke-width': 1.8,
      'stroke-linecap': 'round'
    })

    if (animada) {
      resplandor.classList.add('linea-resplandor')

      linea.classList.add('linea-estrella')
    }

    svg.append(resplandor, linea)
  }

  /* =====================================
       ESTRELLA DECORATIVA SVG
       ===================================== */

  function dibujarEstrellaSVG(svg, punto) {
    const grupo = crearSVG('g', {
      transform: `translate(${punto.x} ${punto.y})`
    })

    const halo = crearSVG('circle', {
      cx: 0,
      cy: 0,
      r: 9,

      fill: '#FFB648',
      opacity: 0.8,

      filter: `url(#brillo-${svg.id})`
    })

    const estrella = crearSVG('path', {
      d: 'M0 -13 Q2 -2 13 0 Q2 2 0 13 Q-2 2 -13 0 Q-2 -2 0 -13Z',

      fill: '#FFE6A0'
    })

    const centro = crearSVG('circle', {
      cx: 0,
      cy: 0,
      r: 3,

      fill: '#FFFBE6'
    })

    grupo.append(halo, estrella, centro)

    svg.appendChild(grupo)
  }

  /* =====================================
       CONSTELACIÓN COMPLETA DECORATIVA
       ===================================== */

  function dibujarCorazonCompleto(svg) {
    prepararSVG(svg)

    PUNTOS.forEach((punto, indice) => {
      const siguiente = PUNTOS[(indice + 1) % PUNTOS.length]

      dibujarLinea(svg, punto, siguiente, false)
    })

    PUNTOS.forEach((punto) => {
      dibujarEstrellaSVG(svg, punto)
    })
  }

  /* =====================================
       MEZCLAR NUMERACIÓN
       ===================================== */

  function mezclarNumeros() {
    const numeros = Array.from(
      { length: TOTAL_ESTRELLAS },

      (_, indice) => indice + 1
    )

    for (let i = numeros.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))

      ;[numeros[i], numeros[j]] = [numeros[j], numeros[i]]
    }

    return numeros
  }

  /* =====================================
       COMENZAR EL JUEGO
       ===================================== */

  btnConectar.addEventListener('click', () => {
    mostrarPantalla(juego)

    iniciarJuego()
  })

  function iniciarJuego() {
    numeracion = mezclarNumeros()

    encontradas = new Set()

    lineasDibujadas = new Set()

    siguienteNumero = 1

    completado = false

    tablero.classList.remove('completado')

    btnDescubrir.disabled = true

    btnDescubrir.classList.remove('habilitado')

    btnReiniciar.disabled = false

    prepararSVG(svgLineas)

    generarEstrellas()

    generarPalabras()

    actualizarProgreso()

    actualizarEstado('Encuentra la estrella número 1.')
  }

  /* =====================================
       GENERAR ESTRELLAS INTERACTIVAS
       ===================================== */

  function generarEstrellas() {
    contenedorEstrellas.replaceChildren()

    PUNTOS.forEach((punto, indice) => {
      const numero = numeracion[indice]

      const boton = document.createElement('button')

      boton.type = 'button'

      boton.className = 'estrella-interactiva'

      boton.dataset.indice = indice

      boton.style.left = `${(punto.x / 360) * 100}%`

      boton.style.top = `${(punto.y / 280) * 100}%`

      boton.style.animationDelay = `${Math.random() * 3}s`

      boton.setAttribute('aria-label', `Estrella número ${numero}`)

      boton.innerHTML = `

                <span class="simbolo-estrella"
                      aria-hidden="true">✦</span>

                <span class="numero-estrella"
                      aria-hidden="true">${numero}</span>

            `

      boton.addEventListener('click', () => {
        seleccionarEstrella(indice, numero, boton)
      })

      contenedorEstrellas.appendChild(boton)
    })

    /* GENERAR ESTRELLAS SEÑUELO */

    SENUELOS.forEach((punto) => {
      const boton = document.createElement('button')

      boton.type = 'button'

      boton.className = 'estrella-interactiva estrella-senuelo'

      boton.style.left = `${(punto.x / 360) * 100}%`

      boton.style.top = `${(punto.y / 280) * 100}%`

      boton.setAttribute('aria-label', 'Estrella sin número')

      boton.innerHTML = `

                <span class="simbolo-estrella"
                      aria-hidden="true">✦</span>

            `

      boton.addEventListener('click', () => {
        if (completado) return

        mostrarError(
          boton,
          `Esa no es una de nuestras estrellas. Busca la número ${siguienteNumero}.`
        )
      })

      contenedorEstrellas.appendChild(boton)
    })
  }

  /* =====================================
       GENERAR PALABRAS OCULTAS
       ===================================== */

  function generarPalabras() {
    contenedorPalabras.replaceChildren()

    PALABRAS.forEach((palabra, indice) => {
      const elemento = document.createElement('div')

      elemento.className = 'palabra-secreta'

      elemento.id = `palabra-${indice}`

      elemento.textContent = '•••'

      elemento.setAttribute('aria-label', `Palabra ${indice + 1} oculta`)

      contenedorPalabras.appendChild(elemento)
    })
  }

  /* =====================================
       SELECCIONAR UNA ESTRELLA
       ===================================== */

  function seleccionarEstrella(indice, numero, boton) {
    if (completado) return

    if (encontradas.has(indice)) return

    /* ESTRELLA INCORRECTA */

    if (numero !== siguienteNumero) {
      mostrarError(
        boton,

        `Todavía no, mi niña. Busca la estrella número ${siguienteNumero}.`
      )

      return
    }

    /* ESTRELLA CORRECTA */

    encontradas.add(indice)

    boton.classList.remove('incorrecta')

    boton.classList.add('encontrada')

    boton.disabled = true

    revelarPalabra(siguienteNumero - 1)

    siguienteNumero++

    actualizarLineas()

    actualizarProgreso()

    reproducirEstrella(encontradas.size - 1)

    if (encontradas.size === TOTAL_ESTRELLAS) {
      completarConstelacion()
    } else {
      actualizarEstado(
        `¡Muy bien! Encuentra la estrella número ${siguienteNumero}.`
      )
    }
  }

  /* =====================================
       REVELAR PALABRA
       ===================================== */

  function revelarPalabra(indice) {
    const elemento = document.getElementById(`palabra-${indice}`)

    elemento.textContent = PALABRAS[indice]

    elemento.classList.add('revelada')

    elemento.setAttribute(
      'aria-label',

      `Palabra ${indice + 1}: ${PALABRAS[indice]}`
    )
  }

  /* =====================================
       CONECTAR ESTRELLAS
       ===================================== */

  function actualizarLineas() {
    PUNTOS.forEach((punto, indice) => {
      const siguiente = (indice + 1) % PUNTOS.length

      /*
               Solo conectamos dos posiciones
               vecinas del corazón cuando ambas
               han sido descubiertas.
            */

      if (
        encontradas.has(indice) &&
        encontradas.has(siguiente) &&
        !lineasDibujadas.has(indice)
      ) {
        dibujarLinea(
          svgLineas,

          punto,

          PUNTOS[siguiente],

          true
        )

        lineasDibujadas.add(indice)
      }
    })
  }

  /* =====================================
       ACTUALIZAR PROGRESO
       ===================================== */

  function actualizarProgreso() {
    const cantidad = encontradas.size

    contador.textContent = `${cantidad} de 12 estrellas conectadas`

    barra.style.width = `${(cantidad / TOTAL_ESTRELLAS) * 100}%`

    progreso.setAttribute(
      'aria-valuenow',

      String(cantidad)
    )
  }

  /* =====================================
       MENSAJES DE ESTADO
       ===================================== */

  function actualizarEstado(mensaje, clase = '') {
    estado.textContent = mensaje

    estado.className = clase
  }

  function mostrarError(boton, mensaje) {
    actualizarEstado(mensaje, 'error')

    boton.classList.remove('incorrecta')

    void boton.offsetWidth

    boton.classList.add('incorrecta')
  }

  /* =====================================
       COMPLETAR CONSTELACIÓN
       ===================================== */

  function completarConstelacion() {
    completado = true

    tablero.classList.add('completado')

    contenedorEstrellas.querySelectorAll('button').forEach((boton) => {
      boton.disabled = true
    })

    actualizarEstado(
      '¡Has iluminado nuestro universo! ♡',

      'exito'
    )

    btnDescubrir.disabled = false

    btnDescubrir.classList.add('habilitado')

    guardarSorpresa()

    reproducirCelebracion()
  }

  /* =====================================
       REINICIAR CONSTELACIÓN
       ===================================== */

  btnReiniciar.addEventListener('click', () => {
    iniciarJuego()
  })

  /* =====================================
       MOSTRAR CIERRE ROMÁNTICO
       ===================================== */

  btnDescubrir.addEventListener('click', () => {
    if (!completado) return

    mostrarPantalla(final)
  })

  /* =====================================
       SONIDOS CELESTIALES
       ===================================== */

  const NOTAS = [
    523.25, 587.33, 659.25, 783.99, 880.0, 1046.5,

    1174.66, 1318.51, 1567.98, 1318.51, 1046.5, 1567.98
  ]

  function reproducirEstrella(indice) {
    reproducirNotas(
      [NOTAS[indice % NOTAS.length]],

      0.035
    )
  }

  function reproducirCelebracion() {
    reproducirNotas(
      [523.25, 659.25, 783.99, 1046.5],

      0.025
    )
  }

  function reproducirNotas(notas, intensidad) {
    /*
           Los efectos respetan el estado
           de la música ambiental.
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

          const comienzo = ahora + indice * 0.16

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

            comienzo + 0.75
          )

          oscilador.connect(volumen)

          volumen.connect(contexto.destination)

          oscilador.start(comienzo)

          oscilador.stop(comienzo + 0.8)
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
      // El juego funciona también sin sonido.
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

  dibujarCorazonCompleto(svgBienvenida)

  dibujarCorazonCompleto(svgFinal)

  crearParticulas()
})()
