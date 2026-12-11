import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { DialogService } from 'src/app/services/dialog.service';

import { AddComputadoraComponent } from './add-computadora.component';

describe('AddComputadoraComponent', () => {
  let component: AddComputadoraComponent;
  let fixture: ComponentFixture<AddComputadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddComputadoraComponent],
      // <app-navbar> se ignora: acá solo se prueba que el componente se cree.
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        FormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatSelectModule,
        MatInputModule,
        MatTableModule,
        MatCheckboxModule,
        MatButtonModule,
        NoopAnimationsModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddComputadoraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('si la computadora no se guarda, borra la imagen que acababa de subir', () => {
    const http = TestBed.inject(HttpTestingController);
    spyOn(TestBed.inject(DialogService), 'errorGenerico').and.resolveTo();
    component.archivo = new File(['x'], 'foto.png', { type: 'image/png' });

    component.onSubmit();
    http.expectOne((p) => p.method === 'POST' && p.url.endsWith('/api/archivos')).flush({ id: 7, imagen: 'uploads/7.png' });
    http
      .expectOne((p) => p.method === 'POST' && p.url.endsWith('/api/computadoras'))
      .flush({ mensaje: 'Laboratorio no encontrado' }, { status: 404, statusText: 'Not Found' });

    http.expectOne((p) => p.method === 'DELETE' && p.url.endsWith('/api/archivos/7'));
    expect(component.computadora.imagen).toBeNull();
    expect(component.guardando).toBeFalse();
  });
});
