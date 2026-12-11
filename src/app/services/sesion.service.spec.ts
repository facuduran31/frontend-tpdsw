import { TestBed } from '@angular/core/testing';

import { SesionService } from './sesion.service';

describe('SesionService', () => {
  let sesion: SesionService;

  beforeEach(() => {
    localStorage.clear();
    sesion = TestBed.inject(SesionService);
  });

  it('guarda el token y el legajo juntos', () => {
    sesion.iniciar('un-token', '20001');

    expect(sesion.token()).toBe('un-token');
    expect(sesion.legajo()).toBe('20001');
  });

  it('cerrar borra el token y el legajo, pero no las claves de otras aplicaciones', () => {
    localStorage.setItem('otraApp', 'dato');
    sesion.iniciar('un-token', '20001');

    sesion.cerrar();

    expect(sesion.token()).toBeNull();
    expect(sesion.legajo()).toBeNull();
    expect(localStorage.getItem('otraApp')).toBe('dato');
    localStorage.removeItem('otraApp');
  });
});
