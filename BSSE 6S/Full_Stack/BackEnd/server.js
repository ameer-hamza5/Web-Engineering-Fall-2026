import express from 'express'
import { connectDB } from './config/db.js'

import studentRoute from './routes/student.route.js';
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = 2000;

app.use('/students', studentRoute);



app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
});