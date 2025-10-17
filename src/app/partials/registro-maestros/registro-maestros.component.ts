import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { MaestrosService } from 'src/app/services/maestros.service';

@Component({
  selector: 'app-registro-maestros',
  templateUrl: './registro-maestros.component.html',
  styleUrls: ['./registro-maestros.component.scss']
})
export class RegistroMaestrosComponent implements OnInit {

  @Input() rol: string = '';          // <-- input para rol
  @Input() datos_user: any = {};      // <-- input para datos_user

  public maestro: any = {
    id_trabajador: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirmar_password: '',
    fecha_nacimiento: '',
    telefono: '',
    rfc: '',
    cubiculo: '',
    materias: []
  };

  public errors: any = {};

  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  public materias: any[] = [
    { nombre: 'Aplicaciones web', selected: false },
    { nombre: 'Programación 1', selected: false },
    { nombre: 'Bases de datos', selected: false },
    { nombre: 'Tecnologías web', selected: false },
    { nombre: 'Minería de datos', selected: false },
    { nombre: 'Desarrollo móvil', selected: false },
    { nombre: 'Estructuras de datos', selected: false },
    { nombre: 'Administración de redes', selected: false },
    { nombre: 'Ingeniería de software', selected: false },
    { nombre: 'Administración de S.O', selected: false }
  ];

  constructor(
    private location: Location,
    private maestrosService: MaestrosService
  ) { }

  ngOnInit(): void { }

  public regresar() {
    this.location.back();
  }

  public registrar() {
    // Guardar materias seleccionadas
    this.maestro.materias = this.materias.filter(m => m.selected).map(m => m.nombre);

    // Validar datos usando el servicio
    this.errors = this.maestrosService.validarMaestro(this.maestro);

    if (Object.keys(this.errors).length > 0) {
      console.warn("Errores de validación", this.errors);
      return;
    }

    console.log("Maestro válido:", this.maestro);
    // Aquí iría la llamada al backend
  }

  public showPassword() {
    this.inputType_1 = this.inputType_1 === 'password' ? 'text' : 'password';
    this.hide_1 = !this.hide_1;
  }

  public showPwdPassword() {
    this.inputType_2 = this.inputType_2 === 'password' ? 'text' : 'password';
    this.hide_2 = !this.hide_2;
  }

  public soloLetras(event: KeyboardEvent) {
    const char = event.key;
    const regex = /^[a-zA-Z\s]$/;
    if (!regex.test(char)) {
      event.preventDefault();
    }
  }
}
