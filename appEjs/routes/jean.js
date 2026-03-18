var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  const nomes = ['Jean Moreau', 'Neil Josten', 'Andrew Minyard', 'Mat', 'Aaron'];
  const habilidades = ['Visão de Jogo', 'Controle da Bola', 'Interceptação', 'Tática Avançada', 'Liderança'];
  res.render('jean', { title: 'jean', nomes, habilidades });
});

router.get('/estatisticas', function(req, res, next) {
  const estatisticas = [
    { nome: 'Visão de Jogo', valor: '9.5/10' },
    { nome: 'Controle da Bola', valor: '9.0/10' },
    { nome: 'Inteligência Tática', valor: '9.8/10' }
  ];
  res.render('jean-estatisticas', { title: 'Jean Estatísticas', estatisticas });
});

router.get('/melhores-jogadas', function(req, res, next) {
  const jogadas = ['Passe de curva', 'Interceptação precisa', 'Bloqueio decisivo'];
  res.render('jean-melhores-jogadas', { title: 'Jean Melhores Jogadas', jogadas });
});

module.exports = router;
