/* =========================================
   EL REGALO DE TENERTE
   Protección de acceso a las sorpresas
   ========================================= */

;(() => {
  const ANIO = 2026
  const MES = 12
  const ZONA_HORARIA = 'Europe/Madrid'

  /* IDENTIFICAR EL DÍA DE LA SORPRESA */

  const ruta = window.location.pathname

  const coincidencia = ruta.match(/\/sorpresas\/(\d{2})\//)

  if (!coincidencia) return

  const dia = Number(coincidencia[1])

  /* OBTENER LA FECHA REAL DE ESPAÑA */

  const partes = new Intl.DateTimeFormat('es-ES', {
    timeZone: ZONA_HORARIA,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(new Date())

  const obtener = (tipo) =>
    Number(partes.find((parte) => parte.type === tipo).value)

  const fechaActual =
    obtener('year') * 10000 + obtener('month') * 100 + obtener('day')

  const fechaApertura = ANIO * 10000 + MES * 100 + dia

  /* BLOQUEAR EL ACCESO ANTICIPADO */

  if (fechaActual < fechaApertura) {
    const rutaCalendario = new URL(
      'index.html?calendario=1',
      document.currentScript.src
    )

    window.location.replace(rutaCalendario.href)
  }
})()
