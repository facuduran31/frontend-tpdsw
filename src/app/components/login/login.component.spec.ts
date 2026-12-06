import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { LoginComponent } from './login.component';
import { LoginService } from 'src/app/services/login.service';
import { Usuario } from 'src/app/model/Usuario';
import { DialogService } from 'src/app/services/dialog.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let loginServiceSpy: jasmine.SpyObj<LoginService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let dialogServiceSpy: jasmine.SpyObj<DialogService>;

  beforeEach(async () => {
    localStorage.clear();

    loginServiceSpy = jasmine.createSpyObj('LoginService', ['login', 'verifyToken']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    dialogServiceSpy = jasmine.createSpyObj('DialogService', ['alert', 'confirm']);
    dialogServiceSpy.alert.and.returnValue(Promise.resolve());

    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      imports: [FormsModule],
      providers: [
        { provide: LoginService, useValue: loginServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: DialogService, useValue: dialogServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('guarda el token y redirige segun el rol si el login es correcto', () => {
    loginServiceSpy.verifyToken.and.returnValue(
      of(new Usuario('20001', 'Ana', 'Perez', 'docente@demo.com', 'Docente')),
    );
    loginServiceSpy.login.and.returnValue(
      of({
        token: 'un-token',
        usuarioAutenticado: new Usuario('20001', 'Ana', 'Perez', 'docente@demo.com', 'Docente'),
      }),
    );

    component.email = 'adrianmeca@gmail.com';
    component.password = '123456';
    component.login();

    expect(localStorage.getItem('token')).toBe('un-token');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/paneldocente']);
  });

  it('muestra un dialogo de error si las credenciales son incorrectas', () => {
    loginServiceSpy.login.and.returnValue(
      throwError(() => new Error('credenciales invalidas')),
    );

    component.login();

    expect(dialogServiceSpy.alert).toHaveBeenCalled();
  });
});
