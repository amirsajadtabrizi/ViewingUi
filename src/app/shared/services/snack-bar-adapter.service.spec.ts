import { TestBed } from '@angular/core/testing';

import { SnackBarAdapterService } from './snack-bar-adapter.service';

describe('SnackBarAdapterService', () => {
  let service: SnackBarAdapterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SnackBarAdapterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
