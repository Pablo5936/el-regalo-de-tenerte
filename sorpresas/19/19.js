/* =========================================
   SORPRESA 07 — 19 DE DICIEMBRE
   El secreto de nuestro amor
   ========================================= */

;(() => {
  const DIA_SORPRESA = 19

  const CLAVE_PROGRESO = 'regalo-tenerte-2026'

  const COMBINACION = '1203'

  /* =====================================
       ACERTIJOS DEFINITIVOS
       ===================================== */

  const ACERTIJOS = [
    {
      texto:
        'Cuanto más lo compartimos, más grande se hace. ' +
        'No se puede comprar, pero es nuestro mayor tesoro.',

      respuestas: ['amor', 'el amor', 'nuestro amor'],

      pista: 'Tiene cuatro letras y es lo que siento por ti.',

      digito: 1
    },

    {
      texto:
        'No tiene agujas ni manecillas, pero puede hacer ' +
        'que olvidemos el tiempo cuando estamos juntos.',

      respuestas: ['beso', 'un beso', 'el beso', 'besos', 'los besos'],

      pista: 'Lo hacemos juntando nuestros labios.',

      digito: 2
    },

    {
      texto:
        'Tengo siete letras. Me construyo entre dos personas ' +
        'y soy la base de cualquier relación verdadera.',

      respuestas: ['respeto', 'el respeto', 'respeto mutuo'],

      pista: 'Empieza por R y termina por O.',

      digito: 0
    },

    {
      texto:
        'No necesita palabras para expresar lo que sentimos. ' +
        'Entre besos, caricias y deseo, hace que dos cuerpos ' +
        'se conviertan en uno. Tiene cuatro letras y contigo ' +
        'nunca me canso de practicarlo.',

      respuestas: ['sexo', 'el sexo'],

      pista: 'Empieza por S y termina por O. 🔥',

      digito: 3
    }
  ]

  /* =====================================
       ELEMENTOS DEL DOM
       ===================================== */

  const inicio = document.getElementById('inicio-secreto')

  const juego = document.getElementById('juego-secreto')

  const final = document.getElementById('final-secreto')

  const btnComenzar = document.getElementById('btn-comenzar-secreto')

  const numeroAcertijo = document.getElementById('numero-acertijo')

  const textoAcertijo = document.getElementById('texto-acertijo')

  const formulario = document.getElementById('form-respuesta')

  const respuesta = document.getElementById('respuesta-acertijo')

  const mensajeRespuesta = document.getElementById('mensaje-respuesta')

  const btnPista = document.getElementById('btn-pista')

  const textoPista = document.getElementById('texto-pista')

  const btnSiguiente = document.getElementById('btn-siguiente-acertijo')

  const contador = document.getElementById('contador-acertijos')

  const puntos = document.querySelectorAll('.punto-progreso')

  const tarjetaAcertijo = document.getElementById('tarjeta-acertijo')

  const tarjetaApertura = document.getElementById('tarjeta-apertura')

  const contenedorRuedas = document.getElementById('ruedas-numericas')

  const btnAbrir = document.getElementById('btn-abrir-caja')

  const iconoCandado = document.getElementById('icono-candado')

  const mensajeCombinacion = document.getElementById('mensaje-combinacion')

  const panel = document.querySelector('.panel-combinacion')

  /* =====================================
       ESTADO DEL JUEGO
       ===================================== */

  let indiceActual = 0

  let resueltos = 0

  let acertijoResuelto = false

  let ruedas = [0, 0, 0, 0]

  let cajaAbierta = false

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
       COMENZAR
       ===================================== */

  btnComenzar.addEventListener('click', () => {
    mostrarPantalla(juego)

    mostrarAcertijo()
  })

  /* =====================================
       MOSTRAR ACERTIJO
       ===================================== */

  function mostrarAcertijo() {
    const acertijo = ACERTIJOS[indiceActual]

    acertijoResuelto = false

    numeroAcertijo.textContent = `ACERTIJO ${indiceActual + 1} DE 4`

    textoAcertijo.textContent = acertijo.texto

    respuesta.value = ''

    mensajeRespuesta.textContent = ''

    mensajeRespuesta.className = ''

    formulario.hidden = false

    btnPista.hidden = false

    btnPista.textContent = 'Necesito una pista ♡'

    textoPista.hidden = true

    textoPista.textContent = ''

    btnSiguiente.hidden = true
  }

  /* =====================================
       NORMALIZAR RESPUESTAS
       ===================================== */

  function normalizar(texto) {
    return texto

      .toLowerCase()

      .normalize('NFD')

      .replace(/[\u0300-\u036f]/g, '')

      .replace(/[^a-z0-9\s]/g, '')

      .replace(/\s+/g, ' ')

      .trim()
  }

  /* =====================================
       COMPROBAR RESPUESTA
       ===================================== */

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault()

    if (acertijoResuelto) return

    const acertijo = ACERTIJOS[indiceActual]

    const respuestaUsuario = normalizar(respuesta.value)

    if (!respuestaUsuario) {
      mensajeRespuesta.textContent = 'Escribe una respuesta, mi niña. ♡'

      mensajeRespuesta.className = 'incorrecto'

      return
    }

    const correcta = acertijo.respuestas.some(
      (valor) => normalizar(valor) === respuestaUsuario
    )

    if (correcta) {
      resolverAcertijo()
    } else {
      mensajeRespuesta.textContent =
        'Todavía no, mi niña. Inténtalo otra vez. ♡'

      mensajeRespuesta.className = 'incorrecto'

      respuesta.select()
    }
  })

  /* =====================================
       MOSTRAR PISTA
       ===================================== */

  btnPista.addEventListener('click', () => {
    const acertijo = ACERTIJOS[indiceActual]

    textoPista.textContent = acertijo.pista

    textoPista.hidden = !textoPista.hidden

    btnPista.textContent = textoPista.hidden
      ? 'Necesito una pista ♡'
      : 'Ocultar pista'
  })

  /* =====================================
       RESPUESTA CORRECTA
       ===================================== */

  function resolverAcertijo() {
    acertijoResuelto = true

    const acertijo = ACERTIJOS[indiceActual]

    resueltos++

    const digito = document.getElementById(`digito-${indiceActual}`)

    digito.textContent = acertijo.digito

    digito.classList.add('revelado')

    puntos[indiceActual].classList.add('completo')

    contador.textContent = `${resueltos} de 4 acertijos resueltos`

    respuesta.blur()

    formulario.hidden = true

    btnPista.hidden = true

    textoPista.hidden = true

    mensajeRespuesta.className = 'correcto'

    mensajeRespuesta.textContent =
      indiceActual === 3
        ? `¡Sabía que acertarías este! 🔥 Tu número es el ${acertijo.digito}.`
        : `¡Correcto, mi niña! Has descubierto el número ${acertijo.digito}. ♡`

    btnSiguiente.hidden = false

    btnSiguiente.innerHTML =
      resueltos === ACERTIJOS.length
        ? 'Introducir combinación <span>›</span>'
        : 'Siguiente acertijo <span>›</span>'

    reproducirCampanilla()
  }

  /* =====================================
       SIGUIENTE ACERTIJO
       ===================================== */

  btnSiguiente.addEventListener('click', () => {
    if (!acertijoResuelto) return

    if (resueltos === ACERTIJOS.length) {
      mostrarMecanismo()

      return
    }

    indiceActual++

    mostrarAcertijo()
  })

  /* =====================================
       MOSTRAR MECANISMO DE APERTURA
       ===================================== */

  function mostrarMecanismo() {
    tarjetaAcertijo.hidden = true

    tarjetaApertura.hidden = false

    generarRuedas()

    btnAbrir.disabled = false

    btnAbrir.classList.add('habilitado')

    iconoCandado.textContent = '🔓'

    mensajeCombinacion.textContent =
      'Introduce los cuatro números descubiertos.'
  }

  /* =====================================
       CREAR RUEDAS NUMÉRICAS
       ===================================== */

  function generarRuedas() {
    contenedorRuedas.innerHTML = ''

    ruedas.forEach((valor, indice) => {
      const rueda = document.createElement('div')

      rueda.className = 'rueda-numerica'

      const subir = document.createElement('button')

      subir.type = 'button'

      subir.className = 'btn-rueda'

      subir.textContent = '▲'

      subir.setAttribute('aria-label', `Aumentar dígito ${indice + 1}`)

      const numero = document.createElement('div')

      numero.className = 'valor-rueda'

      numero.id = `rueda-${indice}`

      numero.textContent = valor

      numero.setAttribute('aria-label', `Dígito ${indice + 1}: ${valor}`)

      const bajar = document.createElement('button')

      bajar.type = 'button'

      bajar.className = 'btn-rueda'

      bajar.textContent = '▼'

      bajar.setAttribute('aria-label', `Disminuir dígito ${indice + 1}`)

      subir.addEventListener('click', () => {
        girarRueda(indice, 1)
      })

      bajar.addEventListener('click', () => {
        girarRueda(indice, -1)
      })

      /* DESLIZAMIENTO TÁCTIL */

      let inicioY = null

      numero.addEventListener('pointerdown', (evento) => {
        inicioY = evento.clientY

        numero.setPointerCapture(evento.pointerId)
      })

      numero.addEventListener('pointerup', (evento) => {
        if (inicioY === null) return

        const distancia = inicioY - evento.clientY

        if (Math.abs(distancia) > 18) {
          const pasos = Math.max(1, Math.round(Math.abs(distancia) / 40))

          girarRueda(indice, distancia > 0 ? pasos : -pasos)
        }

        inicioY = null
      })

      numero.addEventListener('pointercancel', () => {
        inicioY = null
      })

      rueda.append(subir, numero, bajar)

      contenedorRuedas.appendChild(rueda)
    })
  }

  /* =====================================
       GIRAR UNA RUEDA
       ===================================== */

  function girarRueda(indice, direccion) {
    if (cajaAbierta) return

    ruedas[indice] = (((ruedas[indice] + direccion) % 10) + 10) % 10

    const elemento = document.getElementById(`rueda-${indice}`)

    elemento.textContent = ruedas[indice]

    elemento.setAttribute(
      'aria-label',
      `Dígito ${indice + 1}: ${ruedas[indice]}`
    )

    mensajeCombinacion.textContent = ''
  }

  /* =====================================
       ABRIR LA CAJA FUERTE
       ===================================== */

  btnAbrir.addEventListener('click', () => {
    if (cajaAbierta) return

    if (resueltos !== ACERTIJOS.length) return

    const codigoIntroducido = ruedas.join('')

    if (codigoIntroducido !== COMBINACION) {
      mensajeCombinacion.textContent =
        'La combinación no es correcta. Revisa los números. ♡'

      panel.classList.remove('error')

      void panel.offsetWidth

      panel.classList.add('error')

      return
    }

    cajaAbierta = true

    btnAbrir.disabled = true

    btnAbrir.classList.remove('habilitado')

    btnAbrir.textContent = '¡Abriendo nuestro secreto! ♡'

    mensajeCombinacion.textContent = '¡Combinación correcta!'

    reproducirCampanilla(true)

    setTimeout(() => {
      guardarSorpresa()

      mostrarPantalla(final)
    }, 800)
  })

  /* =====================================
       EFECTO SONORO
       ===================================== */

  let contextoAudio = null

  function reproducirCampanilla(celebracion = false) {
    /*
           Respetar la preferencia musical
           y el estado real de reproducción.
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
        const notas = celebracion
          ? [523.25, 659.25, 783.99, 1046.5]
          : [659.25, 783.99]

        const ahora = contexto.currentTime

        notas.forEach((frecuencia, indice) => {
          const oscilador = contexto.createOscillator()

          const volumen = contexto.createGain()

          const comienzo = ahora + indice * 0.12

          oscilador.type = 'sine'

          oscilador.frequency.value = frecuencia

          volumen.gain.setValueAtTime(0, comienzo)

          volumen.gain.linearRampToValueAtTime(0.025, comienzo + 0.02)

          volumen.gain.exponentialRampToValueAtTime(0.001, comienzo + 0.5)

          oscilador.connect(volumen)

          volumen.connect(contexto.destination)

          oscilador.start(comienzo)

          oscilador.stop(comienzo + 0.55)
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
       GUARDAR PROGRESO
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
      console.warn('No se pudo guardar el progreso.', error)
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

  crearParticulas()
})()
