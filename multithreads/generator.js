const generator = () => {
    const arr = [];

    for (let i = 0; i < 30000000; i++) {
        arr.push(i);
    }

    return arr;
}

const sliceTo4Arr = (arr) => {
    const elemsInOne = parseInt(arr.length / 4);

    return [arr.slice(0, elemsInOne), arr.slice(elemsInOne, elemsInOne * 2), arr.slice(elemsInOne * 2, elemsInOne * 3), arr.slice(elemsInOne * 3)];
}

module.exports = {generator, sliceTo4Arr};