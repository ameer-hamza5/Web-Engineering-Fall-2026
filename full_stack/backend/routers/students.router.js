import express from "express";
import Student from '../models/students.model.js';
const router = express.Router();
import { addStudent, getAllStudents, updateStudent, deleteStudent} from '../controller/student.controller.js';


router.post('/add', addStudent);
router.get('/getAll', getAllStudents);
router.put('/update/:id', updateStudent);
router.delete('/delete/:id', deleteStudent);



export default router;