import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  standalone: true,
  template: `
    <div class="space-y-1.5">
      <label class="block text-xs font-bold uppercase tracking-wider text-stone-600" [for]="controlId()">
        {{ label() }}<ng-content select="[field-label-suffix]" />
      </label>
      <ng-content />
      @if (error()) {
        <p class="text-xs font-medium text-red-700" [id]="controlId() + '-error'">{{ error() }}</p>
      }
    </div>
  `
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  readonly controlId = input.required<string>();
  readonly error = input<string | null>(null);
}
