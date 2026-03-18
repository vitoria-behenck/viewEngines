var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  const habilidades = ['Dark Binding', 'Torment', 'Black Shield', 'Soul Shackles', 'Cursed Flame'];
  const aliados = ['Lux', 'Thresh', 'Diana', 'Yasuo', 'Aurelion Sol'];
  res.render('morgana', { title: 'Morgana', habilidades, aliados });
});

router.get('/poderes', function(req, res, next) {
  const poderes = ['Correntes de Escuridão', 'Escudo Espiritual', 'Aprisionamento da Alma'];
  res.render('morgana-poderes', { title: 'Poderes de Morgana', poderes });
});

router.get('/temas', function(req, res, next) {
  const temas = ['Magia Sombria', 'Controle de Multidão', 'Proteção e Cura'];
  res.render('morgana-temas', { title: 'Temas de Morgana', temas });
});

module.exports = router;
