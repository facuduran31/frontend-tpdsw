import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { RequerimientosService } from './requerimientos.service';

describe('RequerimientosService', () => {
  let service: RequerimientosService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(RequerimientosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
