let characters = [
    {
        name: 'Frodo',
        hasRing: false,
    },
    {
        name: 'Bilbo',
        hasRing: true,
    }
]

function stillRing(characters, owner) {
    return characters.map(c => {
        let hasRing = false;

        if (c.name === owner) {
            hasRing = true;
        }

        return {
            ...c,
            hasRing,
        }
    })
}

module.exports = {characters, stillRing};