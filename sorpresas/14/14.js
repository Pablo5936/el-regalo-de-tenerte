/* =========================================
   SORPRESA 02 — 14 DE DICIEMBRE
   ¿Cuánto sabes de nosotros?
   ========================================= */

/* CONFIGURACIÓN */

const CLAVE_PROGRESO = 'regalo-tenerte-2026'
const DIA_SORPRESA = 14

/* =========================================
   PREGUNTAS Y RESPUESTAS
   ========================================= */

const PREGUNTAS = [
  /* PREGUNTA 01 */

  {
    pregunta: '¿Dónde nos conocimos?',

    opciones: [
      'En una reunión de amigos',
      'En la iglesia',
      'En el trabajo',
      'Por redes sociales'
    ],

    correcta: 1,

    mensaje:
      'Quién iba a imaginar que aquel lugar sería el escenario del comienzo de nuestra historia. Si pudiera volver a aquel día, volvería a buscarte entre todas las personas.'
  },

  /* PREGUNTA 02 */

  {
    pregunta: '¿En qué fecha comenzamos nuestra relación?',

    opciones: ['15 de febrero', '21 de marzo', '12 de marzo', '8 de abril'],

    correcta: 2,

    mensaje:
      'El 12 de marzo dejó de ser un día cualquiera en el calendario para convertirse en una de mis fechas favoritas. El día en que comenzamos a escribir nuestra historia juntos.'
  },

  /* PREGUNTA 03 */

  {
    pregunta: '¿Dónde fue nuestro primer beso?',

    opciones: [
      'En un parque',
      'En un coche',
      'En la puerta de tu casa',
      'En unas escaleras'
    ],

    correcta: 3,

    mensaje:
      'Quién diría que unas simples escaleras se convertirían en el escenario de uno de nuestros recuerdos más bonitos. Un lugar cualquiera para el mundo, pero muy especial para nosotros.'
  },

  /* PREGUNTA 04 */

  {
    pregunta: '¿Quién dijo «te amo» primero?',

    opciones: [
      'Ana',
      'Juan',
      'Los dos al mismo tiempo',
      'Ninguno, simplemente nos miramos y lo supimos'
    ],

    correcta: 0,

    mensaje:
      'Tú fuiste la primera en decir esas dos palabras tan bonitas. Y hoy, después de tantos momentos juntos, quiero que sepas que nunca me cansaré de decirte cuánto te amo.'
  },

  /* PREGUNTA 05 */

  {
    pregunta: '¿Cuál fue nuestro primer viaje juntos?',

    opciones: ['Valencia', 'Madrid', 'Sevilla', 'Zaragoza'],

    correcta: 1,

    mensaje:
      'Madrid fue el comienzo de nuestras aventuras juntos. Y desde entonces he comprendido que lo más bonito de viajar no es el destino, sino tenerte a mi lado mientras descubrimos el mundo.'
  },

  /* PREGUNTA 06 */

  {
    pregunta: '¿Cuál fue la primera canción que te dediqué?',

    opciones: [
      'Que me alcance la vida – Sin Bandera',
      'Color esperanza – Diego Torres',
      'Perdidos en la noche – Diego Torres',
      'Llegaste tú – Luis Fonsi y Juan Luis Guerra'
    ],

    correcta: 2,

    mensaje:
      'Hay canciones que escuchamos y canciones que se convierten en recuerdos. Perdidos en la noche siempre tendrá un significado especial para mí, porque fue la primera canción con la que quise expresar lo que sentía por ti.'
  },

  /* PREGUNTA 07 */

  {
    pregunta: '¿Cuál fue el primer regalo que te hice?',

    opciones: [
      'Un bolígrafo',
      'Una pulsera',
      'Una caja de chocolates',
      'Un ramo de flores'
    ],

    correcta: 0,

    mensaje:
      'Nuestro primer regalo fue un bolígrafo. Qué bonita casualidad, porque desde entonces no hemos dejado de escribir juntos una historia que espero que nunca tenga un punto final.'
  },

  /* PREGUNTA 08 */

  {
    pregunta: '¿Cuál fue la primera serie que vimos juntos?',

    opciones: ['La casa de papel', 'El sultán', 'Pasión de gavilanes', 'Elif'],

    correcta: 1,

    mensaje:
      'El sultán fue la primera de muchas historias que hemos disfrutado juntos. Pero, por muchas series que veamos, mi historia favorita siempre será la nuestra.'
  },

  /* PREGUNTA 09 */

  {
    pregunta: '¿Qué país soñamos con visitar juntos?',

    opciones: ['Italia', 'Grecia', 'Egipto', 'Turquía'],

    correcta: 3,

    mensaje:
      'Después de tantos capítulos de El sultán, algún día nos tocará escribir nuestra propia aventura en Turquía. Me hace ilusión imaginar todos los recuerdos que todavía nos quedan por crear juntos.'
  },

  /* PREGUNTA 10 */

  {
    pregunta: '¿Qué es lo que más me gusta de ti?',

    opciones: [
      'Tu sonrisa',
      'Tu sentido del humor',
      'Tu inteligencia',
      'Tu mirada'
    ],

    correcta: 2,

    mensaje:
      'Aunque hay muchísimas cosas que me enamoran de ti, tu inteligencia es una de las que más admiro. Me encanta tu manera de pensar, de entender el mundo y de enseñarme a verlo desde otras perspectivas. No solo estoy enamorado de ti, también admiro profundamente a la mujer que eres.'
  }
]

