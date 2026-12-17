import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `<article class="h-full overflow-hidden rounded-3xl border shadow-soft transition duration-300 hover:shadow-card" [class]="surfaceClass()"><ng-content /></article>`
})
export class CardComponent {
  readonly surface = input<'light' | 'dark'>('light');

  surfaceClass(): string {
    return this.surface() === 'dark'
      ? 'border-brand-gold/60 bg-brand-emerald text-white'
      : 'border-stone-200/90 bg-white text-stone-800';
  }
}
