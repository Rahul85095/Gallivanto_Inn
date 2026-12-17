import { InjectionToken } from '@angular/core';

export const BEARER_TOKEN = new InjectionToken<string | null>('BEARER_TOKEN', {
  providedIn: 'root',
  factory: () => null
});
