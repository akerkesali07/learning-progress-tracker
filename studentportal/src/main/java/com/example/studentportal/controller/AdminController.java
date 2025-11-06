package com.example.studentportal.controller;

import com.example.studentportal.model.Course;
import com.example.studentportal.model.Grade;
import com.example.studentportal.model.User;
import com.example.studentportal.repository.CourseRepository;
import com.example.studentportal.repository.GradeRepository;
import com.example.studentportal.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final GradeRepository gradeRepository;

    public AdminController(UserRepository userRepository, CourseRepository courseRepository, GradeRepository gradeRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.gradeRepository = gradeRepository;
    }

    // 🔹 Барлық студенттерді көру
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 🔹 Барлық пәндерді көру
    @GetMapping("/courses")
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // 🔹 Пән қосу
    @PostMapping("/courses")
    public Course addCourse(@RequestBody Course course) {
        return courseRepository.save(course);
    }

    // 🔹 Баға енгізу
    @PostMapping("/grades")
    public Grade addGrade(@RequestBody Grade grade) {
        return gradeRepository.save(grade);
    }

    // 🔹 Барлық бағаларды көру
    @GetMapping("/grades")
    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    // 🔹 Пайдаланушыны жою
    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable String id) {
        userRepository.deleteById(id);
    }
}
