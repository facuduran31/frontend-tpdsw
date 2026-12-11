import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { DialogService } from 'src/app/services/dialog.service';

import { MiPerfilComponent } from './mi-perfil.component';

describe('MiPerfilComponent', () => {
  let component: MiPerfilComponent;
  let fixture: ComponentFixture<MiPerfilComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MiPerfilComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [HttpClientTestingModule, RouterTestingModule, FormsModule, MatDialogModule],
    }).compileComponents();

    fixture = TestBed.createComponent(MiPerfilComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    spyOn(TestBed.inject(DialogService), 'alert').and.resolveTo();

    component.perfil = {
      legajo: '20001',
      nombre: 'Martín',
      apellido: 'López',
      email: 'docente@demo.com',
      tipoUsuario: 'Docente',
      password: '',
      passwordActual: '',
    };
  });

  it('una contraseña nueva sin la actual no llega a la API', () => {
    component.perfil.password = 'nueva2026';

    component.onSubmit();

    http.expectNone((pedido) => pedido.method === 'PUT');
  });

  it('sin contraseña nueva no manda ningún campo de contraseña', () => {
    component.onSubmit();

    const pedido = http.expectOne((p) => p.method === 'PUT' && p.url.endsWith('/api/docentes/20001'));
    expect(pedido.request.body.password).toBeUndefined();
    expect(pedido.request.body.passwordActual).toBeUndefined();
  });

  it('con la actual y la nueva manda las dos', () => {
    component.perfil.password = 'nueva2026';
    component.perfil.passwordActual = 'salademo2026';

    component.onSubmit();

    const pedido = http.expectOne((p) => p.method === 'PUT');
    expect(pedido.request.body.password).toBe('nueva2026');
    expect(pedido.request.body.passwordActual).toBe('salademo2026');
  });
});
