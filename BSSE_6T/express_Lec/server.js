const express = require('express')
let app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let a = 10;
const Students = [
    { id: 1, name: 'John Doe', age: 20 },
    { id: 2, name: 'Jane Smith', age: 22 },
    { id: 3, name: 'Bob Johnson', age: 21 }
];

app.get('/', (req, res) => {
    res.send('Hello, World!');
});
app.get('/about', (req, res) => {
    if(a==1){
        res.send('About Page');
    }
    else {
        res.send('About Page 2');
    }
});
app.post('/list', (req, res) => {
    res.send('ok')
})
app.get('/students', (req, res) => {
    res.json(Students);
}); 
console.log(__dirname);
app.get('/students/21', (req, res) => {
    const data = Students.filter((data) => { Students.age == 21 })
    res.json(data);
});

app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = Students.findIndex(student => student.id === id); 
    if (index !== -1) {
        Students.splice(index, 1);
        res.send('Student deleted');
    } else {
        res.status(404).send('Student not found');
    }
});
data = [
    { id: 1, city: 'Karachi', country: 'Pakistan', Code: 1234 },
    { id: 2, city: 'Lahore', country: 'Pakistan', Code: 5678 },
    { id: 3, city: 'Islamabad', country: 'Pakistan', Code: 9012 }
];
app.get('/data', (req, res) => {
    res.json(data);
});
app.post('/data', (req, res) => {
    const newData = req.body;
    const id = parseInt(newData.id); // Ensure the ID is an integer
    newData.id = id; // Assign the parsed ID back to the newData object
    data.push(newData);
    res.send('Data added');
});
app.put('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data[index] = req.body;
        data[index].id = parseInt(req.body.id); // Ensure the ID remains the same
        res.send('Data updated');
    } else {
        res.status(404).send('Data not found');
    }
});
app.delete('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data.splice(index, 1);
        res.send('Data deleted');
    } else {
        res.status(404).send('Data not found');
    }
});
app.get('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = data.find(item => item.id === id);
    if (item) {
        res.json(item);
    } else {
        res.status(404).send('Data not found');
    }
});

port = 4000;
app.listen(4000, () => {
    console.log(`Server is running on http://localhost ${port}`);
});
