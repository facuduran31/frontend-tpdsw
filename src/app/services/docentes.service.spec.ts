import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { DocentesService } from './docentes.service';

describe('DocentesService', () => {
  let service: DocentesService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(DocentesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
