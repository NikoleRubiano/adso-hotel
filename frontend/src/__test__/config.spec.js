import { describe, it, expect } from 'vitest'

// Funciones de utilidad de ConfigView.vue
const detectarIconoRedSocial = (urlOPlataforma) => {
  const texto = urlOPlataforma.toLowerCase()
  if (texto.includes('x.com') || texto.includes('twitter.com') || texto === 'x') return 'x'
  if (texto.includes('instagram.com') || texto === 'instagram') return 'instagram'
  if (texto.includes('facebook.com') || texto === 'facebook') return 'facebook'
  if (texto.includes('wa.me') || texto.includes('whatsapp')) return 'whatsapp'
  return 'globe'
}

const sanitizarGoogleMaps = (entrada) => {
  if (!entrada) return ''
  const matchSrc = entrada.match(/src=["']([^"']+)["']/)
  const url = matchSrc ? matchSrc[1] : entrada.trim()
  return url.startsWith('https://www.google.com/maps') ? url : ''
}

describe('Configuración del Hotel - Redes y Mapas', () => {
  it('asigna el ícono de X en lugar de WhatsApp cuando el enlace es de X', () => {
    expect(detectarIconoRedSocial('https://x.com/adsohotel')).toBe('x')
    expect(detectarIconoRedSocial('X')).toBe('x')
    expect(detectarIconoRedSocial('https://wa.me/573001112233')).toBe('whatsapp')
    expect(detectarIconoRedSocial('https://instagram.com/adsohotel')).toBe('instagram')
    expect(detectarIconoRedSocial('https://facebook.com/adsohotel')).toBe('facebook')
  })

  it('extrae y limpia correctamente la URL desde un iframe de Google Maps', () => {
    const iframe = '<iframe src="https://www.google.com/maps/embed?pb=12345" width="600"></iframe>'
    expect(sanitizarGoogleMaps(iframe)).toBe('https://www.google.com/maps/embed?pb=12345')
  })

  it('rechaza enlaces de mapas no válidos', () => {
    expect(sanitizarGoogleMaps('https://sitio-malicioso.com/mapa')).toBe('')
  })
})