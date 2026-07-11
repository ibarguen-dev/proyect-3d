import { TestBed } from '@angular/core/testing';

import { CreationUserS } from './creation-user-s';

describe('CreationUserS', () => {
  let service: CreationUserS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreationUserS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
