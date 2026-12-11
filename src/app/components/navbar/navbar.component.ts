import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';
import { SesionService } from 'src/app/services/sesion.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {
  isEncargado: boolean = false;

  constructor(
    private router: Router,
    private loginService: LoginService,
    private sesion: SesionService,
  ) {}

  ngOnInit(): void {
    if (this.sesion.token()) {
      this.loginService.verifyToken().subscribe({
        next: (usuario) => (this.isEncargado = usuario.esEncargado()),
        error: () => (this.isEncargado = false),
      });
    }
  }

  logout() {
    this.sesion.cerrar();
    this.router.navigate(['/login']);
  }
}
