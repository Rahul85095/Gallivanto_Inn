import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BEARER_TOKEN } from './security.tokens';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export const securityInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(BEARER_TOKEN);
  const headers: Record<string, string> = {};
  const sameOrigin = isSameOrigin(request.urlWithParams);

  if (token && sameOrigin) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (sameOrigin && MUTATING_METHODS.has(request.method.toUpperCase())) {
    const csrfToken = readCookie('XSRF-TOKEN');
    if (csrfToken) {
      headers['X-XSRF-TOKEN'] = csrfToken;
    }
  }

  return next(Object.keys(headers).length ? request.clone({ setHeaders: headers }) : request);
};

function isSameOrigin(url: string): boolean {
  try {
    const origin = typeof location === 'undefined' ? 'https://localhost' : location.origin;
    return new URL(url, origin).origin === origin;
  } catch {
    return false;
  }
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const cookie = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${name}=`));

  if (!cookie) {
    return null;
  }

  return cookie.slice(name.length + 1);
}
