import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cards } from "./cards/cards";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cards],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto_integrador');
}
