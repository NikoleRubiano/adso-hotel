import { describe, it, expect } from 'vitest'

// Lógica del inventario de ADSO Hotel
const formatearPrecioCOP = (valor) => {
  return `$ ${Number(valor).toLocaleString('es-CO')}`
}

const validarHabitacion = (hab) => {
  const estadosValidos = ['Disponible', 'Ocupada', 'Mantenimiento']
  if (!estadosValidos.includes(hab.estado)) return false
  if (hab.tipo === 'Estandar' && hab.capacidad !== 2) return false
  if (hab.tipo === 'Doble' && hab.capacidad !== 2) return false
  if (hab.precio <= 0) return false
  return true
}

const obtenerGaleria = (imagenesGuardadas, imagenesRespaldo) => {
  return imagenesGuardadas && imagenesGuardadas.length > 0
    ? imagenesGuardadas
    : imagenesRespaldo
}

describe('Gestión de Habitaciones - ADSO Hotel', () => {
  it('formatea correctamente los precios en pesos colombianos (COP)', () => {
    expect(formatearPrecioCOP(125000)).toBe('$ 125.000')
    expect(formatearPrecioCOP(345000)).toBe('$ 345.000')
    expect(formatearPrecioCOP(580000)).toBe('$ 580.000')
  })

  it('valida coherencia de capacidad, tipo y estado en habitaciones', () => {
    const hab102 = { numero: '102', tipo: 'Estandar', capacidad: 2, precio: 125000, estado: 'Disponible' }
    const hab108 = { numero: '108', tipo: 'Doble', capacidad: 2, precio: 185000, estado: 'Mantenimiento' }
    const habInvalida = { numero: '999', tipo: 'Estandar', capacidad: 5, precio: 125000, estado: 'Disponible' }

    expect(validarHabitacion(hab102)).toBe(true)
    expect(validarHabitacion(hab108)).toBe(true)
    expect(validarHabitacion(habInvalida)).toBe(false)
  })

  it('conserva todas las imágenes de la galería cuando se sube un lote completo', () => {
    const loteSuite = [
      'cama-suite.jpg',
      'sala-suite.jpg',
      'minibar.jpg',
      'televisor-suite.jpg',
      'aire-acondicionado-suite.jpg',
      'baño-suite.jpg'
    ]
    const galeria = obtenerGaleria(loteSuite, ['respaldo.jpg'])

    expect(galeria).toHaveLength(6)
    expect(galeria[0]).toBe('cama-suite.jpg')
  })

  it('usa imágenes de respaldo si la habitación no tiene fotos guardadas', () => {
    const galeria = obtenerGaleria([], ['cama-sencilla.jpg'])
    expect(galeria).toEqual(['cama-sencilla.jpg'])
  })
})