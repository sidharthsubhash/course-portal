import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';

import { Enrollment } from '../../models/enrollment.model';
import { EnrollmentService } from '../../services/enrollment';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './my-courses.html',
  styleUrl: './my-courses.css'
})
export class MyCoursesComponent implements OnInit {

  enrollments: Enrollment[] = [];

  constructor(private enrollmentService: EnrollmentService) {}

  ngOnInit(): void {
    this.enrollments = this.enrollmentService.getMyCourses();
  }

  remove(id: number): void {
    this.enrollmentService.removeEnrollment(id);
    this.enrollments = this.enrollmentService.getMyCourses();
  }
}
