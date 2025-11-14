import { capitalize } from "../functions"

test('capitalize the first letter of a string', () => {
    expect(capitalize('esther')).toBe('Esther')
})