import { calculator } from "../functions"

test('adds 3 + 4 equals 7', () => {
    expect(calculator.add(3, 4)).toBe(7)
})

test('subtracts 5 - 3 equals 2', () => {
    expect(calculator.subtract(5, 3)).toBe(2)
})

test('divides 15 / 3 equals 5', () => {
    expect(calculator.divide(15, 3)).toBe(5)
})

test('multiplies 4 * 5 equals 20', () => {
    expect(calculator.multiply(4, 5)).toBe(20)
})

test('adds floating point numbers', () => {
    expect(calculator.add(0.3, 0.4)).toBeCloseTo(0.7)
})

test('subtracts floating point numbers', () => {
    expect(calculator.subtract(0.5, 0.3)).toBeCloseTo(0.2)
})

test('divides floating point numbers', () => {
    expect(calculator.divide(10, 3)).toBeCloseTo(3.3, 1)
})

test('multiplies floating point numbers', () => {
    expect(calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02)
})