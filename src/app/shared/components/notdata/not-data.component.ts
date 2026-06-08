import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-not-data',
  imports: [],
  templateUrl: './not-data.component.html',
  styleUrl: './not-data.component.css',
})
export class NotDataComponent {

  @Input() title: string = 'No hay datos';
  @Input() description: string = 'No hay datos para mostrar';
  @Input() icon: string = 'sentiment_dissatisfied';
}
