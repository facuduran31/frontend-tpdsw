import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ComputadorasService } from './computadoras.service';

describe('ComputadorasService', () => {
  let service: ComputadorasService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(ComputadorasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
