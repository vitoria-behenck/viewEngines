var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  const capitulos = ['Capítulo 1: A Lenda', 'Capítulo 2: O Oráculo', 'Capítulo 3: O Parthênon', 'Capítulo 4: As Runas', 'Capítulo 5: A Revelação'];
  const temas = ['Mitologia', 'Misticismo', 'Arqueologia', 'Astrologia', 'Rituais'];
  res.render('livro', { title: 'Livro', capitulos, temas });
});

router.get('/capitulos', function(req, res, next) {
  const capitulos = ['Raízes da Mitologia', 'Rituais Antigos', 'Segredos do Templo'];
  res.render('livro-capitulos', { title: 'Capítulos', capitulos });
});

router.get('/autores', function(req, res, next) {
  const autores = ['Autor Anônimo', 'Escritor Filosófico', 'Historiador Místico'];
  res.render('livro-autores', { title: 'Autores', autores });
});

module.exports = router;
