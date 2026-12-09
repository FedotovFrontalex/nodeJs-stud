const divideCount = (arr) => {
    return arr.reduce((acc, item) => {
        return isDivideOn3(item) ? acc + 1 : acc;
    }, 0)
}

const isDivideOn3 = (n) => {
    return n % 3 === 0;
}

module.exports = {divideCount};