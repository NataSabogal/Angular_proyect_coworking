import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router'; // Necesario para la navegación del ícono

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;

  // Inyectar FormBuilder y Router 
  constructor(private fb: FormBuilder, private router: Router) { 
    // Inicializar el formulario que se pasa al Organismo
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }
  
  handleLoginSubmit() {
    if (this.loginForm.valid) {
      console.log('Login successful:', this.loginForm.value);
      // Aquí iría la lógica de autenticación
    }
  }
  
  // Función para manejar el click en el ícono de casa y navegar a la raíz
  goToHome() {
    this.router.navigate(['/']); 
  }
}