/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const inicioJuego = document.getElementById('inicio-juego')

const pantallaPreguntas = document.getElementById('pantalla-preguntas')

const pantallaResultado = document.getElementById('pantalla-resultado')

const btnComenzar = document.getElementById('btn-comenzar-juego')

const btnSiguiente = document.getElementById('btn-siguiente')

const btnReiniciar = document.getElementById('btn-reiniciar')

const contadorPregunta = document.getElementById('contador-pregunta')

const rellenoJuego = document.getElementById('relleno-juego')

const barraJuego = document.getElementById('barra-juego')

const textoPregunta = document.getElementById('texto-pregunta')

const opcionesRespuesta = document.getElementById('opciones-respuesta')

const retroalimentacion = document.getElementById('retroalimentacion')

const estadoRespuesta = document.getElementById('estado-respuesta')

const mensajeRespuesta = document.getElementById('mensaje-respuesta')

const textoAciertos = document.getElementById('texto-aciertos')

const textoSiguiente = document.getElementById('texto-siguiente')

const resultadoAciertos = document.getElementById('resultado-aciertos')

const mensajeResultado = document.getElementById('mensaje-resultado')

/* =========================================
   ESTADO DEL JUEGO
   ========================================= */

let preguntaActual = 0
let aciertos = 0
let respondida = false

const LETRAS = ['A', 'B', 'C', 'D']

/* =========================================
   CAMBIO DE PANTALLAS
   ========================================= */

function mostrarPantalla(pantalla) {
  inicioJuego.hidden = true
  pantallaPreguntas.hidden = true
  pantallaResultado.hidden = true

  pantalla.hidden = false

  window.scrollTo(0, 0)
}

/* =========================================
   COMENZAR EL JUEGO
   ========================================= */

function comenzarJuego() {
  preguntaActual = 0
  aciertos = 0
  respondida = false

  mostrarPantalla(pantallaPreguntas)
  mostrarPregunta()
}

btnComenzar.addEventListener('click', comenzarJuego)

/* =========================================
   MOSTRAR PREGUNTAS
   ========================================= */

