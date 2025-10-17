import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';
import {Location} from '@angular/common';
import { AdministradoresService } from 'src/app/services/administradores.service';

@Component({
  selector: 'app-registro-admin',
  templateUrl: './registro-admin.component.html',
  styleUrls: ['./registro-admin.component.scss']
})
export class RegistroAdminComponent implements OnInit {

  @Input() rol: string = "";
  @Input() datos_user: any = {};

  public admin:any = {}; //Las llaves indican un JSON
  public errors:any = {};
  public editar:boolean = false;
  public token:string = "";
  public idUser:Number = 0;

  public hide_1:boolean = false;
  public hide_2:boolean = false;
  public inputType_1:string = 'password';
  public inputType_2:string = 'password';


  constructor(
    private location: Location,
    public activatedRoute: ActivatedRoute,
    private administradoresService: AdministradoresService,
    private facadeService: FacadeService,
    private router: Router,

  ) { }

  ngOnInit(): void {
  }

  public regresar(){
    this.location.back();
  }

  public registrar(){
    this.errors = {};
    this.errors = this.administradoresService.validarAdmin(this.admin, this.editar);
    if(Object.keys(this.errors).length > 0){
      return false;
    }

    console.log("Pasó la validación\n");
  }

  public actualizar(){
  }

  public showPassword(){
    if(this.inputType_1 == 'password'){
      this.inputType_1 = 'text';
      this.hide_1 = true;
    } else {
      this.inputType_1 = 'password';
      this.hide_1 = false;
    }
  }

  public showPwdPassword(){
    if(this.inputType_2 == 'password'){
      this.inputType_2 = 'text';
      this.hide_2 = true;
    } else {
      this.inputType_2 = 'password';
      this.hide_2 = false;
    }
  }

  public soloLetras(event: KeyboardEvent){
    const charCode = event.key.charCodeAt(0);
    //Permitir solo letras y espacio
    if(
      !(charCode >= 65 && charCode <=90) && //Letras mayusculas
      !(charCode >=97 && charCode <= 122) && //Letras minusculas
      !(charCode !== 32) //Espacio
    ){
      event.preventDefault();
    }
  }

}
