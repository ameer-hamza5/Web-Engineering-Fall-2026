const express = require('express');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = 3000;

data = [
    { id: 1, city: 'Karachi', country: 'Pakistan', Code: 1234 },
    { id: 2, city: 'Lahore', country: 'Pakistan', Code: 5678 },
    { id: 3, city: 'Islamabad', country: 'Pakistan', Code: 9012 }
];

app.get('/data', (req, res) => {
    res.json(data);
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
app.post('/data', (req, res) => {
    
    try {

        
        const newData = req.body;

        const id = parseInt(newData.id); // Ensure the ID is an integer
        newData.id = id; // Assign the parsed ID back to the newData object
        data.push(newData);
        res.send('Data added');
    } catch (error) {
        console.error('Error adding data:', error);
        res.status(500).send('Internal Server Error');
        return;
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
app.put('/data/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        const id= parseInt(req.body.id); // Ensure the ID is an integer
        data[index] = req.body;
        data[index].id = id; // Assign the parsed ID back to the data object
        res.send('Data updated');
    } else {
        res.status(404).send('Data not found');
    }
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});