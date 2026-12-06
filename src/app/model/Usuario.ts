import { TipoUsuario } from './tipos';

// Usuario logueado, tal como lo devuelve GET /api/login/verify.
export class Usuario {
  constructor(
    public legajo: string,
    public nombre: string,
    public apellido: string,
    public email: string,
    public tipoUsuario: TipoUsuario,
  ) {}

  esEncargado(): boolean {
    return this.tipoUsuario === 'Encargado';
  }
}
