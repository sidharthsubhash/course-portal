import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course';
import { EnrollmentService } from '../../services/enrollment';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MatInputModule, MatButtonModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.css'
})
export class EnrollmentFormComponent implements OnInit {

  course?: Course;
  courseId!: number;

  enrollForm;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService
  ) {
    // Fix for "fb used before initialization"
    this.enrollForm = this.fb.group({
      studentName: ['', Validators.required],
      studentEmail: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.courseId = Number(this.route.snapshot.paramMap.get('id'));
    this.course = this.courseService.getCourseById(this.courseId);
  }

  submitForm(): void {
    if (!this.course) {
      alert("Course not found!");
      return;
    }

    if (this.enrollForm.invalid) {
      alert("Please fill all details correctly!");
      return;
    }

    const name = this.enrollForm.value.studentName!;
    const email = this.enrollForm.value.studentEmail!;

    if (this.enrollmentService.isAlreadyEnrolled(this.course.id, email)) {
      alert("You are already enrolled in this course!");
      return;
    }

    const enrollmentData = {
      id: Date.now(),
      studentName: name,
      studentEmail: email,
      courseId: this.course.id,
      courseTitle: this.course.title,
      enrolledDate: new Date().toISOString().split("T")[0]
    };

    this.enrollmentService.enrollCourse(enrollmentData);

    alert("Enrollment Successful!");
    this.router.navigate(['/my-courses']);
  }
}
