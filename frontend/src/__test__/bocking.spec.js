import { describe, it, expect } from 'vitest'

const calcularReserva = (habitacion, noches, huespedes) => {
  if (habitacion.estado !== 'Disponible') {
    throw new Error('La habitación no está disponible para reservar')
  }
  if (huespedes < 1 || huespedes > habitacion.capacidad) {
    throw new Error('La cantidad de huéspedes supera la capacidad de la habitación')
  }
  if (noches < 1) {
    throw new Error('Debe reservar al menos 1 noche')
  }
  return habitacion.precio * noches
}

describe('Flujo de Reservas - ADSO Hotel', () => {
  const suite301 = { numero: '301', tipo: 'Suite', capacidad: 2, precio: 350000, estado: 'Disponible' }
  const doble108 = { numero: '108', tipo: 'Doble', capacidad: 2, precio: 185000, estado: 'Mantenimiento' }
  const familiar202 = { numero: '202', tipo: 'Familiar', capacidad: 4, precio: 260000, estado: 'Ocupada' }

  it('calcula correctamente el total para una habitación disponible', () => {
    expect(calcularReserva(suite301, 3, 2)).toBe(1050000)
  })

  it('impide reservar habitaciones en Mantenimiento u Ocupada', () => {
    expect(() => calcularReserva(doble108, 2, 2)).toThrow('no está disponible')
    expect(() => calcularReserva(familiar202, 1, 3)).toThrow('no está disponible')
  })

  it('impide reservar si los huéspedes exceden la capacidad', () => {
    expect(() => calcularReserva(suite301, 2, 4)).toThrow('supera la capacidad')
  })
})