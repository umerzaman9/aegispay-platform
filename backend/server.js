const express = require('express');
const app = express();
const ENV_NAME = process.env.APP_ENV || 'dev';
const PORT = process.env.PORT || 3001;
app.get('/api/status', (req, res) => res.json({ service: 'AegisPay Settlement', environment: ENV_NAME, port: PORT }));
const db = require('mysql2').createPool({ host: process.env.DB_HOST, user: 'root', password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
app.get('/api/db', (req, res) => db.query('SELECT DATABASE() AS db', (e, r) => e ? res.status(500).json({ error: e.code }) : res.json(r[0])));
app.listen(PORT, () => console.log(`Running ${ENV_NAME} on ${PORT}`));
