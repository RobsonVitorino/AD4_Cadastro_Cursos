const express = require('express');
const cors = require('cors');
const path = require('path');
const rotas = require('./routes');
const { initDatabase } = require('./config/database');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(rotas);

// Iniciando o servidor
initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Erro ao inicializar o banco de dados:', error);
        process.exit(1);
    });
