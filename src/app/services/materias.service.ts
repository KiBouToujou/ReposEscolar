import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { FacadeService } from './facade.service';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class MateriasService {

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService
  ) { }

  // Esquema para el formulari
  public esquemaMateria() {
  return {
    nrc: '',
    nombre: '',
    seccion: '',
    dias_json: [],
    hora_inicio: '',
    hora_fin: '',
    salon: '',
    programa_educativo: '',
    profesor_asignado: '',
    creditos: ''
  };
}


  public validarMateria(data: any) {
    console.log("Validando materia... ", data);
    let error: any = {};

    // NRC
    if (!this.validatorService.required(data["nrc"])) {
      error["nrc"] = this.errorService.required;
    } else if (!/^\d+$/.test(data["nrc"])) {
      error["nrc"] = "El NRC debe contener solo números";
    } else if (data["nrc"].length !== 5) {
      error["nrc"] = "El NRC debe tener exactamente 5 dígitos";
    }

    // Nombre
    if (!this.validatorService.required(data["nombre"])) {
      error["nombre"] = this.errorService.required;
    } else if (!/^[a-zA-Z\sáéíóúÁÉÍÓÚñÑ]+$/.test(data["nombre"])) {
      error["nombre"] = "El nombre solo puede contener letras y espacios";
    }

    // Sección de  solo números y  máximo 3 dígitos
    if (!this.validatorService.required(data["seccion"])) {
      error["seccion"] = this.errorService.required;
    } else if (!/^\d{1,3}$/.test(data["seccion"])) {
      error["seccion"] = "La sección debe ser numérica (máx. 3 dígitos)";
    }

    // pa seleccionar un dia
    if (!data["dias_json"] || data["dias_json"].length === 0) {
      error["dias_json"] = "Debes seleccionar al menos un día";
    }

    // Horario
    if (!this.validatorService.required(data["hora_inicio"])) {
      error["hora_inicio"] = this.errorService.required;
    }
    if (!this.validatorService.required(data["hora_fin"])) {
      error["hora_fin"] = this.errorService.required;
    }
    if (data["hora_inicio"] && data["hora_fin"]) {
  const convertirAHora = (horaStr: string): number | null => {
    // Si es formato 12h con AM/PM (ej: "9:00 AM")
    if (horaStr.toLowerCase().includes('am') || horaStr.toLowerCase().includes('pm')) {
      const [time, modifier] = horaStr.split(' ');
      let [horas, minutos] = time.split(':').map(Number);
      if (modifier?.toLowerCase() === 'am' && horas === 12) horas = 0;
      if (modifier?.toLowerCase() === 'pm' && horas !== 12) horas += 12;
      return horas * 60 + minutos;
    }
        // Si es formato 24h (ej: "09:00")
        const [horas, minutos] = horaStr.split(':').map(Number);
        if (isNaN(horas) || isNaN(minutos)) return null;
        return horas * 60 + minutos;
      };

      const inicioMin = convertirAHora(data["hora_inicio"]);
      const finMin = convertirAHora(data["hora_fin"]);

      if (inicioMin !== null && finMin !== null && inicioMin >= finMin) {
        error["horario"] = "La hora de inicio debe ser menor que la hora de finalización";
      }
    }

    // Salón: alfanumérico + espacios, máx 15
    if (!this.validatorService.required(data["salon"])) {
      error["salon"] = this.errorService.required;
    } else if (data["salon"].length > 15) {
      error["salon"] = "El salón debe tener máximo 15 caracteres";
    }

    // Programa educativo
    if (!this.validatorService.required(data["programa_educativo"])) {
      error["programa"] = this.errorService.required;
    }

    // Profesor asignado
    if (!this.validatorService.required(data["profesor_asignado"])) {
      error["profesor"] = this.errorService.required;
    }

    // Créditos: solo números enteros positivos, máx 2 dígitos
    if (!this.validatorService.required(data["creditos"])) {
      error["creditos"] = this.errorService.required;
    } else if (!/^\d+$/.test(data["creditos"])) {
      error["creditos"] = "Los créditos deben ser números enteros";
    } else if (parseInt(data["creditos"]) > 99) {
      error["creditos"] = "Los créditos deben ser máximo de 2 dígitos";
    }

    return error;
  }

  // Registrar nueva materia
  public registrarMateria(data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.post<any>(`${environment.url_api}/materias/`, data, { headers });
  }

  // Obtener lista de materias
  public obtenerListaMaterias(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/lista-materias/`, { headers });
  }

  // Obtener materia por ID
  public obtenerMateriaPorID(idMateria: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/materias/?id=${idMateria}`, { headers });
  }

  // Actualizar materia
  public actualizarMateria(data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.put<any>(`${environment.url_api}/materias/`, data, { headers });
  }

  // Eliminar materia
  public eliminarMateria(idMateria: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.delete<any>(`${environment.url_api}/materias/?id=${idMateria}`, { headers });
  }

  // Oprofes activos
  public obtenerMaestrosActivos(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/lista-maestros/`, { headers });
  }
}
