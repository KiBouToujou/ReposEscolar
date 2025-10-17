import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registro-alumnos',
  templateUrl: './registro-alumnos.component.html',
  styleUrls: ['./registro-alumnos.component.scss']
})
export class RegistroAlumnosComponent implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public alumno: any = {
    matricula: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirmar_password: '',
    fecha_nacimiento: '',
    curp: '',
    rfc: '',
    edad: '',
    telefono: '',
    ocupacion: ''
  };

  public errors: any = {};

  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  constructor(private location: Location) { }

  ngOnInit(): void { }

  // Regresa a la página anterior
  public regresar() {
    this.location.back();
  }

  // Registrar alumno (validación simple)
  public registrar() {
    this.errors = {};

    // Validaciones básicas
    if (!this.alumno.matricula) this.errors.matricula = 'Campo requerido';
    if (!this.alumno.first_name) this.errors.first_name = 'Campo requerido';
    if (!this.alumno.last_name) this.errors.last_name = 'Campo requerido';
    if (!this.alumno.email) this.errors.email = 'Campo requerido';
    if (!this.alumno.password) this.errors.password = 'Campo requerido';
    if (!this.alumno.confirmar_password) this.errors.confirmar_password = 'Campo requerido';
    if (!this.alumno.fecha_nacimiento) this.errors.fecha_nacimiento = 'Campo requerido';
    if (!this.alumno.curp) this.errors.curp = 'Campo requerido';
    if (!this.alumno.rfc) this.errors.rfc = 'Campo requerido';
    if (!this.alumno.edad) this.errors.edad = 'Campo requerido';
    if (!this.alumno.telefono) this.errors.telefono = 'Campo requerido';
    if (!this.alumno.ocupacion) this.errors.ocupacion = 'Campo requerido';

    if (this.alumno.password !== this.alumno.confirmar_password) {
      this.errors.confirmar_password = 'Las contraseñas no coinciden';
    }

    if (Object.keys(this.errors).length > 0) {
      console.warn("Errores de validación", this.errors);
      return;
    }

    console.log("Alumno válido:", this.alumno);
    // Aquí iría la llamada al backend
  }

  // Mostrar/ocultar contraseña
  public showPassword() {
    this.inputType_1 = this.inputType_1 === 'password' ? 'text' : 'password';
    this.hide_1 = !this.hide_1;
  }

  public showPwdPassword() {
    this.inputType_2 = this.inputType_2 === 'password' ? 'text' : 'password';
    this.hide_2 = !this.hide_2;
  }

  // Solo letras y espacios
  public soloLetras(event: KeyboardEvent) {
    const char = event.key;
    const regex = /^[a-zA-Z\s]$/;
    if (!regex.test(char)) {
      event.preventDefault();
    }
  }
}
