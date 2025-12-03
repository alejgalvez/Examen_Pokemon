var express = require('express');
var router = express.Router();

const {
  findAllPokemons,
  findPokemonById,
  findAllPokemonTypes,
  findAllPokemonsByType
} = require('../data/dataService');

/*Pagina principal*/
router.get('/', function (req, res, next) {
  const pokemons = findAllPokemons();
  const tipos = Array.from(findAllPokemonTypes()).sort();

  res.render('index', {
    title: 'PokéDex',
    pokemons,
    tipos,
    selectedType: 'Todos'
  });
});

/*Detalle de cada pokemon*/
router.get('/:id', function (req, res, next) {
  const id = req.params.id;
  const pokemon = findPokemonById(id);

  if (!pokemon) {
    return next();
  }

  const tipos = Array.from(findAllPokemonTypes()).sort();

  res.render('pokemon', {
    title: pokemon.nombre + ' - PokéDex',
    pokemon,
    tipos
  });
});

/*Listado de pokemons por tipo*/
router.get('/tipo/:tipo', function (req, res, next) {
  const tipo = req.params.tipo;
  const pokemons = findAllPokemonsByType(tipo);

  if (!pokemons || pokemons.length === 0) {
    return next();
  }

  const tipos = Array.from(findAllPokemonTypes()).sort();

  res.render('tipo', {
    title: `Pokémon de tipo ${tipo} - PokéDex`,
    pokemons,
    tipos,
    selectedType: tipo
  });
});

module.exports = router;
