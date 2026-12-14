import { describe, it, expect } from 'vitest'

const construirHeadersSubida = (token) => {
  if (!token || token.trim() === '') {
    throw new Error('Not authenticated')
  }
  return {
    Authorization: `Bearer ${token}`
  }
}

describe('Sesión y Permisos de Administrador', () => {
  it('incluye el token Bearer cuando hay una sesión activa', () => {
    const headers = construirHeadersSubida('token_valido_123')
    expect(headers).toEqual({ Authorization: 'Bearer token_valido_123' })
  })

  it('lanza error "Not authenticated" si no hay token o la pestaña perdió sesión', () => {
    expect(() => construirHeadersSubida('')).toThrow('Not authenticated')
    expect(() => construirHeadersSubida(null)).toThrow('Not authenticated')
  })
})