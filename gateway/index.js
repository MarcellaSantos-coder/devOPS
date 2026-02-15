const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API Gateway funcionando!');
});

app.listen(3000, () => {
  console.log('Gateway rodando na porta 3000');
});
