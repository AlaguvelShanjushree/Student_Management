package com.example.student_management.service;

import com.example.student_management.entity.Student;
import com.example.student_management.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

@Service
public class StudentService {
    private final StudentRepository repository;
    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }
    //POST
    public Student addStudent(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        return repository.save(student);
    }
    
    // GET ALL
    public List<Student> getAllStudents() {
        return repository.findAll();
    }
    // GET BY ID
    public Optional<Student> getStudentById(Long id) {
        return repository.findById(id);
    }
    //Sorting
     public List<Student> getStudentsSorted(String field) {
        return repository.findAll(Sort.by(Sort.Direction.ASC, field));
    }

    //Pagination
    public Page<Student> getStudents(int page, int size) {
    
        return repository.findAll(PageRequest.of(page, size));
    }
    //Seaching
    public List<Student> searchByName(String name) {
        return repository.findByNameContainingIgnoreCase(name);
    }
    //Filtering
    //Department
    public List<Student> getDepartment(String department){
        return repository.findByDepartment(department);
    }
    //Age
    public List<Student> getByAge(Integer age) {
        return repository.findByAge(age);
    }
    // PUT
    public Student updateStudent(Long id, Student student) {
    
        Student existingStudent = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    
        // Check if email is changed and already exists
        if (!existingStudent.getEmail().equals(student.getEmail())
                && repository.existsByEmail(student.getEmail())) {        
            throw new RuntimeException(
                    "Email already used by another student");
        }
        existingStudent.setName(student.getName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setDepartment(student.getDepartment());
        existingStudent.setAge(student.getAge());    
        return repository.save(existingStudent);
    }
    // DELETE
    public void deleteStudent(Long id) {    
        Student existingStudent = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));    
        repository.delete(existingStudent);
    }
}