import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientSave } from './client-save';

describe('ClientSave', () => {
  let component: ClientSave;
  let fixture: ComponentFixture<ClientSave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientSave],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientSave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
