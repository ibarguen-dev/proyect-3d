import { Component, Input, Output, EventEmitter, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-user',
  imports: [CommonModule],
  templateUrl: './card-user.html',
  styleUrl: './card-user.css',
})
export class CardUserComponent {
  @Input() item!: any;

  @Output() edit = new EventEmitter<void>();
  @Output() view = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  initials = computed(() => {
    const name = (this.item?.name ?? '').toString().trim();
    if (!name) {
      return '?';
    }
    const parts = name.split(/\s+/).filter(Boolean);
    const first = parts[0]?.[0] ?? '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
    return (first + last).toUpperCase();
  });

  statusLabel = computed(() => {
    const item = this.item;
    if (item?.isActive === undefined) {
      return 'Activo';
    }
    return item.isActive ? 'Activo' : 'Inactivo';
  });

  onEdit() {
    this.edit.emit();
  }

  onView() {
    this.view.emit();
  }

  onDelete() {
    this.delete.emit();
  }
}