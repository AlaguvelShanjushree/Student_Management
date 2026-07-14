import { useState, useEffect } from "react";
import axios from "axios";
import { updateStudent } from "../services/studentService";

function StudentForm({ loadStudents ,selectedStudent}) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    department: "",
    age: ""
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    console.log("Selected Student:", selectedStudent);
  
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
  
      return () => clearTimeout(timer);
    }
  }, [successMessage]);
  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => {
        setErrorMessage("");
      }, 3000);
  
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);
  
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    console.log("Submitting Student:", student);
    
    try {
  
      if (student.id) {
        await updateStudent(student.id, student);
        setSuccessMessage("Student updated successfully.");
      } else {
        await axios.post(
          "http://localhost:8081/students",
          student
        );
        setSuccessMessage("Student added successfully.");
      }
  
      loadStudents();
  
      setStudent({
        id: null,
        name: "",
        email: "",
        department: "",
        age: ""
      });
  
    } 
    catch (error) {
      if (error.response) {
    
        if (error.response.data === "Email already exists") {
          setErrorMessage("This email is already registered.");
        }
    
        else if (
          error.response.data ===
          "Email already used by another student"
        ) {
          setErrorMessage(
            "This email belongs to another student."
          );
        }
    
        else {
          setErrorMessage(error.response.data);
        }
    
      } else {
        setErrorMessage("Something went wrong.");
      }
    
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}className="student-form">
        {successMessage && (
            <p className="success">
              {successMessage}
            </p>
          )}
        
          {errorMessage && (
            <p className="error">
              {errorMessage}
            </p>
          )}
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={student.department}
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={student.age}
        onChange={handleChange}
      />
      <button type="submit">
        {student.id ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;