import { Injectable } from '@angular/core';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';

@Injectable({
  providedIn: 'root'
})
export class MaestrosService {

  constructor(
    private validatorService: ValidatorService,
    private errorService: ErrorsService
  ) { }

  /**
   * Esquema base de un maestro
   */
  public esquemaMaestro() {
    return {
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
      materias: []
    };
  }

  /**
   * Valida los datos de un maestro
   */
  public validarMaestro(data: any) {
    let error: any = {};

    // ID del trabajador
    if (!this.validatorService.required(data.id_trabajador)) {
      error.id_trabajador = this.errorService.required;
    }

    // Nombre y Apellidos
    if (!this.validatorService.required(data.first_name)) {
      error.first_name = this.errorService.required;
    }
    if (!this.validatorService.required(data.last_name)) {
      error.last_name = this.errorService.required;
    }

    // Email
    if (!this.validatorService.required(data.email)) {
      error.email = this.errorService.required;
    } else if (!this.validatorService.email(data.email)) {
      error.email = this.errorService.email;
    }

    // Contraseña
    if (!this.validatorService.required(data.password)) {
      error.password = this.errorService.required;
    }
    if (!this.validatorService.required(data.confirmar_password)) {
      error.confirmar_password = this.errorService.required;
    }
    if (data.password !== data.confirmar_password) {
      error.confirmar_password = "Las contraseñas no coinciden";
    }

    // Fecha de nacimiento
    if (!this.validatorService.required(data.fecha_nacimiento)) {
      error.fecha_nacimiento = this.errorService.required;
    }

    // Teléfono
    if (!this.validatorService.required(data.telefono)) {
      error.telefono = this.errorService.required;
    }

    // RFC
    if (!this.validatorService.required(data.rfc)) {
      error.rfc = this.errorService.required;
    } else if (!this.validatorService.min(data.rfc, 12)) {
      error.rfc = this.errorService.min(12);
    } else if (!this.validatorService.max(data.rfc, 13)) {
      error.rfc = this.errorService.max(13);
    }

    // Cubículo
    if (!this.validatorService.required(data.cubiculo)) {
      error.cubiculo = this.errorService.required;
    }

    // Materias seleccionadas
    if (!data.materias || data.materias.length === 0) {
      error.materias = "Debes seleccionar al menos una materia";
    }

    return error;
  }
}
