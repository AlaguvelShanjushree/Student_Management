import { deleteStudent } from "../services/studentService";
function StudentList({ students, loadStudents,onEdit  }) {

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      loadStudents();
    } catch (error) {
      console.error(error);
    }
  };

  return (
  <div className="table-container">
    <h2>Student List</h2>

    <table className="student-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.department}</td>
            <td>{student.age}</td>

            <td>
              <button className="edit-btn" onClick={() => onEdit(student)}>
                Edit
              </button>

              <button className="delete-btn"
                onClick={() => handleDelete(student.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    
  </div>
);
}

export default StudentList;