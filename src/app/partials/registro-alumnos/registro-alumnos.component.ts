import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { AlumnosService } from 'src/app/services/alumnos.service';
import { FacadeService } from 'src/app/services/facade.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-registro-alumnos',
  templateUrl: './registro-alumnos.component.html',
  styleUrls: ['./registro-alumnos.component.scss']
})
export class RegistroAlumnosComponent implements OnInit {
public editar: boolean = false;

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public alumno: any = {
    rol: '',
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
  public errorMessage: string = '';

  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  constructor(
    private location: Location,
    private alumnosService: AlumnosService,
    private facadeService: FacadeService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) { }

ngOnInit(): void {
  const id = this.activatedRoute.snapshot.params['id'];
  this.editar = !!id;

  if (id) {
    // Modo edición
    this.alumnosService.obtenerAlumnoPorID(+id).subscribe({
      next: (data) => {
        this.alumno = {
          id: data.id,
          matricula: data.matricula,
          first_name: data.user?.first_name || data.first_name,
          last_name: data.user?.last_name || data.last_name,
          email: data.user?.email || data.email,
          fecha_nacimiento: data.fecha_nacimiento,
          curp: data.curp,
          rfc: data.rfc,
          edad: data.edad,
          telefono: data.telefono,
          ocupacion: data.ocupacion,
          password: '',
          confirmar_password: '',
          rol: 'alumno'
        };
      },
      error: (err) => {
        alert('No se pudo cargar el alumno');
        this.location.back();
      }
    });
  } else {
    // Modo registro
    this.alumno = this.alumnosService.esquemaAlumno();
    this.alumno.rol = this.rol || 'alumno';
  }
}

  // Regresa a la página anterior
  public regresar() {
    this.location.back();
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

  // Registrar alumno
  public registrar() {
    this.errors = {};
    this.errorMessage = '';

    // Validar localmente
    this.errors = this.alumnosService.validarAlumno(this.alumno, false);

    if (Object.keys(this.errors).length > 0) {
      console.warn("Errores de validación", this.errors);
      return;
    }

    // Asignar rol antes de enviar
    this.alumno.rol = 'alumno';

    // Llamada al backend con token
    this.alumnosService.registrarAlumno(this.alumno).subscribe({
      next: res => {
        console.log("Alumno registrado:", res);
        alert("Alumno registrado correctamente"); // o mensaje más elegante en tu UI
        // Opcional: limpiar formulario
        this.alumno = this.alumnosService.esquemaAlumno();
      },
      error: err => {
        console.error("Error al registrar:", err);
        // Mostrar mensaje de error del backend en UI
        this.errorMessage = err.error?.message || "Error al registrar el alumno";
      }
    });
  }

  public actualizar() {
  this.errors = {}
  this.errors = this.alumnosService.validarAlumno(this.alumno, true);
  if (Object.keys(this.errors).length > 0) return false;

  this.alumnosService.actualizarAlumno(this.alumno).subscribe(
    (response) => {
      alert("Alumno actualizado exitosamente");
      console.log("Alumno actualizado: ", response);
      this.router.navigate(["administrador"]);
    },
    (error) => {
      alert("Error al actualizar administrador");
      console.error("Error al actualizar administrador: ", error);
    }
  );
}
}
