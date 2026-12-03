import express from 'express';
import connectDB from './config/db.js';


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import router  from './routers/students.router.js';


app.use('/students', router);


app.get('/', (req, res) => {
    res.send('Hello, World! ok');
});



const port = 3000;

app.listen(port, () => {
    connectDB();
    console.log('Server is running on port 3000');
});