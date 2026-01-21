import { Routes } from '@angular/router';

import { CourseListComponent } from './components/course-list/course-list';
import { CourseDetailComponent } from './components/course-detail/course-detail';
import { EnrollmentFormComponent } from './components/enrollment-form/enrollment-form';
import { MyCoursesComponent } from './components/my-courses/my-courses';

export const routes: Routes = [
  { path: '', component: CourseListComponent },
  { path: 'course/:id', component: CourseDetailComponent },
  { path: 'enroll/:id', component: EnrollmentFormComponent },
  { path: 'my-courses', component: MyCoursesComponent },
  { path: '**', redirectTo: '' }
];
