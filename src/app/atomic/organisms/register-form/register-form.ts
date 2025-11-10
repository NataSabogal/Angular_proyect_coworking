import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-register-form',
  standalone: false,
  templateUrl: './register-form.html',
  styleUrls: ['./register-form.scss']
})
export class RegisterFormComponent {
  @Input() form!: FormGroup;
  @Output() submitForm = new EventEmitter<void>();

  constructor(private fb: FormBuilder) {
    // Definición de formulario por defecto (si no se pasa como input)
    if (!this.form) {
      this.form = this.fb.group({
        nombre: ['', [Validators.required]],
        apellido: ['', [Validators.required]],
        telefono: ['', [Validators.required]],
        correo: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      });
      // Aquí podrías agregar un validador personalizado para confirmar contraseña
    }
  }

  onSubmit() {
    if (this.form.valid) this.submitForm.emit();
    else this.form.markAllAsTouched();
  }
  
  getControl(name: string): FormControl {    
    return this.form.get(name) as FormControl;  
  }
}