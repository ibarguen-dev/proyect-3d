import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterSaleComponent } from './filter-sale.component';

describe('FilterSaleComponent', () => {
  let component: FilterSaleComponent;
  let fixture: ComponentFixture<FilterSaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterSaleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FilterSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
