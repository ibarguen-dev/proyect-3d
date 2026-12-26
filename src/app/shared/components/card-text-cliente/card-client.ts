import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card-client',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-client.html',
  styleUrl: './card-client.css',
})
export class CardClientComponent {
  @Input() item!: any;

  @Output() edit = new EventEmitter<void>();
  @Output() view = new EventEmitter<void>();

  onEdit() {
    this.edit.emit();
  }

  onView() {
    console.log("emit")
    this.view.emit();
  }
}
