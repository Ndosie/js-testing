import { caesarCipher } from "../functions"

test('shifts a string at a factor', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc')
})

test('shifts a string at a factor and maintains case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})

test('shifts a string at a factor and maintains punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})