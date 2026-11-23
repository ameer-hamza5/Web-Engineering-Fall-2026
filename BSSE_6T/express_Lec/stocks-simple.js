const fs = require('fs');
const path = require('path');
const express = require('express');
const file = 'package.json';
const jsonPath = path.join(__dirname, file);

const jsonData = fs.readFileSync('package.json', 'utf8');
const stocks = JSON.parse(jsonData);
const app = express();

app.get('/', (req, res) => {
    res.json(stocks);
});
app.get('/api/:key', (req, resp) => {
    const qury = req.params.key.toLowerCase();
    console.log(qury);
    try {
        const matches = stocks.filter(obj => qury == obj.name);
        resp.json(matches);
    } catch {
        resp.write("ok");
    }
    
    
});
app.use('/static', express.static(path.join(__dirname)))
console.log(__dirname);
let port = 1000;
app.listen(port, () => {
    console.log("server running at port")
});