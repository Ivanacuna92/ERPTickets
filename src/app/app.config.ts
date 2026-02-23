import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';

const NeumorphicAura = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef5ff',
      100: '#d9e8ff',
      200: '#bcd4ff',
      300: '#8ebaff',
      400: '#5996ff',
      500: '#4a90d9',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554',
    },
    formField: {
      borderRadius: '10px',
    },
    content: {
      borderRadius: '16px',
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f0f4fa',
          100: '#e8eef5',
          200: '#dce2e9',
          300: '#c8ced5',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
      },
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    providePrimeNG({
      theme: {
        preset: NeumorphicAura,
        options: {
          darkModeSelector: false as unknown as string,
        },
      },
    }),
  ],
};
