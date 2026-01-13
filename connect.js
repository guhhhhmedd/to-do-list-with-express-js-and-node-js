const express = require('express');
const app = express();
const port = 3030;

app.get('/', (req, res, next) => {
    res.send('tes');
    next();
});

app.get('/', (req, res, next) => {
    console.log('tes apakah bisa jalan bareng');
    next();
});

app.get('/', (req, res) => {
    console.log('ini yang ketiga')
})

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`);
});

