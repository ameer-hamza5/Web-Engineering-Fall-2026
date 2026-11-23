const express = require('express');
const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());



const data = [
    { id: 1, city: 'Karachi', country: 'Pakistan', Code: 1234 },
    { id: 2, city: 'Lahore', country: 'Pakistan', Code: 5678 },
    { id: 3, city: 'Islamabad', country: 'Pakistan', Code: 9012 }
];

app.get('/', (req, res) => {
    res.send('Hello, World!');
});








app.get('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = data.find(d => d.id === id);
    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

app.get('/data', (req, res) => {
    res.json(data);
});


app.post('/data', (req, res) => {
    try {

        const newData = req.body;
        const id = parseInt(newData.id); // Ensure the ID is an integer
        newData.id = id; // Assign the parsed ID back to the newData object
        data.push(newData);
        res.send('Data added');
    } catch (error) {
        res.status(400).json({ error: 'Invalid data format' });
    }
});

app.delete('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        data.splice(index, 1);
        res.send('Data deleted');
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

app.put('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(d => d.id === id);
    if (index !== -1) {
        const updatedData = req.body;
        const updatedId = parseInt(updatedData.id); // Ensure the ID is an integer
        updatedData.id = updatedId;
        data[index] = updatedData;
        res.send('Data updated');
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});



const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});