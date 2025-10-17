import { Injectable } from '@angular/core';
import { ValidatorService } from './tools/validator.service';
import { ErrorsService } from './tools/errors.service';

@Injectable({
  providedIn: 'root'
})
export class AlumnosService {

  constructor(
    private validatorService: ValidatorService,
    private errorService: ErrorsService
  ) {}

  public esquemaAlumno() {
    return {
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
  }

  public validarAlumno(data: any) {
    let error: any = {};

    if (!this.validatorService.required(data["matricula"])) {
      error["matricula"] = this.errorService.required;
    }
    if (!this.validatorService.required(data["first_name"])) {
      error["first_name"] = this.errorService.required;
    }
    if (!this.validatorService.required(data["last_name"])) {
      error["last_name"] = this.errorService.required;
    }
    if (!this.validatorService.required(data["email"])) {
      error["email"] = this.errorService.required;
    } else if (!this.validatorService.email(data["email"])) {
      error["email"] = this.errorService.email;
    }
    if (!this.validatorService.required(data["password"])) {
      error["password"] = this.errorService.required;
    }
    if (!this.validatorService.required(data["confirmar_password"])) {
      error["confirmar_password"] = this.errorService.required;
    }

    if (!this.validatorService.required(data["fecha_nacimiento"])) {
      error["fecha_nacimiento"] = this.errorService.required;
    }

    if (!this.validatorService.required(data["curp"])) {
      error["curp"] = this.errorService.required;
    } else if (data["curp"].length !== 18) {
      error["curp"] = "La CURP debe tener 18 caracteres";
    }

    if (!this.validatorService.required(data["rfc"])) {
      error["rfc"] = this.errorService.required;
    }

    if (!this.validatorService.required(data["edad"])) {
      error["edad"] = this.errorService.required;
    } else if (!this.validatorService.numeric(data["edad"])) {
      error["edad"] = "Debe ser un número";
    } else if (data["edad"] < 15) {
      error["edad"] = "La edad mínima es 15";
    }

    if (!this.validatorService.required(data["telefono"])) {
      error["telefono"] = this.errorService.required;
    }

    if (!this.validatorService.required(data["ocupacion"])) {
      error["ocupacion"] = this.errorService.required;
    }

    return error;
  }
}
