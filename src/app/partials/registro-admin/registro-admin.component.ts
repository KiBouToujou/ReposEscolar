import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AdministradoresService } from 'src/app/services/administradores.service';
import { FacadeService } from 'src/app/services/facade.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-admin',
  templateUrl: './registro-admin.component.html',
  styleUrls: ['./registro-admin.component.scss']
})
export class RegistroAdminComponent implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public admin: any = {};
  public errors: any = {};
  public editar: boolean = false;

  public token: string = '';
  public idUser: string = '';

  public hide_1: boolean = false;
  public hide_2: boolean = false;
  public inputType_1: string = 'password';
  public inputType_2: string = 'password';

  constructor(
    private location: Location,
    private administradoresService: AdministradoresService,
    private facadeService: FacadeService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) { }

ngOnInit(): void {
  const id = this.activatedRoute.snapshot.params['id'];

  if (id) {
    this.editar = true;
    this.administradoresService.obtenerAdminPorID(+id).subscribe({
      next: (data) => {
        // ✅ Aplanamos los datos para que coincidan con tu formulario
        this.admin = {
          // Campos del administrador
          id: data.id,
          clave_admin: data.clave_admin,
          telefono: data.telefono,
          rfc: data.rfc,
          edad: data.edad,
          ocupacion: data.ocupacion,
          // Campos del usuario (anidados en data.user)
          first_name: data.user?.first_name || '',
          last_name: data.user?.last_name || '',
          email: data.user?.email || '',
          // Campos de contraseña (vacíos en edición)
          password: '',
          confirmar_password: ''
        };
        console.log('Admin aplanado:', this.admin);
      },
      error: (err) => {
        console.error('Error al cargar admin:', err);
        alert('No se pudo obtener el administrador seleccionado');
        this.location.back();
      }
    });
  } else {
    // Modo registro nuevo
    this.admin = this.administradoresService.esquemaAdmin();
    this.admin.rol = this.rol || 'administrador';
  }
}
  public regresar() {
    this.location.back();
  }

  public registrar() {
    this.errors = this.administradoresService.validarAdmin(this.admin, this.editar);

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.admin.rol = this.admin.rol || 'administrador';

    console.log("Payload que se enviará:", this.admin);

    this.administradoresService.registrarAdmin(this.admin).subscribe({
      next: (res) => {
        console.log('Administrador registrado:', res);
      },
      error: (err) => {
        console.error('Error al registrar:', err);
      }
    });
  }

  public actualizar() {

  this.errors = {};
  this.errors = this.administradoresService.validarAdmin(this.admin, this.editar);

  if (Object.keys(this.errors).length > 0) {
    return false;
  }

  // Ejecutamos el servicio de actualización
  this.administradoresService.actualizarAdmin(this.admin).subscribe(
    (response) => {
      alert("Administrador actualizado exitosamente");
      console.log("Administrador actualizado: ", response);
      this.router.navigate(["administrador"]);
    },
    (error) => {
      alert("Error al actualizar administrador");
      console.error("Error al actualizar administrador: ", error);
    }
  );

}


  public showPassword() {
    this.inputType_1 = this.inputType_1 === 'password' ? 'text' : 'password';
    this.hide_1 = !this.hide_1;
  }

  public showPwdPassword() {
    this.inputType_2 = this.inputType_2 === 'password' ? 'text' : 'password';
    this.hide_2 = !this.hide_2;
  }

  public soloNumeros(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }

  public soloLetras(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    if (
      !((charCode >= 65 && charCode <= 90) ||
        (charCode >= 97 && charCode <= 122) ||
        charCode === 32)
    ) {
      event.preventDefault();
    }
  }

}
