import mongoose from "mongoose";

const connectDB = () => {
    try {
        mongoose.connect('mongodb+srv://ameertarar55_db_user:0bfUGwy8Pakaoeim@cluster0.ngwrgxj.mongodb.net/full_stack_db').then(() => {
            console.log('Connected to MongoDB');
        });
        
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}

export { connectDB };