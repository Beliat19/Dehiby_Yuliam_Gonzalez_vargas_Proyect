import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prestamo } from './prestamo/prestamo';

@Component({
  imports: [RouterOutlet, Prestamo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mi-proyecto');
}
