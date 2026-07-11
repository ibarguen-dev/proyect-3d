import { TestBed } from '@angular/core/testing';

import { RoleS } from './role-s';

describe('RoleS', () => {
  let service: RoleS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoleS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
