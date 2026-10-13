export const contact = {
  email: 'ingmarcosfrigerio@gmail.com',
  phone: '+0000000000000',
  phoneDisplay: '+000 000 0000000',
  github: 'https://github.com/Krin2',
  linkedin: 'https://www.linkedin.com/in/marcos-frigerio/',
} as const

/** Rutas de los CV en PDF generados por `npm run cv` (carpeta public/cv) */
export function cvPath(language: string): string {
  const suffix = language === 'es' ? 'ES' : 'EN'
  return `${import.meta.env.BASE_URL}cv/Marcos-Frigerio-CV-${suffix}.pdf`
}
