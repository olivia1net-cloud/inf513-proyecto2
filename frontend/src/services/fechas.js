export const zonaBolivia = 'America/La_Paz';

const fechaHoraBolivia = new Intl.DateTimeFormat('es-BO', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: zonaBolivia,
});

export function leerFechaApi(valor) {
  if (!valor) return null;
  const iso = valor.replace(' ', 'T');
  // Los timestamps sin zona de Laravel se almacenan en UTC.
  const sinZona = iso.includes('T') && !/(Z|[+-]\d{2}:?\d{2})$/i.test(iso);
  const fecha = new Date(sinZona ? iso + 'Z' : iso);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
}

export function formatearFechaBolivia(valor, vacio = '—') {
  const fecha = leerFechaApi(valor);
  return fecha ? fechaHoraBolivia.format(fecha) : vacio;
}
