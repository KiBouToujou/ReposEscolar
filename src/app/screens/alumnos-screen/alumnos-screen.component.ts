import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EliminarUserModalComponent } from 'src/app/Modals/eliminar-user-modal/eliminar-user-modal.component';
import { AlumnosService } from 'src/app/services/alumnos.service';
import { FacadeService } from 'src/app/services/facade.service';
import { MatDialog } from '@angular/material/dialog';


export interface DatosAlumno {
  id: number;
  matricula: string;
  first_name: string;
  last_name: string;
  nombre_completo: string;
  email: string;
  fecha_nacimiento: string;
  edad: number;
  telefono: string;
  curp: string;
  rfc: string;
  ocupacion: string;
}

@Component({
  selector: 'app-alumnos-screen',
  templateUrl: './alumnos-screen.component.html',
  styleUrls: ['./alumnos-screen.component.scss']
})
export class AlumnosScreenComponent implements OnInit, AfterViewInit {

  public name_user: string = "";
  public rol: string = "";
  public token: string = "";
  public lista_alumnos: DatosAlumno[] = [];

  displayedColumns: string[] = [
    'matricula',
    'nombre',
    'email',
    'fecha_nacimiento',
    'edad',
    'curp',
    'rfc',
    'telefono',
    'ocupacion',
    'editar',
    'eliminar'
  ];

  dataSource = new MatTableDataSource<DatosAlumno>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    public facadeService: FacadeService,
    public alumnosService: AlumnosService,
    private router: Router,
    private dialog: MatDialog

  ) {}

  ngOnInit(): void {
    this.name_user = this.facadeService.getUserCompleteName();
    this.rol = this.facadeService.getUserGroup();
    this.token = this.facadeService.getSessionToken();

    if (this.token === "") {
      this.router.navigate(["/"]);
      return;
    }

    if (this.rol !== 'administrador') {
      this.displayedColumns = this.displayedColumns.filter(col => col !== 'editar' && col !== 'eliminar');
    }

    this.obtenerAlumnos();
  }

  ngAfterViewInit(): void {
  }

  public obtenerAlumnos() {
    this.alumnosService.obtenerListaAlumnos().subscribe(
      (response) => {
        this.lista_alumnos = response.map((a: any) => ({
          id: a.id,
          matricula: a.matricula,
          first_name: a.user.first_name,
          last_name: a.user.last_name,
          nombre_completo: a.user.first_name + " " + a.user.last_name,
          email: a.user.email,
          fecha_nacimiento: a.fecha_nacimiento,
          edad: a.edad,
          telefono: a.telefono,
          curp: a.curp,
          rfc: a.rfc,
          ocupacion: a.ocupacion
        }));

        this.dataSource.data = this.lista_alumnos;

        setTimeout(() => {
          if (this.paginator) {
            this.dataSource.paginator = this.paginator;
          }
          if (this.sort) {
            this.dataSource.sort = this.sort;
            this.dataSource.sortingDataAccessor = (item: DatosAlumno, property: string) => {
              if (property === 'nombre') {
                return (item.nombre_completo || '').toLowerCase();
              }
              const value = (item as any)[property];
              if (typeof value === 'string') {
                return value.toLowerCase();
              }
              return value;
            };
          }
        });
      },
      (error) => {
        console.error("Error al obtener alumnos:", error);
        alert("No se pudo obtener la lista de alumnos");
      }
    );
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public goEditar(idUser: number) {
    this.router.navigate(["registro-usuarios/alumnos/" + idUser]);
  }




  public delete(idUser: number) {
    // Se obtiene el ID del usuario en sesión, es decir, quien intenta eliminar
        const userIdSession = Number(this.facadeService.getUserId());
        // --------- Pero el parametro idUser (el de la función) es el ID del maestro que se quiere eliminar ---------
        // Administrador puede eliminar cualquier maestro
        // Maestro solo puede eliminar su propio registro
        if (this.rol === 'administrador' || (this.rol === 'alumno' && userIdSession === idUser)) {
          //Si es administrador o es maestro, es decir, cumple la condición, se puede eliminar
          const dialogRef = this.dialog.open(EliminarUserModalComponent,{
            data: {id: idUser, rol: 'alumno'}, //Se pasan valores a través del componente
            height: '288px',
            width: '328px',
          });

        dialogRef.afterClosed().subscribe(result => {
          if(result.isDelete){
            console.log("Alumno eliminado");
            alert("Alumno eliminado correctamente.");
            //Recargar página
            window.location.reload();
          }else{
            alert("Alumno no se ha podido eliminar.");
            console.log("No se eliminó el alumno");
          }
        });
        }else{
          alert("No tienes permisos para eliminar este alumno.");
        }
      }
}
