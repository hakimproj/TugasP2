require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const app = express();
const productRoutes = require("./routes/productRoutes");
const gameRoutes = require("./routes/gameRoutes");

app.use(cors({
 origin: 'http://localhost:3001', // Sesuaikan dengan frontend Anda
 methods: 'GET,POST,PUT,DELETE',
 allowedHeaders: 'Content-Type,Authorization'
}));

app.use('/api', userRoutes);

app.use(bodyParser.json());

app.get('/', (req, res) => {
 res.send('Server berjalan!');
});

app.use("/api/products", productRoutes);

app.use("/api/games", gameRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server berjalan di port
${PORT}`));