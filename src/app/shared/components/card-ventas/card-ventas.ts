import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
// import { Sales } from '../../../features/sales/model/sales';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-ventas',
  imports: [CommonModule],
  templateUrl: './card-ventas.html',
  styleUrl: './card-ventas.css',
})
export class CardVentasComponent implements OnInit {
  ngOnInit(): void {
  }
  // @Input() sale!: Sales;
  // @Output() edit = new EventEmitter<string>();
  // @Output() delete = new EventEmitter<string>();
  // @Output() view = new EventEmitter<string>();
  onEdit() {
    //this.edit.emit(this.sale.id);
  }

  onDelete() {
    //this.delete.emit(this.sale.id);
  }

  onView() {
    //this.view.emit(this.sale.id);
  }
}
