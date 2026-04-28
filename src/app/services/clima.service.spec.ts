import { TestBed } from '@angular/core/testing';

import { CimaService } from './clima.service';

describe('CimaService', () => {
  let service: CimaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CimaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
