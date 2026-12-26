import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { CardClientComponent } from './card-client';

describe('CardClientComponent', () => {
  let component: CardClientComponent;
  let fixture: ComponentFixture<CardClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardClientComponent, HttpClientModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CardClientComponent);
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
