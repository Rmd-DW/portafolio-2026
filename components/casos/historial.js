/* Recuerda si la persona ya navegó dentro del sitio. Al recargar o entrar directo a un caso vuelve a cero. */
let ultima = null;
let pasos = 0;
export const registrar = (ruta) => { if (ruta !== ultima) { ultima = ruta; pasos += 1; } };
export const hayAnterior = () => pasos > 1;
