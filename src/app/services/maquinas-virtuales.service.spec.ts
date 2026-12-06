import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { MaquinasVirtualesService } from './maquinas-virtuales.service';

describe('MaquinasVirtualesService', () => {
  let service: MaquinasVirtualesService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(MaquinasVirtualesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
