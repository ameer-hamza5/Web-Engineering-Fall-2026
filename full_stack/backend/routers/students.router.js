import express from "express";
import Student from '../models/students.model.js';
const router = express.Router();
import { addStudent, getAllStudents} from '../controller/student.controller.js';


router.post('/add', addStudent);
router.get('/getAll', getAllStudents);



export default router;