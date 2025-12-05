import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FacadeService } from 'src/app/services/facade.service';

@Component({
  selector: 'app-login-screen',
  templateUrl: './login-screen.component.html',
  styleUrls: ['./login-screen.component.scss']
})
export class LoginScreenComponent implements OnInit {

  public username: string = "";
  public password: string = "";
  public type: string = "password";
  public errors: any = {};
  public load: boolean = false;

  constructor(
    public router: Router,
    private facadeService: FacadeService
  ) { }

  ngOnInit(): void {
    // Lógica de inicialización si hace falta
  }

  public login(): void {
    this.errors = {};
    // Validación local
    this.errors = this.facadeService.validarLogin(this.username, this.password);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.load = true;

    // Llamada al servicio de login
    this.facadeService.login(this.username, this.password).subscribe({
      next: (response: any) => {
        // Guardar datos del usuario / token
        this.facadeService.saveUserData(response);

        // Redirigir según el rol
        const role = response.rol;
        if (role === 'administrador') {
          this.router.navigate(['/administrador']);
        } else if (role === 'maestro') {
          this.router.navigate(['/maestros']);
        } else if (role === 'alumno') {
          this.router.navigate(['/alumnos']);
        } else {
          this.router.navigate(['/home']);
        }

        this.load = false;
      },
      error: (err: any) => {
        this.load = false;
        alert("Error en el login: " + (err.error?.message || err.message));
        this.errors.general = "Credenciales inválidas. Por favor, inténtalo de nuevo.";
        console.error("Error en login:", err);
      }
    });
  }

  public showPassword(): void {
    this.type = this.type === "password" ? "text" : "password";
  }

  public registrar(): void {
    this.router.navigate(['/registro-usuarios']);
  }
}
