const express = require('express');
const app = express();
const port = 3000;

// リクエストボディをパースするミドルウェア
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/selected', (req, res) => {
    console.log(req.body.selected);
    res.send('selected: ' + req.body.selected);
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
