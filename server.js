const express = require ('express');
require('dotenv').config();

const app = express ()
const PORT = process.env.PORT || 3000;

app.use (express.json());

app.use ((req, res, next) => {
    console.log('{$req.method} request to ${req.url}');
    next();

});

app.get('/', (req, res) => {
    res.send("my week 12 API");
});

app.post('/user', (req, res) => {
    const {name, email} = req.body;
    if (name || !email) {
        return res.status (400).json({error: "name and email are required!"});
    }
    res.send ('Hello, ${name}!');
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send('user ${userId} profile');
});

app.get('/', (req, res)=> {
    res.sendFile(__dirname + '/index.html');
});

app.listen(PORT, () => {
    console.log('server running on http://localhost: ${PORT}');
});