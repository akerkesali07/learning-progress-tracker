package com.example.studentportal.controller;

import com.example.studentportal.model.Course;
import com.example.studentportal.service.CourseService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @GetMapping
    public List<Course> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Course create(@RequestBody Course course) {
        return service.create(course);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        service.delete(id);
    }

    @GetMapping("/user/{userId}")
    public List<Course> getCoursesByUser(@PathVariable String userId) {
        return service.getCoursesByUser(userId);
    }

    // 🔹 Жаңа қосылған әдіс — курс санын алу
    @GetMapping("/count/{userId}")
    public long getCourseCount(@PathVariable String userId) {
        return service.getCourseCount(userId);
    }
}
