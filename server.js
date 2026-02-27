const express = require('express');
const app = express();
const cors = require('cors'); // 👈 Adicione esta linha
require('./config/db');
const { Pool } = require('pg');

// Permite que o servidor entenda o formato JSON (essencial para o cassino)
app.use(cors()); // 👈 E adicione esta linha (ela libera o acesso para o navegador)
app.use(express.json());
app.use('/api/admin', require('./routes/admin'));

// Rota principal para testarmos se o servidor está respondendo
app.get('/', (req, res) => {
    res.send('Bem-vindo ao servidor da Wim Bet! O motor do cassino está online.');
});

// Define a porta onde o servidor vai rodar
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
// Importa as rotas de usuários
const rotasUsuarios = require('./routes/usuarios');
// Importa as rotas de dinheiro
const rotasCarteira = require('./routes/carteira');

const pool = new Pool({
    connectionString: "postgresql://usuario:senha123@ep-nome-doido.us-east-2.aws.neon.tech/neondb?sslmode=require",
    ssl: {
        rejectUnauthorized: false
    }
});
// Tudo que começar com /api/carteira vai para o arquivo de rotas da carteira
app.use('/api/carteira', rotasCarteira);

// Diz para o servidor: "Tudo que começar com /api/usuarios, mande para aquele arquivo"
app.use('/api/usuarios', rotasUsuarios);
app.listen(PORT, () => {
    console.log(`🚀 Motor da Wim Bet ligado com sucesso na porta ${PORT}!`);
});