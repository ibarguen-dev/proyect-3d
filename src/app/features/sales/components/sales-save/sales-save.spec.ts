import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesSave } from './sales-save';

describe('SalesSave', () => {
  let component: SalesSave;
  let fixture: ComponentFixture<SalesSave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesSave],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesSave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
