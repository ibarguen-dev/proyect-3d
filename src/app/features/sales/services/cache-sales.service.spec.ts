import { TestBed } from '@angular/core/testing';

import { CacheSalesService } from './cache-sales.service';

describe('CacheSalesService', () => {
  let service: CacheSalesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CacheSalesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
