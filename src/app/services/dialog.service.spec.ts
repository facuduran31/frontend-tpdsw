import { TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';

import { DialogService } from './dialog.service';

describe('DialogService', () => {
  let service: DialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [MatDialogModule] });
    service = TestBed.inject(DialogService);
    // No se abre el diálogo de verdad: se espía alert() para ver qué mensaje recibiría
    spyOn(service, 'alert').and.resolveTo();
  });

  it('un 400 con errores por campo muestra un renglón por cada uno', async () => {
    await service.errorGenerico({
      status: 400,
      error: {
        mensaje: 'Datos inválidos',
        errores: [
          { campo: 'descripcion', mensaje: 'La descripción puede tener hasta 45 caracteres' },
          { campo: 'materia', mensaje: 'Ingresá la materia' },
        ],
      },
    });

    expect(service.alert).toHaveBeenCalledWith(
      '• La descripción puede tener hasta 45 caracteres\n• Ingresá la materia',
      'Revise el formulario',
    );
  });

  it('un error sin detalle muestra el mensaje de la API', async () => {
    await service.errorGenerico({ status: 409, error: { mensaje: 'Ya existe un usuario con ese email' } });

    expect(service.alert).toHaveBeenCalledWith('Ya existe un usuario con ese email', 'Se ha producido un error');
  });

  it('un 401 no muestra nada: de eso se encarga el interceptor', async () => {
    await service.errorGenerico({ status: 401 });

    expect(service.alert).not.toHaveBeenCalled();
  });
});
