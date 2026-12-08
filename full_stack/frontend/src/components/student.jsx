import { useState } from "react";


function StudentManagement() {

    // Store all students
    const [students, setStudents] = useState([]);

    // Store input values
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    // Store the ID of the student being edited
    const [editId, setEditId] = useState(null);


    // CREATE AND UPDATE STUDENT
    const handleSubmit = async (e) => {

        e.preventDefault();

        const studentData = {
            name: name,
            email: email,
            age: Number(age)
        };

        try {

            // UPDATE STUDENT
            if (editId !== null) {

                const response = await fetch(
                    `http://localhost:3000/students/update/${editId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(studentData)
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to update student");
                }

                alert("Student Updated Successfully!");

            }

            // ADD NEW STUDENT
            else {

                const response = await fetch(
                    "http://localhost:3000/students/add",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(studentData)
                });

                if (!response.ok) {
                    throw new Error("Failed to add student");
                }

                alert("Student Added Successfully!");

            }

            // Clear form
            setName("");
            setEmail("");
            setAge("");
            setEditId(null);

            // Refresh student list
            getStudents();

        } catch (error) {
            alert(error.message);
        }

    };


    // READ ALL STUDENTS
    const getStudents = () => {

        
        fetch("http://localhost:3000/students/getall")
            .then((res) => res.json())
            .then((data) => {
                setStudents(data);
            })
            .catch((error) => {
            alert("Error fetching students: " + error.message);
        });
    };


    // DELETE STUDENT
    const deleteStudent = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:3000/students/delete/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete student");
            }

            alert("Student Deleted Successfully!");

            getStudents();

        } catch (error) {
            alert(error.message);
        }

    };


    // EDIT STUDENT
    const editStudent = (student) => {

        setName(student.name);
        setEmail(student.email);
        setAge(student.age);
        setEditId(student._id);

    };


    // DISPLAY FRONTEND
    return (

        <div className="container">

            


            <h2>
               update or add student
            </h2>

            <form onSubmit={handleSubmit}>

                <input type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Enter Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="1"
                    required
                />

                <button type="submit">
                    Update Student or Add Student
                </button>

            </form>


            {/* GET ALL STUDENTS */}

            <h2>All Students</h2>

            <button onClick={getStudents}>
                Load Students
            </button>


            {/* DISPLAY STUDENTS */}

            {students.map((student) => (

                <div className="student-card" key={student._id}>

                    <h3>{student.name}</h3>

                    <p>Email: {student.email}</p>

                    <p>Age: {student.age}</p>

                    <button onClick={() => editStudent(student)}>
                        Edit
                    </button>

                    <button
                        onClick={() => deleteStudent(student._id)}
                        className="delete-btn"
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>

    );

}

export default StudentManagement;