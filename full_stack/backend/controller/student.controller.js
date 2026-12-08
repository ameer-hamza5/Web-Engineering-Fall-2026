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
const updateStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        const updatedStudent = await Student.findByIdAndUpdate(studentId, req.body, { new: true });
        if (!updatedStudent) {
            return res.status(404).send("Student not found");
        }
        res.send("Student updated successfully");
    } catch (error) {
        res.status(400).send("Error updating student: " + error.message);
    }
};
const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        const deletedStudent = await Student.findByIdAndDelete(studentId);
        if (!deletedStudent) {
            return res.status(404).send("Student not found");
        }
        res.send("Student deleted successfully");
    } catch (error) {
        res.status(400).send("Error deleting student: " + error.message);
    }
};

export { addStudent, getAllStudents, updateStudent, deleteStudent };
