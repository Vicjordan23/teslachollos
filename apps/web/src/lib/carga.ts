/**
 * En «carga» conviven dos intenciones: cargar el coche (Tipo 2, wallbox, portátil) y cargar el móvil
 * (USB, inalámbrica de consola). Sin cambiar la URL, la categoría ordena primero lo del coche, que es
 * lo que busca quien llega por «cargadores Tesla», y deja lo del móvil después.
 */
const CARGA_MOVIL = /usb|inal[aá]mbric|qi2|hub|almohadilla|tapete|multipuerto/i;

export function esCargaMovil(titulo: string): boolean {
  return CARGA_MOVIL.test(titulo);
}

export function ordenarCarga<T extends { titulo: string }>(lista: T[]): T[] {
  return [...lista.filter((c) => !esCargaMovil(c.titulo)), ...lista.filter((c) => esCargaMovil(c.titulo))];
}
