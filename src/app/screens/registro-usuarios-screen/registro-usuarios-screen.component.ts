import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import { Location } from '@angular/common';
import { MatRadioChange } from '@angular/material/radio';
import { AdministradoresService } from 'src/app/services/administradores.service';
import { MaestrosService } from 'src/app/services/maestros.service';
import { AlumnosService } from 'src/app/services/alumnos.service';

@Component({
  selector: 'app-registro-usuarios-screen',
  templateUrl: './registro-usuarios-screen.component.html',
  styleUrls: ['./registro-usuarios-screen.component.scss']
})
export class RegistroUsuariosScreenComponent implements OnInit {

  public tipo:string = "registro-usuarios";
  public editar:boolean = false;
  public rol:string = "";
  public idUser:number = 0;

  //Banderas para el tipo de usuario
  public isAdmin:boolean = false;
  public isAlumno:boolean = false;
  public isMaestro:boolean = false;

  public tipo_user:string = "";

  //JSON para el usuario
  public user : any = {};

  constructor(
    private location : Location,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    public facadeService: FacadeService,
    private administradoresService: AdministradoresService,
    private maestrosService: MaestrosService,
    private alumnosService: AlumnosService,
  ) { }

  ngOnInit(): void {
    //Revisar si se está editando o creando un usuario
    if(this.activatedRoute.snapshot.params['rol'] != undefined) {
    this.rol = this.activatedRoute.snapshot.params['rol'];
    console.log("Rol detectado: ", this.rol); //Acá jala su rol
    }

    //El if valida si existe un parámetro en la URL
    if(this.activatedRoute.snapshot.params['id'] != undefined) {
    this.editar = true; //Si es que entramos a ca, si editq
    //Asignamos a nuestra variable global el valor del ID que viene por L
    this.idUser = this.activatedRoute.snapshot.params['id'];
    console.log("ID User: ", this.idUser);
    //Al iniciar la vista obtiene el usuario por su ID
    this.obtenerUserByID();
    }
  }

  //Obtener usuario por ID
public obtenerUserByID() {
    //Lógica para obtener el usuario según su ID y rol
    console.log("Obteniendo usuario de tipo: ", this.rol, " con ID: ", this.idUser);
    //Aquí se haría la llamada al servicio correspondiente según el rol
    if(this.rol == "administrador"){
      this.administradoresService.obtenerAdminPorID(this.idUser).subscribe(
        (response) => {
          this.user = response;
          console.log("Usuario original obtenido: ", this.user);
          // Asignar datos, soportando respuesta plana o anidada
          this.user.first_name = response.user?.first_name || response.first_name;
          this.user.last_name = response.user?.last_name || response.last_name;
          this.user.email = response.user?.email || response.email;
          this.user.tipo_usuario = this.rol;
          this.isAdmin = true;
        }, (error) => {
          console.log("Error: ", error);
          alert("No se pudo obtener el administrador seleccionado");
        }
      );
    } else if (this.rol == "maestros") {
  this.maestrosService.obtenerMaestroPorID(this.idUser).subscribe(
    (response) => {
      console.log("Maestro original obtenido: ", response);
      this.user = {
        id: response.id,
        clave_maestro: response.clave_maestro,
        first_name: response.user?.first_name || response.first_name,
        last_name: response.user?.last_name || response.last_name,
        email: response.user?.email || response.email,
        telefono: response.telefono,
        rfc: response.rfc,
        curp: response.curp,
        edad: response.edad,
        ocupacion: response.ocupacion,
        materias_json: Array.isArray(response.materias_json)
          ? response.materias_json
          : (typeof response.materias_json === 'string'
              ? JSON.parse(response.materias_json || '[]')
              : []),
        tipo_usuario: this.rol
      };
      this.isMaestro = true;
    },
    (error) => {
      console.error("Error al cargar maestro:", error);
      alert("No se pudo obtener el maestro seleccionado");
    }
  );
    } else if (this.rol == "alumnos") {
  this.alumnosService.obtenerAlumnoPorID(this.idUser).subscribe(
    (response) => {
      console.log("Alumno original obtenido: ", response);
      // Aplanar datos (por si vienen anidados en response.user)
      this.user = {
        id: response.id,
        matricula: response.matricula,
        first_name: response.user?.first_name || response.first_name,
        last_name: response.user?.last_name || response.last_name,
        email: response.user?.email || response.email,
        fecha_nacimiento: response.fecha_nacimiento,
        curp: response.curp,
        rfc: response.rfc,
        edad: response.edad,
        telefono: response.telefono,
        ocupacion: response.ocupacion,
        tipo_usuario: this.rol
      };
      this.isAlumno = true; // o lo que uses para identificar
    },
    (error) => {
      console.error("Error al cargar alumno:", error);
      alert("No se pudo obtener el alumno seleccionado");
      this.location.back();
    }
  );
}

  }

  // Función para conocer que usuario se ha elegido
  public radioChange(event: MatRadioChange) {
    if(event.value == "administrador"){
      this.isAdmin = true;
      this.isAlumno = false;
      this.isMaestro = false;
      this.tipo_user = "administrador";
    }else if (event.value == "alumno"){
      this.isAdmin = false;
      this.isAlumno = true;
      this.isMaestro = false;
      this.tipo_user = "alumno";
    }else if (event.value == "maestro"){
      this.isAdmin = false;
      this.isAlumno = false;
      this.isMaestro = true;
      this.tipo_user = "maestro";
    }
  }
  //Función para regresar a la pantalla anterior
  public goBack() {
    this.location.back();
  }


}
