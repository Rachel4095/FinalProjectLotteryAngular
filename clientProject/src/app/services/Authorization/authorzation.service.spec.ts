import { TestBed } from '@angular/core/testing';

import { AuthorzationService } from './authorzation.service';

describe('AuthorzationService', () => {
  let service: AuthorzationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthorzationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
