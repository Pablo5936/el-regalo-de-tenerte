/* =========================================
   SORPRESA 01
   ANIMACIÓN DE APERTURA
   ========================================= */

const botonSobre = document.getElementById('abrir-sobre')
const sobreCerrado = document.getElementById('sobre-cerrado')
const sobreAbierto = document.getElementById('sobre-abierto')
const sello = document.getElementById('sello')

const escenaSobre = document.getElementById('escena-sobre')
const escenaCarta = document.getElementById('escena-carta')

const encabezado = document.querySelector('.encabezado h1')

const CLAVE_PROGRESO = 'regalo-tenerte-2026'

let cartaAbierta = false

/* ESPERA ENTRE ANIMACIONES */

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/* GUARDAR SORPRESA DESCUBIERTA */

function guardarSorpresa() {
  try {
    let abiertas = JSON.parse(localStorage.getItem(CLAVE_PROGRESO) || '[]')

    if (!Array.isArray(abiertas)) {
      abiertas = []
    }

    if (!abiertas.includes(13)) {
      abiertas.push(13)

      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(abiertas))
    }
  } catch (error) {
    console.warn('No se pudo guardar el progreso.', error)
  }
}

/* ABRIR EL SOBRE */

botonSobre.addEventListener('click', async () => {
  if (cartaAbierta) return

  cartaAbierta = true
  botonSobre.disabled = true

  const reducirMovimiento = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (!reducirMovimiento) {
    // 1. Desprender el sello.

    sello.classList.add('desprendido')

    await esperar(800)

    // 2. Mostrar el sobre abierto.

    sobreCerrado.hidden = true
    sobreAbierto.hidden = false
    sello.hidden = true

    await esperar(850)

    // 3. Desvanecer el sobre.

    escenaSobre.classList.add('saliendo')

    await esperar(700)
  }

  // 4. Revelar la carta.

  escenaSobre.hidden = true
  escenaCarta.hidden = false

  encabezado.textContent = 'Si volviera a conocerte…'

  escenaCarta.classList.add('apareciendo')

  window.scrollTo(0, 0)

  // 5. Registrar la sorpresa como descubierta.

  guardarSorpresa()
})
