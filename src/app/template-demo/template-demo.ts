import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Vital for [(ngModel)]

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './template-demo.html',
  styleUrl: './template-demo.css'
})
export class TemplateDemo {
  title = 'Template Driven Demo';

  // Lab variables + new requested fields
  username = '';
  email = '';
  password = '';
  role = '';
  gender = '';        // Radio
  status = '';        // Permanent/Probationary
  comments = '';      // Notes

  submitted = false;

  onSubmit() {
    this.submitted = true;
  }
}
