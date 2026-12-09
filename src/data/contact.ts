// No se publica el telefono ni la direccion: el contacto es por email y redes
export const contact = {
  email: 'ingmarcosfrigerio@gmail.com',
  github: 'https://github.com/Krin2',
  linkedin: 'https://www.linkedin.com/in/marcos-frigerio/',
} as const

/** Rutas de los CV en PDF (public/cv); se mantienen a mano, no se generan desde el sitio */
export function cvPath(language: string): string {
  const suffix = language === 'es' ? 'ES' : 'EN'
  return `${import.meta.env.BASE_URL}cv/Marcos-Frigerio-CV-${suffix}.pdf`
}
