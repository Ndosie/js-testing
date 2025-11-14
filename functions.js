export const capitalize = (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1)
}

export const reverseString = (word) => {
    return [...word].reverse().join('')
}

export const calculator =  {
    add: (a, b) => {
        return a + b
    },
    subtract: (a, b) => {
        return a - b
    },
    divide: (a, b) => {
        return a / b
    },
    multiply: (a, b) => {
        return a * b
    }
}

function isValueInRange(value, min, max) {
  return value >= min && value <= max;
}

export const caesarCipher = (word, factor) => {
    const upperLow = 65
    const upperHigh = 90
    const lowerLow = 97
    const lowerHigh = 122
    let newWord = ''
    for(let char of word) {
        let code = char.charCodeAt(0) + factor
        if (/[A-Z]/.test(char)) {
            if (code > upperHigh) {
                code = upperLow + (code - upperHigh - 1)
            }
            newWord += String.fromCharCode(code)
        } else if (/[a-z]/.test(char)) {
            if (code > lowerHigh) {
                code = lowerLow + (code - lowerHigh - 1)
            }
            newWord += String.fromCharCode(code)
        } else {
           newWord += char
        }
    }
    return newWord
}

export const analyzeArray = (nums) => {
    return {
        average: nums.reduce((sum, num) => sum + num, 0) / nums.length,
        min: Math.min(...nums),
        max: Math.max(...nums),
        length: nums.length
    }
}