const express = require('express');
const cors = require('cors');
const carrosRoutes = require('./routes/carrosRoutes');
const clientesRoutes = require('./routes/clientesRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/carros', carrosRoutes);
app.use('/api/clientes', clientesRoutes);

app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        servico: 'Locadora de Veículos API'
    });
});

app.use('*', (req, res) => {
    res.status(404).json({
        sucesso: false,
        mensagem: 'Rota não encontrada'
    });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        sucesso: false,
        mensagem: 'Erro interno do servidor',
        erro: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

module.exports = app; 