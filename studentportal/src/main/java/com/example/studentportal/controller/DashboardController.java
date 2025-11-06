package com.example.studentportal.controller;

import com.example.studentportal.model.Grade;
import com.example.studentportal.repository.CourseRepository;
import com.example.studentportal.repository.GradeRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final CourseRepository courseRepository;
    private final GradeRepository gradeRepository;

    public DashboardController(CourseRepository courseRepository, GradeRepository gradeRepository) {
        this.courseRepository = courseRepository;
        this.gradeRepository = gradeRepository;
    }

    @GetMapping("/{userId}")
    public Map<String, Object> getDashboardData(@PathVariable String userId) {
        Map<String, Object> response = new HashMap<>();

        try {
            // Сабақтар саны
            List<?> courses = courseRepository.findByUserId(userId);
            long courseCount = (courses != null) ? courses.size() : 0;

            // Бағалар
            List<Grade> grades = gradeRepository.findByUserId(userId);
            if (grades == null) grades = new ArrayList<>();

            // Пәндер бойынша орташа баға
            Map<String, Double> subjectAverages = grades.stream()
                    .collect(Collectors.groupingBy(
                            Grade::getCourseName,
                            Collectors.averagingDouble(Grade::getScore)
                    ));

            // Жалпы орташа баға
            double overallAverage = subjectAverages.values().stream()
                    .mapToDouble(Double::doubleValue)
                    .average()
                    .orElse(0.0);

            response.put("courseCount", courseCount);
            response.put("overallAverage", overallAverage);
            response.put("subjectAverages", subjectAverages);

            return response;
        } catch (Exception e) {
            e.printStackTrace(); // Консолде нақты қатені шығарады
            response.put("error", "Серверде қате пайда болды: " + e.getMessage());
            return response;
        }
    }
}
