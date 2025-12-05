import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { FacadeService } from 'src/app/services/facade.service';
import { MateriasService } from 'src/app/services/materias.service';
import { EliminarUserModalComponent } from 'src/app/Modals/eliminar-user-modal/eliminar-user-modal.component';

export interface DatosMateria {
  id: number;
  nrc: string;
  nombre: string;
  seccion: string;
  dias_json: string[];
  hora_inicio: string;
  hora_fin: string;
  salon: string;
  programa: string;
  profesor: string;
  creditos: number;
}

@Component({
  selector: 'app-materias-screen',
  templateUrl: './materias-screen.component.html',
  styleUrls: ['./materias-screen.component.scss']
})
export class MateriasScreenComponent implements OnInit, AfterViewInit {

  public name_user: string = "";
  public rol: string = "";
  public token: string = "";
  public lista_materias: any[] = [];

  displayedColumns: string[] = [
    'nrc',
    'nombre',
    'seccion',
    'dias_json',
    'horario',
    'salon',
    'programa',
    'profesor',
    'creditos',
    'editar',
    'eliminar'
  ];

  dataSource = new MatTableDataSource<DatosMateria>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    public facadeService: FacadeService,
    public materiasService: MateriasService,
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

    this.obtenerMaterias();
  }

  ngAfterViewInit(): void {}

  public obtenerMaterias() {
    this.materiasService.obtenerListaMaterias().subscribe(
      (response) => {
        const programaMap: any = {
          "1": "Ingeniería en Ciencias de la Computación",
          "2": "Licenciatura en Ciencias de la Computación",
          "3": "Ingeniería en Tecnologías de la Información"
        };

        // Mapeo de datos
        this.lista_materias = response.map((m: any) => ({
          id: m.id,
          nrc: m.nrc,
          nombre: m.nombre,
          seccion: m.seccion,
          dias_json: m.dias_json,
          hora_inicio: m.hora_inicio,
          hora_fin: m.hora_fin,
          salon: m.salon,
          programa: programaMap[m.programa_educativo] || m.programa_educativo,
          profesor: m.profesor_asignado
            ? `${m.profesor_asignado.user.first_name} ${m.profesor_asignado.user.last_name}`
            : "Sin asignar",
          creditos: m.creditos
        }));

        // Asignar datos al dataSource
        this.dataSource.data = this.lista_materias;

        // Configurar Paginator y Sort DESPUÉS de obtener datos
        setTimeout(() => {
          if (this.paginator) {
            this.dataSource.paginator = this.paginator;
          }
          if (this.sort) {
            this.dataSource.sort = this.sort;
            this.dataSource.sortingDataAccessor = (item: DatosMateria, property: string) => {
              if (property === 'horario') {
                return (item.hora_inicio + item.hora_fin).toLowerCase();
              }
              const value = (item as any)[property];
              return typeof value === 'string' ? value.toLowerCase() : value;
            };
          }
        });
      },
      (error) => {
        console.error("Error al obtener la lista de materias: ", error);
        alert("No se pudo obtener la lista de materias");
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

  public goEditar(idMateria: number) {
    this.router.navigate(["registro-materias/" + idMateria]);
  }

  public delete(idMateria: number) {
    const userIdSession = Number(this.facadeService.getUserId());

    if (this.rol === 'administrador') {
      const dialogRef = this.dialog.open(EliminarUserModalComponent, {
        data: { id: idMateria, rol: 'materia' },
        height: '288px',
        width: '328px',
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result && result.isDelete) {
          alert("Materia eliminada correctamente.");
          window.location.reload();
        } else {
          // Opcional: Manejar si canceló o falló
          // alert("No se eliminó la materia");
        }
      });

    } else {
      alert("No tienes permisos para eliminar materias.");
    }
  }
}
