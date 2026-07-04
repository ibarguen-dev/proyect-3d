import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardUserComponent } from './card-user';

describe('CardUserComponent', () => {
  let component: CardUserComponent;
  let fixture: ComponentFixture<CardUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardUserComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CardUserComponent);
    component = fixture.componentInstance;
    component.item = {
      id: '1',
      name: 'Juan Pérez',
      user: 'juanp',
      email: 'juan@example.com',
      phone: '3001234567',
      rol: { name: 'Administrador' },
      isActive: true,
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should compute initials from first and last name', () => {
    expect(component.initials()).toBe('JP');
  });

  it('should emit edit when onEdit is called', () => {
    const spy = jasmine.createSpy('edit');
    component.edit.subscribe(spy);
    component.onEdit();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit view when onView is called', () => {
    const spy = jasmine.createSpy('view');
    component.view.subscribe(spy);
    component.onView();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit delete when onDelete is called', () => {
    const spy = jasmine.createSpy('delete');
    component.delete.subscribe(spy);
    component.onDelete();
    expect(spy).toHaveBeenCalled();
  });
});