const express = require('express');
const { Client } = require('pg');

const app = express();
app.use(express.json());

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

client.connect();

app.get('/', (req, res) => {
  res.send('Serviço de Pedidos funcionando!');
});

app.post('/pedido', async (req, res) => {
  res.json({ mensagem: 'Pedido criado com sucesso' });
});

app.listen(3000, () => {
  console.log('Pedidos rodando na porta 3000');
});