function mostrarPregunta() {
  const datos = PREGUNTAS[preguntaActual]
  const total = PREGUNTAS.length

  respondida = false

  contadorPregunta.textContent = `Pregunta ${preguntaActual + 1} de ${total}`

  const porcentaje = ((preguntaActual + 1) / total) * 100

  rellenoJuego.style.width = `${porcentaje}%`

  barraJuego.setAttribute('aria-valuenow', preguntaActual + 1)

  textoPregunta.textContent = datos.pregunta

  opcionesRespuesta.innerHTML = ''

  retroalimentacion.hidden = true

  btnSiguiente.disabled = true

  textoSiguiente.textContent =
    preguntaActual === total - 1 ? 'Ver resultado' : 'Siguiente pregunta'

  datos.opciones.forEach((opcion, indice) => {
    const boton = document.createElement('button')

    boton.type = 'button'
    boton.className = 'opcion'

    const letra = document.createElement('span')
    letra.className = 'letra-opcion'
    letra.textContent = LETRAS[indice]

    const texto = document.createElement('span')
    texto.className = 'texto-opcion'
    texto.textContent = opcion

    boton.append(letra, texto)

    boton.addEventListener('click', () => {
      comprobarRespuesta(indice)
    })

    opcionesRespuesta.appendChild(boton)
  })

  actualizarAciertos()

  window.scrollTo(0, 0)
}

/* =========================================
   COMPROBAR RESPUESTA
   ========================================= */

function comprobarRespuesta(indice) {
  if (respondida) return

  respondida = true

  const datos = PREGUNTAS[preguntaActual]

  const botones = opcionesRespuesta.querySelectorAll('.opcion')

  const esCorrecta = indice === datos.correcta

  if (esCorrecta) {
    aciertos++

    estadoRespuesta.textContent = '¡Respuesta correcta! ♡'
  } else {
    estadoRespuesta.textContent = 'Un recuerdo para los dos ♡'
  }

  botones.forEach((boton, posicion) => {
    boton.disabled = true

    if (posicion === datos.correcta) {
      boton.classList.add('correcta')

      boton.setAttribute(
        'aria-label',
        `${datos.opciones[posicion]}, respuesta correcta`
      )
    } else if (posicion === indice) {
      boton.classList.add('incorrecta')

      boton.setAttribute(
        'aria-label',
        `${datos.opciones[posicion]}, respuesta incorrecta`
      )
    } else {
      boton.classList.add('atenuada')
    }
  })

  mensajeRespuesta.textContent = datos.mensaje

  retroalimentacion.hidden = false

  btnSiguiente.disabled = false

  actualizarAciertos()

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  retroalimentacion.scrollIntoView({
    behavior: reducirMovimiento ? 'auto' : 'smooth',
    block: 'nearest'
  })
}

/* =========================================
   ACTUALIZAR CONTADOR
   ========================================= */

function actualizarAciertos() {
  textoAciertos.textContent =
    aciertos === 1 ? '1 acierto' : `${aciertos} aciertos`
}

/* =========================================
   SIGUIENTE PREGUNTA
   ========================================= */

btnSiguiente.addEventListener('click', () => {
  if (!respondida) return

  if (preguntaActual < PREGUNTAS.length - 1) {
    preguntaActual++
    mostrarPregunta()
  } else {
    finalizarJuego()
  }
})

/* =========================================
   RESULTADOS FINALES
   ========================================= */

function finalizarJuego() {
  resultadoAciertos.textContent = aciertos

  if (aciertos === 10) {
    mensajeResultado.textContent = '¡Nuestra historia te la sabes de memoria!'
  } else if (aciertos >= 7) {
    mensajeResultado.textContent =
      'Hay recuerdos que llevamos grabados en el corazón.'
  } else if (aciertos >= 4) {
    mensajeResultado.textContent =
      'Tenemos tantos recuerdos que es imposible recordarlos todos.'
  } else {
    mensajeResultado.textContent =
      'Lo más bonito de nuestra historia todavía está por escribirse.'
  }

  guardarSorpresa()

  mostrarPantalla(pantallaResultado)
}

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
   VOLVER A JUGAR
   ========================================= */

btnReiniciar.addEventListener('click', comenzarJuego)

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

/* INICIALIZACIÓN */

crearParticulas()
