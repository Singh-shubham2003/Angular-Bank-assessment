import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RecordTableComponent } from './record-table/record-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RecordTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'banking-assessment';
}
