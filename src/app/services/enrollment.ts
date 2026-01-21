import { Injectable } from '@angular/core';
import { Enrollment } from '../models/enrollment.model';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private storageKey = "myEnrollments";

  getMyCourses(): Enrollment[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || "[]");
  }

  enrollCourse(enrollment: Enrollment): void {
    const current = this.getMyCourses();
    current.push(enrollment);
    localStorage.setItem(this.storageKey, JSON.stringify(current));
  }

  removeEnrollment(id: number): void {
    const current = this.getMyCourses();
    const updated = current.filter(e => e.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(updated));
  }

  isAlreadyEnrolled(courseId: number, email: string): boolean {
    const current = this.getMyCourses();
    return current.some(e => e.courseId === courseId && e.studentEmail === email);
  }
}
