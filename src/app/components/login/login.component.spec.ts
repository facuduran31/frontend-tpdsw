import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { of, throwError } from 'rxjs';

import { LoginComponent } from './login.component';
import { LoginService } from 'src/app/services/login.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let loginServiceSpy: jasmine.SpyObj<LoginService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let modalSpy: jasmine.SpyObj<NgbModal>;

  beforeEach(async () => {
    localStorage.removeItem('token');

    loginServiceSpy = jasmine.createSpyObj('LoginService', ['login', 'verifyToken']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    modalSpy = jasmine.createSpyObj('NgbModal', ['open']);

    await TestBed.configureTestingModule({
      declarations: [LoginComponent],
      providers: [
        { provide: LoginService, useValue: loginServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: NgbModal, useValue: modalSpy },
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
      of({ isTokenExpirado: false, usuarioAutenticado: { tipoUsuario: 'Docente' } }),
    );
    loginServiceSpy.login.and.returnValue(
      of({ token: 'un-token', usuarioAutenticado: { legajo: '12345' } }),
    );

    component.email = 'adrianmeca@gmail.com';
    component.password = '123456';
    component.login();

    expect(localStorage.getItem('token')).toBe('un-token');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/paneldocente']);
  });

  it('muestra un modal de error si las credenciales son incorrectas', () => {
    loginServiceSpy.login.and.returnValue(
      throwError(() => new Error('credenciales invalidas')),
    );
    modalSpy.open.and.returnValue({
      componentInstance: {},
      result: Promise.resolve('cerrar'),
    } as any);

    component.login();

    expect(modalSpy.open).toHaveBeenCalled();
  });
});
