import { TestBed } from '@angular/core/testing';

import { ValidationToken } from './validation-token';

describe('ValidationToken', () => {
  let service: ValidationToken;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValidationToken);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
