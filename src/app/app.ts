import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly name = signal('Deepak Ganapathi');
  protected readonly title = signal('Software Engineer 2');
  protected readonly company = signal('Imaginnovate');
  protected readonly location = signal('Visakhapatnam');
  protected readonly experience = signal('5 years of work and 3 years of IT');

  protected readonly email = signal('ganapathideepak97@gmail.com');
  protected readonly phone = signal('+91-7396200220');

  protected readonly skills = signal([
    'Angular',
    'TypeScript',
    'JavaScript',
    'HTML/CSS',
    'Git'
  ]);

}
