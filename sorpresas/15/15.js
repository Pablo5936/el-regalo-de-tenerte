/* =========================================
   SORPRESA 03 — 15 DE DICIEMBRE
   Nuestra historia
   ========================================= */

/* CONFIGURACIÓN */

const CLAVE_PROGRESO = 'regalo-tenerte-2026'
const DIA_SORPRESA = 15

const RUTA_FOTOS = '../../assets/images/historia/'

/* =========================================
   NUESTROS RECUERDOS
   ========================================= */

const RECUERDOS = [
  /* RECUERDO 01 */

  {
    foto: 'recuerdo-01.jpeg',

    fecha: 'Principios de 2020',

    lugar: '',

    titulo: 'Donde todo comenzaba',

    texto:
      'Éramos nosotros, comenzando a descubrirnos, sin imaginar todos los momentos que nos quedaban por vivir. Si pudiera hablar con aquellos dos de la fotografía, les diría que les espera una historia maravillosa.'
  },

  /* RECUERDO 02 */

  {
    foto: 'recuerdo-02.jpeg',

    fecha: 'Julio de 2022',

    lugar: '',

    titulo: 'Orgulloso de ti',

    texto:
      'Aquel día celebrábamos el fruto de tu esfuerzo, tu dedicación y tu inteligencia. Qué privilegio poder acompañarte mientras alcanzas tus metas. Verte cumplir tus sueños es una de las cosas que más feliz me hace.'
  },

  /* RECUERDO 03 */

  {
    foto: 'recuerdo-03.jpeg',

    fecha: 'Agosto de 2022',

    lugar: 'Madrid',

    titulo: 'Nuestra primera aventura',

    texto:
      'Nuestro primer viaje juntos, el primero de muchos que espero compartir contigo. Aquel viaje me enseñó que no importa el destino, sino la persona con la que descubres el mundo. Y yo quiero seguir descubriéndolo contigo.'
  },

  /* RECUERDO 04 */

  {
    foto: 'recuerdo-04.jpeg',

    fecha: 'Octubre de 2022',

    lugar: '',

    titulo: 'Nuestra primera canción en directo',

    texto:
      'Nuestro primer concierto juntos. Hay canciones que nos recuerdan momentos, pero también hay momentos que se convierten en música. Qué bonito haber compartido aquella noche contigo y seguir construyendo la banda sonora de nuestra historia.'
  },

  /* RECUERDO 05 */

  {
    foto: 'recuerdo-05.jpeg',

    fecha: 'Marzo de 2023',

    lugar: 'Andorra',

    titulo: 'Celebrando nuestro amor',

    texto:
      'Nuestro primer viaje de aniversario. Celebrar nuestro amor lejos de casa, descubriendo nuevos lugares y creando nuevos recuerdos. Ojalá la vida nos regale muchos aniversarios más, muchos destinos y las mismas ganas de seguir eligiéndonos.'
  },

  /* RECUERDO 06 */

  {
    foto: 'recuerdo-06.jpeg',

    fecha: 'Diciembre de 2024',

    lugar: 'Le Barcarès, Francia',

    titulo: 'La magia de la Navidad contigo',

    texto:
      'Entre miles de luces, el frío y la ilusión de la Navidad, tenía a mi lado a la persona con la que quiero compartir todas las Navidades de mi vida. Porque la verdadera magia de estas fechas está en vivirlas contigo.'
  },

  /* RECUERDO 07 */

  {
    foto: 'recuerdo-07.jpeg',

    fecha: 'Septiembre de 2025',

    lugar: 'Tossa de Mar',

    titulo: 'Mi lugar favorito es contigo',

    texto:
      'Nuestras primeras vacaciones juntos. Días para olvidarnos del reloj, disfrutar del mar y regalarnos tiempo. Entre tantos paisajes hermosos, confirmé una vez más que mi lugar favorito en el mundo siempre será a tu lado.'
  }
]

/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const inicioHistoria = document.getElementById('inicio-historia')

const pantallaHistoria = document.getElementById('pantalla-historia')

const btnComenzar = document.getElementById('btn-comenzar-historia')

const lineaTiempo = document.getElementById('linea-tiempo')

const cierreHistoria = document.getElementById('cierre-historia')

const btnFotoFinal = document.getElementById('btn-foto-final')

const visorFotos = document.getElementById('visor-fotos')

const imagenAmpliada = document.getElementById('imagen-ampliada')

