const express = require('express');
const app = express();
const port = 1000;



const age = 20;
const students = [
    { name: 'John', age: 20 },
    { name: 'Jane', age: 22 },
    { name: 'Bob', age: 19 }
];

app.get('/', (req, res) => {
    res.send('Hello, World!');
    

});
app.get('/about', (req, res) => {
    console.log(req.query);
    if (age < 18) {
        res.send('You are not allowed to access this page.');
    } else {
        res.send('This is the about page.');
    }
});

app.get('/api/students/24', (req, res) => {
    res.json(students);
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});