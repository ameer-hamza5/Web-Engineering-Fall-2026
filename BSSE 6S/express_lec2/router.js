const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Product = require('./models/product.model');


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

app.post('/products', (req, res) => {
    try {
        const product = new Product(req.body);
        product.save()
            .then(() => res.json({ message: 'Product created successfully' }))
            
       
    } catch (error) {
        res.status(400).json({ error: 'Failed to create product' });
    }
});

app.get('/products', async(req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
        
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve products' });
    }
});

app.get('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        console.log('Received ID:', id); // Log the received ID for debugging
        const product = await Product.findById(id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }

    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve product' });
    }
});
app.put('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
     const product = await Product.findByIdAndUpdate(id, req.body);
        if (product) {
            res.send("product updated");
        } else {
            res.status(404).json({ error: 'Product not found' });
    }
        
    } catch {
        res.send("somting went wrong ");
    }
    
    
});

app.delete('/products/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findByIdAndDelete(id);
        if (product) {
            res.send("product deleted");
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch {
        res.send("somting went wrong ");
    }
});
const port = 1000;
try {
    mongoose.connect('mongodb+srv://ameertarar55_db_user:0bfUGwy8Pakaoeim@cluster0.ngwrgxj.mongodb.net/')
        .then(() => console.log('Connected!'));
}catch (error) {
    console.error('Error connecting to MongoDB:', error);
}
  
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
}); 