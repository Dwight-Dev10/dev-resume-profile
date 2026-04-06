import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';
import { CommonModule } from '@angular/common'; 
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, MatCardModule,  MatButtonModule, MatTabsModule, MatListModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  skills = {
  languages: ['Java', 'Python', 'C#', 'JavaScript', 'TypeScript'],
  tools: ['Git', 'Docker', 'AWS', 'MongoDB'],
  frameworks: ['Angular', 'React', 'Node.js', 'Spring Boot']
};
}
