import { importProvidersFrom, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';
import { Observable } from 'rxjs';
import { FacadeService } from './facade.service';

import { environment } from 'src/environments/environment';

const httpOptions = (token?: string) => ({
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Token ${token}` } : {})
  })
});

@Injectable({
  providedIn: 'root'
})
export class AdministradoresService {

  private baseUrl = 'http://localhost:8000/admin/'; // Cambia por tu URL del backend

  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorService: ErrorsService,
    private facadeService: FacadeService,
  ) { }

  public esquemaAdmin() {
    return {
      rol: '',
      clave_admin: '',
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirmar_password: '',
      telefono: '',
      rfc: '',
      edad: '',
      ocupacion: '',
    };
  }

  public validarAdmin(data: any, editar: boolean) {
    let error: any = {};

    // ID solo números
    if (!this.validatorService.required(data["clave_admin"])) {
      error["clave_admin"] = this.errorService.required;
    } else if (!/^\d+$/.test(data["clave_admin"])) {
      error["clave_admin"] = "El ID debe ser solo números";
    }

    // Nombre
    if (!this.validatorService.required(data["first_name"])) {
      error["first_name"] = this.errorService.required;
    }

    // Apellidos
    if (!this.validatorService.required(data["last_name"])) {
      error["last_name"] = this.errorService.required;
    }

    // Email
    if (!this.validatorService.required(data["email"])) {
      error["email"] = this.errorService.required;
    } else if (!this.validatorService.email(data["email"])) {
      error["email"] = this.errorService.email;
    }

    // Password (si no es edición)
    if (!editar) {
      if (!this.validatorService.required(data["password"])) {
        error["password"] = this.errorService.required;
      }
      if (!this.validatorService.required(data["confirmar_password"])) {
        error["confirmar_password"] = this.errorService.required;
      } else if (data["password"] !== data["confirmar_password"]) {
        error["confirmar_password"] = "Las contraseñas no coinciden";
      }
    }

    // RFC
    if (!this.validatorService.required(data["rfc"])) {
      error["rfc"] = this.errorService.required;
    } else if (data["rfc"].length < 12 || data["rfc"].length > 13) {
      error["rfc"] = "El RFC debe tener entre 12 y 13 caracteres";
    }

    // Edad
    if (!this.validatorService.required(data["edad"])) {
      error["edad"] = this.errorService.required;
    } else if (!this.validatorService.numeric(data["edad"])) {
      error["edad"] = "Debe ser un número";
    } else if (data["edad"] < 18) {
      error["edad"] = "La edad mínima es 18";
    }

    // Teléfono
    if (!this.validatorService.required(data["telefono"])) {
      error["telefono"] = this.errorService.required;
    }

    // Ocupación
    if (!this.validatorService.required(data["ocupacion"])) {
      error["ocupacion"] = this.errorService.required;
    }

    return error;
  }

  // Método para enviar datos al backend
  public registrarAdmin(admin: any, token?: string): Observable<any> {
    return this.http.post(this.baseUrl, admin, httpOptions(token));
  }


  public actualizarAdmin(data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      });
    } else {
      console.log("No se encontró el token del usuario");
      headers = new HttpHeaders({
        'Content-Type': 'application/json'
      });
    }
    return this.http.put<any>(`${environment.url_api}/admin/`, data, { headers });
  }



   public eliminarAdmin(idAdmin: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.delete<any>(`${environment.url_api}/admin/?id=${idAdmin}`, { headers });
  }






 public obtenerListaAdmins(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");

    }
    return this.http.get<any>(`${environment.url_api}/lista-admins/`, { headers });
  }


  public obtenerAdminPorID (idAdmin: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json'});
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/admin/?id=${idAdmin}`, { headers });
  }


  public getTotalUsuarios(): Observable<any>{
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/total-usuarios/`, { headers });
  }

}
