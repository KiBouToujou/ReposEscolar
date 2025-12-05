import { Injectable } from '@angular/core';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { FacadeService } from './facade.service';
import { Observable } from 'rxjs';

const httpOptions = (token?: string) => ({
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Token ${token}` } : {})
  })
});

@Injectable({
  providedIn: 'root'
})
export class MaestrosService {

  constructor(
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private http: HttpClient,
    private facadeService: FacadeService,
  ) {}

  public esquemaMaestro() {
    return {
      rol: '',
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
      area_investigacion: '',
      materias_json: []  // <-- ahora materias_json
    };
  }

  public validarMaestro(data: any) {
    let error: any = {};

    if (!this.validatorService.required(data.id_trabajador)) error.id_trabajador = this.errorService.required;
    if (!this.validatorService.required(data.first_name)) error.first_name = this.errorService.required;
    if (!this.validatorService.required(data.last_name)) error.last_name = this.errorService.required;
    if (!this.validatorService.required(data.email)) error.email = this.errorService.required;
    else if (!this.validatorService.email(data.email)) error.email = this.errorService.email;
    if (!this.validatorService.required(data.password)) error.password = this.errorService.required;
    if (!this.validatorService.required(data.confirmar_password)) error.confirmar_password = this.errorService.required;
    if (data.password !== data.confirmar_password) error.confirmar_password = "Las contraseñas no coinciden";
    if (!this.validatorService.required(data.fecha_nacimiento)) error.fecha_nacimiento = this.errorService.required;
    if (!this.validatorService.required(data.telefono)) error.telefono = this.errorService.required;
    if (!this.validatorService.required(data.rfc)) error.rfc = this.errorService.required;
    if (!this.validatorService.required(data.cubiculo)) error.cubiculo = this.errorService.required;
    if (!this.validatorService.required(data.area_investigacion)) {error.area_investigacion = "Campo requerido";}

    if (!data.materias_json || data.materias_json.length === 0) {
      error.materias_json = "Debes seleccionar al menos una materia";
    }

    return error;
  }

  public registrarMaestro(data: any, token: string) {
    return this.http.post(`${environment.url_api}/maestros/`, data, httpOptions(token));
  }

   public obtenerListaMaestros(): Observable<any>{
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/lista-maestros/`, { headers });
  }


  // Obtener por ID
public obtenerMaestroPorID(id: number): Observable<any> {
  const token = this.facadeService.getSessionToken();
  const headers = new HttpHeaders({ 'Content-Type': 'application/json', ...(token ? { 'Authorization': 'Bearer ' + token } : {}) });
  return this.http.get<any>(`${environment.url_api}/maestros/?id=${id}`, { headers });
}

// Actualizar
public actualizarMaestro(data: any): Observable<any> {
  const token = this.facadeService.getSessionToken();
  const headers = new HttpHeaders({ 'Content-Type': 'application/json', ...(token ? { 'Authorization': 'Bearer ' + token } : {}) });
  return this.http.put<any>(`${environment.url_api}/maestros/`, data, { headers });
}

public eliminarMaestro(idMaestro: number): Observable<any>{
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.delete<any>(`${environment.url_api}/maestros/?id=${idMaestro}`, { headers });
  }

}
