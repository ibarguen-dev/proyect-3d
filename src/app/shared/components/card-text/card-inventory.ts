import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-card-inventory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-inventory.html',
  styleUrl: './card-inventory.css',
})
export class CardInventoryComponent {
  @Input() item!: any;

  @Output() edit = new EventEmitter<void>();
  @Output() view = new EventEmitter<string>();

  onEdit() {
    this.edit.emit();
  }

  onView() {
    this.view.emit();
  }
}
