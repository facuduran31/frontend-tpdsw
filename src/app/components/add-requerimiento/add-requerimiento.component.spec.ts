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

import { AddRequerimientoComponent } from './add-requerimiento.component';

describe('AddRequerimientoComponent', () => {
  let component: AddRequerimientoComponent;
  let fixture: ComponentFixture<AddRequerimientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddRequerimientoComponent],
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

    fixture = TestBed.createComponent(AddRequerimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('un doble clic en Enviar manda un solo POST', () => {
    const http = TestBed.inject(HttpTestingController);
    component.requerimiento.tipoRequerimiento = 'Otro';
    component.requerimiento.descripcion = 'Falta un cable HDMI';
    fixture.detectChanges();

    const boton: HTMLButtonElement = fixture.nativeElement.querySelector('fieldset > button');
    boton.click();
    fixture.detectChanges(); // el botón queda deshabilitado
    boton.click();

    const pedidos = http.match((pedido) => pedido.method === 'POST');
    expect(pedidos.length).toBe(1);
    expect(boton.disabled).toBeTrue();
  });
});
