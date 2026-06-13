import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventorySave } from './inventory-save';

describe('InventorySave', () => {
  let component: InventorySave;
  let fixture: ComponentFixture<InventorySave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventorySave],
    }).compileComponents();

    fixture = TestBed.createComponent(InventorySave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
