import { Component, input } from '@angular/core';

@Component({
  selector: 'app-name-tag',
  standalone: true,
  imports: [],
  templateUrl: './name-tag.component.html',
  styleUrl: './name-tag.component.css'
})
export class NameTagComponent {
  name = input.required<string>() ;
}
