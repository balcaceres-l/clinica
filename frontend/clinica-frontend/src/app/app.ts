// src/app/app.ts
import { Component, ChangeDetectionStrategy } from '@angular/core'; // Añadir ChangeDetectionStrategy
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header'; 

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent // 2. Añadir HeaderComponent a los imports
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush, // 3. Añadir OnPush
})
export class App {
  // 4. Eliminamos el signal 'title', ya que este componente solo maqueta
}