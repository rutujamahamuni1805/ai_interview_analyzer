package com.example.ai_interview.controller;

import com.example.ai_interview.model.User;
import com.example.ai_interview.model.Answer;
import com.example.ai_interview.repository.UserRepository;
import com.example.ai_interview.repository.AnswerRepository;
import com.example.ai_interview.service.GroqService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/interview")
@CrossOrigin(origins = "http://localhost:3000")
public class InterviewController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private GroqService groqService;

    // SESSION (optional future use)
    private Map<String, List<String>> sessionMap = new HashMap<>();

    // =========================
    // START INTERVIEW
    // =========================
    @PostMapping("/start")
    public String startInterview(@RequestParam String email,
                                 @RequestParam String role) {

        List<String> questions = getQuestionPool(role);

        if (questions.isEmpty()) {
            return "No questions found for role";
        }

        int index = new Random().nextInt(questions.size());

        String selectedQuestion = questions.get(index);

        System.out.println("EMAIL: " + email);
        System.out.println("ROLE: " + role);
        System.out.println("QUESTION: " + selectedQuestion);

        return selectedQuestion;
    }

    // =========================
    // ANSWER + GROQ EVALUATION
    // =========================
    @PostMapping("/answer")
    public String submitAnswer(@RequestParam String email,
                               @RequestParam String question,
                               @RequestParam String answer) {

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return "User not found";
        }

        User user = userOpt.get();

        Answer a = new Answer();
        a.setEmail(email);
        a.setRole(user.getRole());
        a.setQuestion(question);
        a.setAnswer(answer);

        answerRepository.save(a);

        // 🔥 GROQ AI RESPONSE (Rating + Improvement)
        String aiResponse = groqService.getAIResponse(question, answer);

        return aiResponse;
    }

    // =========================
    // QUESTION BANK (10 ROLES)
    // =========================
    private List<String> getQuestionPool(String role) {

        switch (role) {

            case "JAVA_DEVELOPER":
                return Arrays.asList(
                        "What is Java?",
                        "Explain OOP concepts",
                        "What is JVM?",
                        "Difference between JDK and JRE?",
                        "What is Spring Boot?",
                        "What is REST API?",
                        "What is constructor in Java?"
                );

            case "PYTHON_DEVELOPER":
                return Arrays.asList(
                        "What is Python?",
                        "What is list vs tuple?",
                        "What is dictionary?",
                        "What is PIP?",
                        "What is NumPy?",
                        "What is Pandas?"
                );

            case "FRONTEND_DEVELOPER":
                return Arrays.asList(
                        "What is HTML?",
                        "What is CSS?",
                        "What is JavaScript?",
                        "What is React?",
                        "What is DOM?",
                        "What are hooks in React?"
                );

            case "BACKEND_DEVELOPER":
                return Arrays.asList(
                        "What is backend?",
                        "What is REST API?",
                        "What is database?",
                        "What is Spring Boot?",
                        "What is authentication?",
                        "What is microservices?"
                );

            case "FULL_STACK_DEVELOPER":
                return Arrays.asList(
                        "Frontend vs Backend?",
                        "What is full stack development?",
                        "What is MERN stack?",
                        "What is REST API?",
                        "What is deployment?",
                        "What is MVC?"
                );

            case "DATA_ANALYST":
                return Arrays.asList(
                        "What is data analysis?",
                        "What is Excel used for?",
                        "What is SQL?",
                        "What is data visualization?",
                        "What is dashboard?",
                        "What is data cleaning?"
                );

            case "DATA_SCIENTIST":
                return Arrays.asList(
                        "What is machine learning?",
                        "What is AI?",
                        "What is regression?",
                        "What is classification?",
                        "What is clustering?",
                        "What is data preprocessing?"
                );

            case "DEVOPS_ENGINEER":
                return Arrays.asList(
                        "What is DevOps?",
                        "What is CI/CD?",
                        "What is Docker?",
                        "What is Kubernetes?",
                        "What is Jenkins?",
                        "What is cloud computing?"
                );

            case "ANDROID_DEVELOPER":
                return Arrays.asList(
                        "What is Android?",
                        "What is Activity?",
                        "What is Intent?",
                        "What is Kotlin?",
                        "What is RecyclerView?",
                        "What is APK?"
                );

            case "QA_ENGINEER":
                return Arrays.asList(
                        "What is software testing?",
                        "What is manual testing?",
                        "What is automation testing?",
                        "What is test case?",
                        "What is bug lifecycle?",
                        "What is Selenium?"
                );

            default:
                return Arrays.asList(
                        "Tell me about yourself",
                        "What are your strengths?",
                        "What are your weaknesses?",
                        "Why should we hire you?",
                        "Where do you see yourself?",
                        "Explain your project"
                );
        }
    }
}