import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  // Updated hardcoded course data
  private courses: Course[] = [

    {
      id: 1,
      title: "Frontend Foundations",
      description: "Build strong foundations in modern frontend development.",
      duration: "10 Weeks",
      level: "Beginner",
      category: "Web Development",
      instructor: {
        id: 201,
        name: "Rahul Verma",
        email: "rahul.verma@gmail.com",
        experience: 6,
        specialization: "HTML, CSS, UI Design"
      },
      modules: [
        {
          title: "Web Basics",
          topics: ["Internet Basics", "HTML Structure", "Best Practices"]
        },
        {
          title: "Styling Web Pages",
          topics: ["CSS Basics", "Flexbox", "Responsive Design"]
        }
      ]
    },

    {
      id: 2,
      title: "Advanced TypeScript",
      description: "Master TypeScript for scalable application development.",
      duration: "4 Weeks",
      level: "Advanced",
      category: "Programming",
      instructor: {
        id: 202,
        name: "Ananya Sharma",
        email: "ananya@gmail.com",
        experience: 5,
        specialization: "TypeScript & Angular"
      },
      modules: [
        {
          title: "Type System",
          topics: ["Union Types", "Generics", "Type Guards"]
        },
        {
          title: "Advanced Concepts",
          topics: ["Decorators", "Namespaces", "Modules"]
        }
      ]
    },

    {
      id: 3,
      title: "Core Java Programming",
      description: "Understand Java fundamentals with real-world examples.",
      duration: "6 Weeks",
      level: "Beginner",
      category: "Programming",
      instructor: {
        id: 203,
        name: "Karthik R",
        email: "karthik@gmail.com",
        experience: 7,
        specialization: "Java & Backend Development"
      },
      modules: [
        {
          title: "Java Basics",
          topics: ["JVM", "Variables", "Data Types", "Loops"]
        },
        {
          title: "Object Oriented Programming",
          topics: ["Encapsulation", "Inheritance", "Polymorphism"]
        }
      ]
    },

    {
      id: 4,
      title: "Responsive Web Design",
      description: "Design mobile-friendly and responsive websites.",
      duration: "8 Weeks",
      level: "Beginner",
      category: "Web Development",
      instructor: {
        id: 204,
        name: "Neha Kulkarni",
        email: "neha@gmail.com",
        experience: 4,
        specialization: "CSS & UX Design"
      },
      modules: [
        {
          title: "Modern HTML",
          topics: ["Semantic HTML", "Accessibility", "SEO Basics"]
        },
        {
          title: "Advanced CSS",
          topics: ["Flexbox", "Grid", "Media Queries"]
        }
      ]
    },

    {
      id: 5,
      title: "JavaScript for Web Apps",
      description: "Learn JavaScript to create dynamic web applications.",
      duration: "5 Weeks",
      level: "Intermediate",
      category: "Programming",
      instructor: {
        id: 205,
        name: "Mohit Singh",
        email: "mohit@gmail.com",
        experience: 6,
        specialization: "JavaScript & Frontend"
      },
      modules: [
        {
          title: "JavaScript Essentials",
          topics: ["Scope", "Functions", "Arrays", "Objects"]
        },
        {
          title: "Browser APIs",
          topics: ["DOM", "Events", "Local Storage"]
        }
      ]
    },

    {
      id: 6,
      title: "SQL & Database Design",
      description: "Learn relational databases and SQL from scratch.",
      duration: "4 Weeks",
      level: "Beginner",
      category: "Database",
      instructor: {
        id: 206,
        name: "Suresh Iyer",
        email: "suresh@gmail.com",
        experience: 8,
        specialization: "Databases & SQL"
      },
      modules: [
        {
          title: "Database Fundamentals",
          topics: ["RDBMS Concepts", "Primary Keys", "Constraints"]
        },
        {
          title: "SQL Queries",
          topics: ["Joins", "Subqueries", "Aggregate Functions"]
        }
      ]
    },

    // 🔹 NEW COURSE 1
    {
      id: 7,
      title: "Angular Basics",
      description: "Get started with Angular framework step by step.",
      duration: "6 Weeks",
      level: "Beginner",
      category: "Web Development",
      instructor: {
        id: 207,
        name: "Pooja Menon",
        email: "pooja@gmail.com",
        experience: 5,
        specialization: "Angular & SPA Development"
      },
      modules: [
        {
          title: "Angular Introduction",
          topics: ["What is Angular?", "Project Setup", "Folder Structure"]
        },
        {
          title: "Core Concepts",
          topics: ["Components", "Templates", "Data Binding"]
        }
      ]
    },

    // 🔹 NEW COURSE 2
    {
      id: 8,
      title: "Backend Basics with Node.js",
      description: "Learn backend development using Node.js and Express.",
      duration: "5 Weeks",
      level: "Intermediate",
      category: "Backend Development",
      instructor: {
        id: 208,
        name: "Amit Joshi",
        email: "amit@gmail.com",
        experience: 6,
        specialization: "Node.js & REST APIs"
      },
      modules: [
        {
          title: "Node.js Fundamentals",
          topics: ["Node Architecture", "NPM", "Modules"]
        },
        {
          title: "REST APIs",
          topics: ["Express", "Routing", "Middleware"]
        }
      ]
    }

  ];

  getAllCourses(): Course[] {
    return this.courses;
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }
}
