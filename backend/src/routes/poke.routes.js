const pokeController = require('../controllers/poke.controller')
const express = require('express');
const router = express.Router();

router.get('/', pokeController.getPokemons)

module.exports = router;