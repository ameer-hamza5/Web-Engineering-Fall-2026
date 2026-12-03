import express from 'express'
import studentmodel from '../Models/students.js'
const app = express();

app.post('/', (req, res) => {
    try {
        const student = req.body;
        if(!student.name || !student.email || !student.age) {
            return res.status(400).json({ error: 'Missing required fields' });
        }else {
            const newStudent = new studentmodel(req.body);
        newStudent.save().then(() => {
            res.status(201).json({ message: 'Student created successfully' });
        });
        }
        
    } catch (error) {
        res.status(400).json({ error: 'Failed to create student' });
    }
});

app.get('/', async (req, res) => {
    try {
        const students = await studentmodel.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

app.get('/:id', async (req, res) => {
    try {
        const student = await studentmodel.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch student' });
    }
});

app.put('/:id', async (req, res) => {
    try {
        const updatedStudent = await studentmodel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedStudent) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update student' });
    }
});

app.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await studentmodel.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete student' });
    }
});


export default app
