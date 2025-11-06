package com.example.studentportal.controller;

import com.example.studentportal.model.Grade;
import com.example.studentportal.repository.GradeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;



@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins = "http://localhost:5173")
public class GradeController {
    private final GradeRepository gradeRepository;

    public GradeController(GradeRepository gradeRepository) {
        this.gradeRepository = gradeRepository;
    }

    @GetMapping
    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    @GetMapping("/average/{userId}")
    public double getAverageGrade(@PathVariable String userId) {
        List<Grade> grades = gradeRepository.findByUserId(userId);
        if (grades == null || grades.isEmpty()) return 0.0;

        // Grade класының геттеріне (score) сәйкес келетін код
        return grades.stream()
                     .mapToDouble(g -> g.getScore())   // <--- осында getScore() қолданамыз
                     .average()
                     .orElse(0.0);
    }

    @GetMapping("/transcript/{userId}")
    public Map<String, Object> getTranscript(@PathVariable String userId) {
        List<Grade> grades = gradeRepository.findByUserId(userId);
        Map<String, Object> transcript = new HashMap<>();

        if (grades == null || grades.isEmpty()) {
            transcript.put("average", 0.0);
            transcript.put("courses", List.of());
            return transcript;
        }

        // Әр пәннің орташа бағасын есептеу
        Map<String, Double> courseAverages = grades.stream()
            .collect(Collectors.groupingBy(
                Grade::getCourseName,
                Collectors.averagingDouble(Grade::getScore)
            ));

        double totalAverage = courseAverages.values().stream()
            .mapToDouble(Double::doubleValue)
            .average()
            .orElse(0.0);

        transcript.put("average", totalAverage);
        transcript.put("courses", courseAverages);
        return transcript;
    }
}
