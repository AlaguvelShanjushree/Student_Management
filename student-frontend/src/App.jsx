import { useEffect, useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
// import { getStudents } from "./services/studentService";
// import { searchStudents } from "./services/studentService";
import "./App.css";
import {
  getStudents,
  searchStudents,
  getStudentsPage,
  sortStudents,
  filterByDepartment,
  filterByAge
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [sortField, setSortField] = useState("");
  const [department, setDepartment] = useState("");
  const [age, setAge] = useState(""); 
  const loadStudentsPage = async (pageNo) => {
    try {
      const response = await getStudentsPage(
        pageNo,
        size
      );
  
      setStudents(response.data.content);
      setTotalPages(response.data.totalPages);
  
    } catch (error) {
      console.error(error);
    }
  }; 
  const loadStudents = async () => {
      loadStudentsPage(page);
  };
  const handleSearch = async (value) => {
    setSearchTerm(value);
  
    try {
      if (value.trim() === "") {
        loadStudentsPage(page);
        return;
      }
  
      const response = await searchStudents(value);
      setStudents(response.data);
  
    } catch (error) {
      console.error(error);
    }
  };
  const handleSort = async (field) => {
    setSortField(field);
  
    try {
      const response = await sortStudents(field);
      setStudents(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDepartmentFilter = async (dept) => {
    setDepartment(dept);
  
    try {
  
      if (dept === "") {
        loadStudentsPage(page);
        return;
      }
  
      const response =
        await filterByDepartment(dept);
  
      setStudents(response.data);
  
    } catch (error) {
      console.error(error);
    }
  };
  const handleAgeFilter = async (studentAge) => {
    setAge(studentAge);
  
    try {
  
      if (studentAge === "") {
        loadStudentsPage(page);
        return;
      }
  
      const response =
        await filterByAge(studentAge);
  
      setStudents(response.data);
  
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadStudentsPage(page);
  }, [page]);

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm 
      loadStudents={loadStudents}
      selectedStudent={selectedStudent} 
      setSelectedStudent={setSelectedStudent}

      />

      <hr />
    <div className="controls">
      <input
        type="text"
        placeholder="Search Student..."
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
      />
      <br /><br />
      
      <select
        value={sortField}
        onChange={(e) =>
          handleSort(e.target.value)
        }
      >
        <option value="">
          Sort By
        </option>
      
        <option value="name">
          Name
        </option>
      
        <option value="age">
          Age
        </option>
      
        <option value="department">
          Department
        </option>
      </select>
      
      <select
        value={department}
        onChange={(e) =>
          handleDepartmentFilter(
            e.target.value
          )
        }
      >
        <option value="">
          Filter Department
        </option>
      
        <option value="CSE">
          CSE
        </option>
      
        <option value="IT">
          IT
        </option>
      
        <option value="ECE">
          ECE
        </option>
      
        <option value="EEE">
          EEE
        </option>
      </select>
      
      <input
        type="number"
        placeholder="Filter Age"
        value={age}
        onChange={(e) =>
          handleAgeFilter(
            e.target.value
          )
        }
      />
      </div>
      <StudentList 
      students={students}   
      loadStudents={loadStudents}
      onEdit={setSelectedStudent}
      />
      <div className="pagination">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
      
        <span style={{ margin: "0 15px" }}>
          Page {page + 1} of {totalPages}
        </span>
      
        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;