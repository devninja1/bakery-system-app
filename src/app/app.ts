import { Component, signal } from '@angular/core';
import { FullLayout } from './shared/layout/full-layout/full-layout';

@Component({
  selector: 'app-root',
  imports: [ FullLayout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bakery-system-app');
}
