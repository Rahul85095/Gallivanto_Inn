import { Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary-emerald' | 'cta-gold' | 'outline' | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  host: {
    class: 'inline-flex align-middle',
    '[class.w-full]': 'fullWidth()'
  },
  template: `<button [type]="type()" [class]="classes()" [disabled]="disabled()"><ng-content /></button>`
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary-emerald');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  readonly fullWidth = input(false);
  readonly classes = computed(() => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
    const variants: Record<ButtonVariant, string> = {
      'primary-emerald': 'bg-brand-emerald text-white hover:bg-brand-dark focus-visible:outline-brand-emerald',
      'cta-gold': 'bg-brand-gold text-white hover:bg-brand-gold-hover focus-visible:outline-brand-gold',
      outline:
        'border border-stone-300 bg-transparent text-stone-800 hover:border-brand-emerald hover:text-brand-emerald focus-visible:outline-brand-emerald',
      ghost: 'bg-transparent text-stone-700 hover:bg-brand-sand focus-visible:outline-brand-emerald'
    };
    return `${base} ${variants[this.variant()]} ${this.fullWidth() ? 'w-full' : ''}`;
  });
}
