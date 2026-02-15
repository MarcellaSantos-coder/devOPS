const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Serviço de Pagamentos funcionando!');
});

app.listen(3000, () => {
  console.log('Pagamentos rodando na porta 3000');
});
