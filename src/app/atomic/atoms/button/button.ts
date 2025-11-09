import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false, // ¡Tu configuración!
  templateUrl: './button.html',
  styleUrls: ['./button.scss']
})
export class ButtonComponent {
  @Input() label: string = '';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() icon?: string;
  @Input() disabled: boolean = false;
  @Input() routerLink?: string | any[]; // Para manejar la navegación (ej: /login)
  @Input() ariaLabel?: string;
  
  // NUEVO: Bandera para identificar si es el botón de la casita
  @Input() isIconOnly: boolean = false; 

  @Output() click = new EventEmitter<void>();

  onClick() {
    this.click.emit();
  }
}