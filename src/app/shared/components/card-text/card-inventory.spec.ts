import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { CardInventoryComponent } from './card-inventory';

describe('CardInventoryComponent', () => {
  let component: CardInventoryComponent;
  let fixture: ComponentFixture<CardInventoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardInventoryComponent, HttpClientModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CardInventoryComponent);
    component = fixture.componentInstance;
    component.item = {
      id: '1',
      name: 'Test Product',
      description: 'Test Description',
      price: '100',
      profit: '20',
      stock: 5,
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
