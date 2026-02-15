const getPokemons = (req, res) =>{
    res.status(200).json({
        message: 'Pokemons list'
    })
}

module.exports = {getPokemons}