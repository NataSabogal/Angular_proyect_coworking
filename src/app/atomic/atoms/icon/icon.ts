import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: false,
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
})
export class IconComponent {
  @Input() type: 'material' = 'material';
  @Input() name: string = '';
  @Input() size: string | number = 24;
  @Input() color?: string;
  @Input() ariaLabel?: string;

  get sizePx(): string {
    return typeof this.size === 'number' ? `${this.size}px` : this.size;
  }
}