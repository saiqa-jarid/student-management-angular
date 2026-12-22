// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-student-card',
//   styleUrl: './student-card.css',
//   templateUrl: './student-card.html',
// })
// export class StudentCard {}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  name: string;
  studentId: string;
  email: string;
  course: string;
  contact: string;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  // Student List
  students: Student[] = [
    {
      name: 'Ali Ahmed',
      studentId: 'STU001',
      email: 'ali@gmail.com',
      course: 'Web Development',
      contact: '03001234567'
    },
    {
      name: 'Sara Khan',
      studentId: 'STU002',
      email: 'sara@gmail.com',
      course: 'Graphic Designing',
      contact: '03111234567'
    },
    {
      name: 'Ahmed Raza',
      studentId: 'STU003',
      email: 'ahmed@gmail.com',
      course: 'Angular Development',
      contact: '03221234567'
    }
  ];

  // Form Fields
  studentName: string = '';
  studentId: string = '';
  email: string = '';
  course: string = '';
  contact: string = '';

  // Edit Mode
  editMode: boolean = false;
  editIndex: number = -1;

  // Add / Update Student
  saveStudent() {

    if (
      this.studentName.trim() === '' ||
      this.studentId.trim() === '' ||
      this.email.trim() === '' ||
      this.course.trim() === '' ||
      this.contact.trim() === ''
    ) {
      alert('Please fill all student details!');
      return;
    }

    const student: Student = {
      name: this.studentName,
      studentId: this.studentId,
      email: this.email,
      course: this.course,
      contact: this.contact
    };

    if (this.editMode) {

      this.students[this.editIndex] = student;
      alert('Student Updated Successfully!');

    } else {

      const exists = this.students.some(
        s => s.studentId === this.studentId
      );

      if (exists) {
        alert('Student ID already exists!');
        return;
      }

      this.students.push(student);
      alert('Student Added Successfully!');
    }

    this.clearForm();
  }

  // Edit Student
  editStudent(index: number) {

    const student = this.students[index];

    this.studentName = student.name;
    this.studentId = student.studentId;
    this.email = student.email;
    this.course = student.course;
    this.contact = student.contact;

    this.editMode = true;
    this.editIndex = index;

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Delete Student
  deleteStudent(index: number) {

    const confirmDelete = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.students.splice(index, 1);
      alert('Student Deleted Successfully!');

      this.clearForm();
    }
  }

  // Clear Form
  clearForm() {

    this.studentName = '';
    this.studentId = '';
    this.email = '';
    this.course = '';
    this.contact = '';

    this.editMode = false;
    this.editIndex = -1;
  }

}

