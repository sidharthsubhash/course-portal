import { Instructor } from "./instructor.model";

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  category: string;
  instructor: Instructor;
  modules: CourseModule[];
}
