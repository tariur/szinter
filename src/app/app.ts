import { Component, signal } from '@angular/core';
import { Login } from './features/auth/login/login';

@Component({
  imports: [Login],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('szinter');
}
