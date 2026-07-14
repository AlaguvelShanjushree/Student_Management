package com.example.student_management.repository;

import com.example.student_management.entity.Student;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmail(String email);
    List<Student> findByName(String name);
    List<Student> findByNameContaining(String name);
    List<Student> findByNameContainingIgnoreCase(String name);
    List<Student> findByNameIgnoreCaseContaining(String name);
    List<Student> findByDepartment(String department);
    List<Student> findByAge(Integer  age);
}