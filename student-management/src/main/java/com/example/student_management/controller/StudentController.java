package com.example.student_management.controller;

import com.example.student_management.entity.Student;
import com.example.student_management.service.StudentService;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Optional;
import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }
    @PostMapping
    public ResponseEntity<Student> addStudent(@Valid @RequestBody Student student) {
    
        Student saved = service.addStudent(student);
        return ResponseEntity.ok(saved);
    }
    // GET ALL
    @GetMapping
    public List<Student> getAllStudents() {
        return service.getAllStudents();
    }
    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {

        Optional<Student> student = service.getStudentById(id);

        if (student.isPresent()) {
            return ResponseEntity.ok(student.get());
        } else {
            return ResponseEntity.badRequest().body("Student not found");
        }
    }
    //GET /students/sort?field=name
    @GetMapping("/sort")
    public List<Student> sortStudents(@RequestParam String field) {
        return service.getStudentsSorted(field);
    }
    //GET /students/page?page=0&size=5
    @GetMapping("/page")
    public Page<Student> getStudents(
            @RequestParam int page,
            @RequestParam int size) {
    
        return service.getStudents(page, size);
    }
    //GET /students/search?name=John
    @GetMapping("/search")
    public List<Student> searchStudent(
    
            @RequestParam String name) {
    
        return service.searchByName(name);
    }
    //GET /students/age?age=20
    @GetMapping("/age")
    public List<Student> getByAge(@RequestParam Integer age) {
        return service.getByAge(age);
    }
    //GET /students/department?department=CSE
    @GetMapping("/department")
    public List<Student> getDepartment(
    
            @RequestParam String department){
    
        return service.getDepartment(department);
    }
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody Student student) {
    
        Student updated = service.updateStudent(id, student);
        return ResponseEntity.ok(updated);
    }
    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {    
        service.deleteStudent(id);    
        return ResponseEntity.ok("Student deleted successfully");
    }
}