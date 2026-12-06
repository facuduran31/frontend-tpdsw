import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { CardComponent } from './card.component';
import { DialogService } from 'src/app/services/dialog.service';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let dialogServiceSpy: jasmine.SpyObj<DialogService>;

  beforeEach(async () => {
    dialogServiceSpy = jasmine.createSpyObj('DialogService', ['confirm']);

    await TestBed.configureTestingModule({
      declarations: [CardComponent],
      imports: [RouterTestingModule],
      providers: [{ provide: DialogService, useValue: dialogServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    component.id = 7;
    component.titulo = 'ID: 7';
    fixture.detectChanges();
  });

  function clickEnBorrar() {
    const boton = fixture.nativeElement.querySelector('button[aria-label="Eliminar"]');
    boton.click();
  }

  it('emite eliminar con el id cuando se confirma el borrado', async () => {
    dialogServiceSpy.confirm.and.returnValue(Promise.resolve(true));
    const emitidos: number[] = [];
    component.eliminar.subscribe((id: number) => emitidos.push(id));

    clickEnBorrar();
    await fixture.whenStable();

    expect(emitidos).toEqual([7]);
  });

  it('no emite eliminar si se cancela la confirmacion', async () => {
    dialogServiceSpy.confirm.and.returnValue(Promise.resolve(false));
    const emitidos: number[] = [];
    component.eliminar.subscribe((id: number) => emitidos.push(id));

    clickEnBorrar();
    await fixture.whenStable();

    expect(emitidos).toEqual([]);
  });
});
