import Student from '../models/students.model.js';

const addStudent = async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.send("student added successfully");
    } catch (error) {
        res.status(400).send(("Error adding student: " + error.message));
    }
};

const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find({});
        res.json(students);
    } catch (error) {
        res.send ("Error fetching students: " + error.message);
    }
};

export { addStudent, getAllStudents };

