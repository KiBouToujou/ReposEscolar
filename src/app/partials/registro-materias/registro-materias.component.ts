import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MateriasService } from 'src/app/services/materias.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registro-materias',
  templateUrl: './registro-materias.component.html',
  styleUrls: ['./registro-materias.component.scss']
})
export class RegistroMateriasComponent implements OnInit {

  public materia: any;
  public errors: any = {};
  public editar = false;
  public asignados: any[] = [];

  programas = [
    { value: "1", viewValue: "Ingeniería en Ciencias de la Computación" },
    { value: "2", viewValue: "Licenciatura en Ciencias de la Computación" },
    { value: "3", viewValue: "Ingeniería en Tecnologías de la Información" },
  ];

  dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

  constructor(
    private materiasService: MateriasService,
    private location: Location,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
  const id = this.activatedRoute.snapshot.params['id'];
  if (id) {
    this.editar = true;
    this.materiasService.obtenerMateriaPorID(+id).subscribe({
      next: (data) => {
        // Asegúrate de que los datos incluyan todos los campos
        this.materia = {
          id: data.id,
          nrc: data.nrc,
          nombre: data.nombre,
          seccion: data.seccion,
          dias_json: Array.isArray(data.dias_json) ? data.dias_json : [],
          hora_inicio: data.hora_inicio,
          hora_fin: data.hora_fin,
          salon: data.salon,
          programa_educativo: data.programa_educativo,
          profesor_asignado: data.profesor_asignado?.id || null,
          creditos: data.creditos
        };
      },
      error: (err) => {
        console.error('Error al cargar materia:', err);
        alert('No se pudo cargar la materia');
        this.router.navigate(['/materias']);
      }
    });
  } else {
    // Modo registro nuevo
    this.materia = this.materiasService.esquemaMateria();
  }

  this.obtenerMaestrosActivos();
}

  obtenerMaestrosActivos() {
    this.materiasService.obtenerMaestrosActivos().subscribe(
      (response) => {
        this.asignados = response;
        console.log("Maestros activos:", this.asignados);
      },
      (error) => {
        console.error("Error al obtener maestros activos", error);
      }
    );
  }

  regresar() {
    this.location.back();
  }

  public registrar() {
  this.errors = this.materiasService.validarMateria(this.materia);
  if (Object.keys(this.errors).length > 0) return;

  const payload = {
    ...this.materia,
    hora_inicio: this.convertirA24h(this.materia.hora_inicio),
    hora_fin: this.convertirA24h(this.materia.hora_fin)
  };



  this.materiasService.registrarMateria(payload).subscribe({
    next: () => {
      alert("Materia registrada correctamente");
      this.router.navigate(['/materias']);
    },
    error: (err) => {
      console.error("Error al registrar materia:", err);
      alert("Error al registrar la materia. Revisa la consola.");
    }
  });
}

  private convertirA24h(hora12h: string): string {
    if (!hora12h) return '';

    if (hora12h.match(/^\d{1,2}:\d{2}$/) && !hora12h.toLowerCase().includes('am') && !hora12h.toLowerCase().includes('pm')) {
      const [h, m] = hora12h.split(':').map(Number);
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    }
    const [time, modifier] = hora12h.split(' ');
    if (!modifier) return hora12h;

    let [horas, minutos] = time.split(':').map(Number);
    if (isNaN(horas) || isNaN(minutos)) return hora12h;

    if (modifier.toLowerCase() === 'am' && horas === 12) horas = 0;
    if (modifier.toLowerCase() === 'pm' && horas !== 12) horas += 12;

    return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
  }

  checkboxDiaChange(event: any) {
    const dia = event.source.value;

    if (event.checked) {
      this.materia.dias_json.push(dia);
    } else {
      this.materia.dias_json = this.materia.dias_json.filter((d: string) => d !== dia);
    }
  }

  revisarDiaSeleccion(dia: string) {
    return this.materia.dias_json?.includes(dia);
  }

  actualizar() {
    this.errors = this.materiasService.validarMateria(this.materia);
    if (Object.keys(this.errors).length > 0) return;

    const payload = {
      ...this.materia,
      hora_inicio: this.convertirA24h(this.materia.hora_inicio),
      hora_fin: this.convertirA24h(this.materia.hora_fin)
    };

    this.materiasService.actualizarMateria(payload).subscribe(
      (response) => {
        alert("Materia actualizada exitosamente");
        this.router.navigate(["/materias"]);
      },
      (error) => {
        console.error("Error al actualizar materia:", error);
        alert("Error al actualizar la materia");
      }
    );
  }
}
