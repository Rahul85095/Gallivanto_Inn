import { Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `<span class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider" [class]="toneClass()"><ng-content /></span>`
})
export class BadgeComponent {
  readonly tone = input<'gold' | 'emerald' | 'neutral'>('gold');

  toneClass(): string {
    const classes = {
      gold: 'bg-amber-100 text-brand-emerald',
      emerald: 'bg-emerald-50 text-brand-emerald',
      neutral: 'bg-brand-sand text-stone-700'
    };
    return classes[this.tone()];
  }
}
