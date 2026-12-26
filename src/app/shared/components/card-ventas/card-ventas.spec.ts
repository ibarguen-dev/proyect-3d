import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardVentasComponent } from './card-ventas';

describe('CardVentas', () => {
  let component: CardVentasComponent;
  let fixture: ComponentFixture<CardVentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardVentasComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CardVentasComponent);
    component = fixture.componentInstance;
    component.sale = {
      id: '1',
      idProduct: 'p1',
      nameProduct: 'Test Product',
      description: 'Test Description',
      amount: '10',
      price: '100',
      total: '1000',
      date: new Date().toISOString(),
      profits: '200',
      worth: '800',
      product: 'Test Product',
      clientName: 'Test Client'
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
