import mongoose from "mongoose";

const connectDB = () => {
    try {
        const conn = mongoose.connect('mongodb+srv://ameertarar55_db_user:d0S92ydq7S6HW20q@cluster0.zwqa5s3.mongodb.net/')
            .then(() => {
                console.log('MongoDB connected successfully');
            });
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;