import { TestBed } from '@angular/core/testing';

import { AdministrationS } from './administration-s';

describe('AdministrationS', () => {
  let service: AdministrationS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdministrationS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
