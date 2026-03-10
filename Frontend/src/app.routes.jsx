import {createBrowserRouter} from "react-router-dom";
import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";
import Protected from "./features/auth/components/Protected.jsx";
import Home from "./features/interview/pages/Home.jsx";
import Interview from "./features/interview/pages/Interview.jsx";

const reportJson = {
  "matchScore": 92,
  "technicalQuestions": [
    {
      "question": "You've built several full-stack applications using React and Node.js. Can you describe a challenging performance issue you encountered in one of your projects and how you approached debugging and resolving it, particularly on either the frontend or backend?",
      "answer": "This question aims to assess the candidate's practical problem-solving skills, debugging methodologies, and understanding of performance optimization in a real-world context, aligning with the job's 'Optimize applications for performance and scalability' responsibility.",
      "intention": "Assess practical problem-solving, debugging, and performance optimization skills in React/Node.js."
    },
    {
      "question": "The job involves designing and maintaining MongoDB databases and implementing RESTful APIs. How would you design a robust REST API for a feature like user authentication and authorization in a Node.js/Express application, considering security best practices and database interactions?",
      "answer": "This question probes the candidate's understanding of REST API design, security considerations (authentication/authorization), and how to integrate with MongoDB, directly addressing 'Implement RESTful APIs' and 'Design and maintain MongoDB databases'.",
      "intention": "Evaluate understanding of REST API design, security (auth/auth), and MongoDB integration in Node.js/Express."
    },
    {
      "question": "You mentioned building reusable frontend components using React. Can you walk me through your process for designing a reusable component, for example, a 'Button' or 'Modal' component, ensuring it's flexible, accessible, and maintainable for different parts of an application?",
      "answer": "This question directly relates to the 'Build reusable frontend components using React' responsibility. It assesses the candidate's thought process for component design, reusability principles, and awareness of best practices like accessibility.",
      "intention": "Assess understanding of React component design principles, reusability, and best practices."
    }
  ],
  "behavioralQuestions": [
    {
      "question": "The job requires collaboration with designers and product teams. Can you describe a situation from your project experience where you had to collaborate closely with others (e.g., project partners, designers for UI/UX) to achieve a common goal? What challenges did you face and how did you overcome them?",
      "answer": "This question assesses the candidate's collaboration skills, ability to work in a team, and handle interpersonal challenges, directly addressing the 'Collaborate with designers and product teams' responsibility.",
      "intention": "Evaluate collaboration skills, teamwork, and conflict resolution."
    },
    {
      "question": "You've worked on several complex projects like a Video Conferencing Platform and a Code Collaboration Platform. Describe a time when you faced a significant technical challenge or had to learn a completely new technology to complete a project. How did you approach it, and what was the outcome?",
      "answer": "This question aims to understand the candidate's problem-solving approach, initiative in learning new technologies, and resilience when facing difficulties, aligning with 'Good problem solving skills' and 'passionate about learning new technologies'.",
      "intention": "Assess problem-solving skills, adaptability, and initiative in learning new technologies."
    }
  ],
  "skillGaps": [
    {
      "skill": "System Design for Scalability",
      "severity": "Medium"
    },
    {
      "skill": "In-depth Cloud Deployment Experience",
      "severity": "Low"
    }
  ],
  "preparationPlans": [
    {
      "day": 1,
      "focus": "System Design Fundamentals",
      "tasks": [
        "Review common system design patterns (e.g., microservices, load balancing, caching, message queues).",
        "Study how to design scalable web applications, focusing on database scaling (sharding, replication) and API Gateway concepts.",
        "Practice designing a simple system like a URL shortener or a chat application, considering trade-offs."
      ]
    },
    {
      "day": 2,
      "focus": "Cloud Deployment & DevOps Basics",
      "tasks": [
        "Familiarize with a specific cloud provider (e.g., AWS EC2, S3, Lambda, or Heroku/Vercel for simpler deployments).",
        "Understand CI/CD pipelines and how they automate deployments for React/Node.js applications.",
        "Deploy a small full-stack application (e.g., one of your projects) to a cloud platform to gain hands-on experience."
      ]
    },
    {
      "day": 3,
      "focus": "Advanced React & Node.js Concepts + Interview Practice",
      "tasks": [
        "Deep dive into React hooks, context API, and performance optimization techniques (e.g., memoization, lazy loading).",
        "Review Node.js event loop, asynchronous programming, and error handling best practices.",
        "Practice common data structures and algorithms problems, focusing on those relevant to web development (e.g., array manipulation, string processing, graph traversal for social networks)."
      ]
    }
  ]
}

const router = createBrowserRouter([
    {
        path: "/Login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        
        path: "/",
        element: <Protected><Home /></Protected>,
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview/></Protected>,
    }

]);

export default router;