const tituloFoto = document.getElementById('titulo-foto')

const cerrarVisor = document.getElementById('cerrar-visor')

/* =========================================
   GENERAR LA LÍNEA DEL TIEMPO
   ========================================= */

function generarRecuerdos() {
  lineaTiempo.innerHTML = ''

  RECUERDOS.forEach((recuerdo) => {
    const elemento = document.createElement('article')

    elemento.className = 'recuerdo revelar'

    elemento.innerHTML = `

            <button type="button"
                    class="polaroid foto-recuerdo"
                    aria-label="Ampliar fotografía">

                <span class="cinta"></span>

                <img src="${RUTA_FOTOS}${recuerdo.foto}"
                     alt="${recuerdo.titulo}">

                <span class="corazon">♡</span>

            </button>

            <div class="nodo-recuerdo"
                 aria-hidden="true">

                ♡

            </div>

            <div class="tarjeta-recuerdo">

                ${
                  recuerdo.lugar
                    ? `<span class="lugar-recuerdo">
                           ${recuerdo.lugar}
                       </span>`
                    : ''
                }

                <p class="fecha-recuerdo">

                    ${recuerdo.fecha}

                </p>

                <h2 class="titulo-recuerdo">

                    ${recuerdo.titulo}

                </h2>

                <div class="separador-papel">♡</div>

                <p class="texto-recuerdo">

                    ${recuerdo.texto}

                </p>

            </div>

        `

    const botonFoto = elemento.querySelector('.foto-recuerdo')

    botonFoto.addEventListener('click', () => {
      abrirFotografia(RUTA_FOTOS + recuerdo.foto, recuerdo.titulo)
    })

    lineaTiempo.appendChild(elemento)
  })
}

/* =========================================
   COMENZAR EL RECORRIDO
   ========================================= */

btnComenzar.addEventListener('click', () => {
  inicioHistoria.hidden = true
  pantallaHistoria.hidden = false

  window.scrollTo(0, 0)

  activarAnimaciones()
})

/* =========================================
   APARICIÓN PROGRESIVA DE LOS RECUERDOS
   ========================================= */

function activarAnimaciones() {
  const elementos = document.querySelectorAll('.revelar')

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducirMovimiento || !('IntersectionObserver' in window)) {
    elementos.forEach((elemento) => {
      elemento.classList.add('visible')
    })
  } else {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return

          entrada.target.classList.remove('pendiente')
          entrada.target.classList.add('visible')

          observador.unobserve(entrada.target)
        })
      },

      {
        threshold: 0,
        rootMargin: '0px 0px -25px 0px'
      }
    )

    elementos.forEach((elemento) => {
      elemento.classList.add('pendiente')

      observador.observe(elemento)
    })
  }

  // Registrar la sorpresa cuando se alcance el cierre.

  if ('IntersectionObserver' in window) {
    const observadorFinal = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            guardarSorpresa()

            observadorFinal.disconnect()
          }
        })
      },

      {
        threshold: 0.5
      }
    )

    const dedicatoria = cierreHistoria.querySelector('.papel-cierre')

    observadorFinal.observe(dedicatoria)
  }

  // Alternativa si el navegador no soporta el observador.

  cierreHistoria
    .querySelector('.volver-calendario')
    .addEventListener('click', guardarSorpresa)
}

/* =========================================
   AMPLIAR FOTOGRAFÍAS
   ========================================= */

function abrirFotografia(ruta, titulo) {
  imagenAmpliada.src = ruta
  imagenAmpliada.alt = titulo

  tituloFoto.textContent = titulo

  visorFotos.showModal()
}

/* FOTOGRAFÍA DEL CIERRE */

btnFotoFinal.addEventListener('click', () => {
  abrirFotografia(
    RUTA_FOTOS + 'recuerdo-08.jpeg',
    'Y esto es solo el comienzo…'
  )
})

/* CERRAR EL VISOR */

cerrarVisor.addEventListener('click', () => {
  visorFotos.close()
})

visorFotos.addEventListener('click', (evento) => {
  if (evento.target !== visorFotos) return

  const rect = visorFotos.getBoundingClientRect()

  const fuera =
    evento.clientX < rect.left ||
    evento.clientX > rect.right ||
    evento.clientY < rect.top ||
    evento.clientY > rect.bottom

  if (fuera) {
    visorFotos.close()
  }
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

generarRecuerdos()
crearParticulas()
