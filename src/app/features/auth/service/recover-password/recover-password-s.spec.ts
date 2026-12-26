import { TestBed } from '@angular/core/testing';

import { RecoverPasswordS } from './recover-password-s';

describe('RecoverPasswordS', () => {
  let service: RecoverPasswordS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecoverPasswordS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
