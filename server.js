const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
    console.log(` Servidor rodando na porta ${PORT}`);
    console.log(` API disponível em http://localhost:${PORT}/api`);
    console.log(` Ambiente: ${process.env.NODE_ENV || 'desenvolvimento'}`);
    console.log('\nRotas disponíveis:');
    console.log(`- GET    http://localhost:${PORT}/api/carros`);
    console.log(`- POST   http://localhost:${PORT}/api/carros`);
    console.log(`- GET    http://localhost:${PORT}/api/carros/disponiveis`);
    console.log(`- GET    http://localhost:${PORT}/api/carros/:placa`);
    console.log(`- PUT    http://localhost:${PORT}/api/carros/:placa`);
    console.log(`- DELETE http://localhost:${PORT}/api/carros/:placa`);
    console.log(`\n- GET    http://localhost:${PORT}/api/clientes`);
    console.log(`- POST   http://localhost:${PORT}/api/clientes`);
    console.log(`- GET    http://localhost:${PORT}/api/clientes/email/:email`);
    console.log(`- GET    http://localhost:${PORT}/api/clientes/cpf/:cpf`);
    console.log(`- PUT    http://localhost:${PORT}/api/clientes/:email`);
    console.log(`- DELETE http://localhost:${PORT}/api/clientes/:email`);
});