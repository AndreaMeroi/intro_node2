const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('About me')
})

app.get('/about/:name', (req, res) => {
    console.log(req.params.name)
    res.send('About me')
})

// Index

app.get('/pizzas', function (req, res) {
    res.send('Lista delle pizze')
})

// Show 

app.get('/pizzas/:id', function (req, res) {
    res.send('Dettagli della pizza' + req.params.id)
})

// Store 

app.post('/pizzas', function (req, res) {
    res.send('Creazione nuova pizza')
})

// Update

app.put('/pizzas/:id', function (req, res) {
    res.send('Modifica integrale della pizza' + req.params.id)
})

// modify

app.patch('/pizzas/:id', function (req, res) {
    res.send('modifica parziale della pizza' + req.params.id)
})

// Destroy 

app.delete('/pizzas/:id', function (req, res) {
    res.send('Eliminazione della pizza' + req.params.id)
})



app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})


