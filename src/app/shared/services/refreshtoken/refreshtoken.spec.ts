import { TestBed } from '@angular/core/testing';

import { Refreshtoken } from './refreshtoken';

describe('Refreshtoken', () => {
  let service: Refreshtoken;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Refreshtoken);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
