import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { MaestrosService } from 'src/app/services/maestros.service';
import { FacadeService } from 'src/app/services/facade.service';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-registro-maestros',
  templateUrl: './registro-maestros.component.html',
  styleUrls: ['./registro-maestros.component.scss']
})
export class RegistroMaestrosComponent implements OnInit {
  public editar: boolean = false;

  @Input() rol: string = '';
  @Input() datos_user: any = {};

  public maestro: any = {};
  public errors: any = {};
  public errorMessage: string = '';

  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  public areasInvestigacion: string[] = [
  'Inteligencia Artificial',
  'Desarrollo Web',
  'Bases de Datos',
  'Redes y Comunicaciones',
  'Minería de Datos',
  'Seguridad Informática',
  'Sistemas Embebidos'
];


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
    private maestrosService: MaestrosService,
    private facadeService: FacadeService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) { }

 ngOnInit(): void {
  const id = this.activatedRoute.snapshot.params['id'];
  this.editar = !!id;
  if (id) {
    // Modo edición
    this.maestrosService.obtenerMaestroPorID(+id).subscribe({
      next: (data) => {
        this.maestro = {
          id: data.id,
          id_trabajador: data.id_trabajador,
          first_name: data.user?.first_name || data.first_name,
          last_name: data.user?.last_name || data.last_name,
          email: data.user?.email || data.email,
          telefono: data.telefono,
          rfc: data.rfc,
          curp: data.curp,
          edad: data.edad,
          ocupacion: data.ocupacion,
          materias_json: Array.isArray(data.materias_json)
            ? data.materias_json
            : (typeof data.materias_json === 'string'
                ? JSON.parse(data.materas_json || '[]')
                : []),
          password: '',
          confirmar_password: '',
          rol: 'maestro'
        };
      },
      error: (err) => {
        alert('No se pudo cargar el maestro');
        this.location.back();
      }
    });
  } else {
    // Modo registro
    this.maestro = this.maestrosService.esquemaMaestro();
    this.maestro.rol = this.rol || 'maestro';
  }
}

  public regresar() {
    this.location.back();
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

  public registrar() {
    // Guardar materias seleccionadas como arreglo JSON
    const materiasSeleccionadas = this.materias.filter(m => m.selected).map(m => m.nombre);
    this.maestro.materias_json = materiasSeleccionadas;

    // Validaciones
    this.errors = this.maestrosService.validarMaestro(this.maestro);
    if (Object.keys(this.errors).length > 0) {
      console.warn("Errores de validación", this.errors);
      return;
    }

    this.maestro.rol = 'maestro';

    this.maestrosService.registrarMaestro(this.maestro, this.facadeService.getSessionToken()).subscribe({
      next: res => {
        console.log("Maestro registrado:", res);
        alert("Maestro registrado correctamente");
        this.maestro = this.maestrosService.esquemaMaestro();
        this.materias.forEach(m => m.selected = false);
      },
      error: err => {
        console.error("Error al registrar:", err);
        this.errorMessage = err.error?.message || "Error al registrar el maestro";
      }
    });
  }

  public actualizar() {
  this.errors = {};
  this.errors = this.maestrosService.validarMaestro(this.maestro);
  if (Object.keys(this.errors).length > 0) return false;

  this.maestrosService.actualizarMaestro(this.maestro).subscribe(
    (response) => {
      alert("Maestro actualizado exitosamente");
      console.log("Maestro actualizado: ", response);
      this.router.navigate(["administrador"]);
    },
    (error) => {
      alert("Error al actualizar maestro");
      console.error("Error al actualizar maestro: ", error);
    }
  );
}

}
