const generator = () => {
    const arr = [];

    for (let i = 1; i <= 300000; i++) {
        arr.push(i);
    }

    return arr;
}

const splitArray = (arr, n) => {
    const elemsInOne = parseInt(arr.length / n);

    const result = [arr.slice(0, elemsInOne)];

    for (let i = 1; i < n; i++) {
        const first = elemsInOne * i;
        const end = i === (n - 1) ? arr.length : elemsInOne * (i + 1);
        result.push(arr.slice(first, end))
    }

    return result;
}

module.exports = {generator, splitArray};