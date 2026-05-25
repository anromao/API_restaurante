const express = require('express');
const app = express();
const pool = require('./db'); // Conexão MySQL
const port = 3000;
app.use(express.json());

/*
Supondo que exista uma tabela como:
CREATE TABLE PratosDoDia (
id INT AUTO_INCREMENT,
nome VARCHAR(255) NOT NULL,
PRIMARY KEY(id)
);
*/


app.get('/', (req, res) => {
    res.send('Pagina Principal Restaurante!')
})

// GET Buscar todos os PratosDoDia
app.get('/PratosDoDia', async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM PratosDoDia");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
})


// GET Buscar item por ID
app.get('/PratosDoDia/:id', async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM PratosDoDia WHERE id = ?", [req.params.id])
        if (rows.length === 0) {
            return res.status(404).json({ erro: "Item não encontrado" })
        }
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
})

// POST Criar novo item
app.post('/PratosDoDia', async (req, res) => {
    try {
        const { nome, diaSemana } = req.body
        const [result] = await pool.query(
            "INSERT INTO PratosDoDia (nome, diaSemana) VALUES (?,?)", [nome, diaSemana]
        )
        res.status(201).json({
            id: result.insertId,
            nome, diaSemana
        })
    } catch (error) { res.status(500).json({ erro: error.message }) }
})


// PUT Atualizar item -
app.put('/PratosDoDia/:id', async (req, res) => {
    try {
        const { nome, diaSemana } = req.body
        const [result] = await pool.query(
            "UPDATE PratosDoDia SET nome=?, diaSemana=?  WHERE id =?",
            [nome, diaSemana, req.params.id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: "Item não encontrado" })
        }
        res.json({
            id: req.params.id,
            nome, diaSemana

        })
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
})

// DELETE Remover item
app.delete('/PratosDoDia/:id', async (req, res) => {
    try {
        const [result] = await pool.query(
            "DELETE FROM PratosDoDia WHERE id = ?",
            [req.params.id]
        )
        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: "Item não encontrado" })
        }
        res.json({ mensagem: "Item removido com sucesso" })
    } catch (error) {
        res.status(500).json({ erro: error.message })
    }
})

// Iniciar servidor
app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`)
})
